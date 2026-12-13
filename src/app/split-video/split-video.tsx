'use client';

import { type FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { useEffect, useRef, useState } from 'react';
import * as S from './split-video.style';
import { FFmpegGlobalType, GeneratedVideo, SplitVideoOutput, SplitVideoPart } from './split-video.types';

const PARTS: SplitVideoPart[] = [
  { name: 'Parte 1', width: 480, x: 0, color: '#5d9cff', filename: 'parte-1-480x1080.mp4' },
  { name: 'Parte 2', width: 960, x: 480, color: '#45c6a4', filename: 'parte-2-960x1080.mp4' },
  { name: 'Parte 3', width: 480, x: 1440, color: '#f0a45c', filename: 'parte-3-480x1080.mp4' },
];

const OUTPUTS: SplitVideoOutput[] = [
  {
    name: 'Lateral',
    width: 960,
    filename: 'video-lateral.mp4',
    filterArgs: [
      '-filter_complex',
      '[0:v]crop=480:1080:0:0[left];[0:v]crop=480:1080:1440:0[right];[left][right]hstack=inputs=2[merged]',
      '-map',
      '[merged]',
    ],
  },
  {
    name: 'Centro',
    width: 960,
    filename: 'video-centro.mp4',
    filterArgs: ['-vf', 'crop=960:1080:480:0', '-map', '0:v:0'],
  },
];

const CORE_BASE = '/js/ffmpeg';

const SplitVideo = () => {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoInfo, setVideoInfo] = useState<{ width: number; height: number; duration: number } | null>(null);
  const [ffmpeg, setFfmpeg] = useState<FFmpeg | null>(null);
  const [loadingEngine, setLoadingEngine] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Envie um vídeo para começar.');
  const [outputs, setOutputs] = useState<GeneratedVideo[]>([]);
  const previewRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      outputs.forEach(({ url }) => URL.revokeObjectURL(url));
    };
  }, [videoUrl, outputs]);

  useEffect(() => {
    if (!ffmpeg) return;
    const onProgress = ({ progress: value }: { progress: number }) => {
      setProgress(Math.max(0, Math.min(100, Math.round(value * 100))));
    };
    ffmpeg.on('progress', onProgress);
    return () => {
      ffmpeg.off('progress', onProgress);
    };
  }, [ffmpeg]);

  const loadEngine = async () => {
    if (ffmpeg) {
      return ffmpeg;
    }
    setLoadingEngine(true);
    setStatus('Carregando o mecanismo FFmpeg. Na primeira vez, isso pode levar alguns instantes...');
    try {
      const ffmpegGlobal = window as FFmpegGlobalType;

      if (!ffmpegGlobal.FFmpegWASM) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = new URL(`${CORE_BASE}/ffmpeg/ffmpeg.js`, window.location.href).href;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Não foi possível carregar ffmpeg.js.'));
          document.head.appendChild(script);
        });
      }

      const FFmpegConstructor = ffmpegGlobal.FFmpegWASM?.FFmpeg;
      if (!FFmpegConstructor) {
        throw new Error('A classe FFmpeg não foi encontrada no script UMD.');
      }

      const instance = new FFmpegConstructor();
      const coreURL = await toBlobURL(`${CORE_BASE}/core/ffmpeg-core.js`, 'text/javascript');
      const wasmURL = await toBlobURL(`${CORE_BASE}/core/ffmpeg-core.wasm`, 'application/wasm');
      await instance.load({ coreURL, wasmURL });
      setFfmpeg(instance);
      setStatus('Mecanismo carregado. Pronto para exportar.');
      return instance;
    } catch (error) {
      console.error(error);
      setStatus('Não foi possível carregar o FFmpeg. Verifique sua conexão e tente novamente.');
      throw error;
    } finally {
      setLoadingEngine(false);
    }
  };

  const handleFile = (selected: File | undefined) => {
    if (!selected) return;
    if (!selected.type.startsWith('video/')) {
      setStatus('Selecione um arquivo de vídeo válido.');
      return;
    }
    setOutputs((current) => {
      current.forEach(({ url }) => URL.revokeObjectURL(url));
      return [];
    });
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    const url = URL.createObjectURL(selected);
    setFile(selected);
    setVideoUrl(url);
    setVideoInfo(null);
    setProgress(0);
    setStatus('Vídeo carregado. Verificando dimensões...');
  };

  const handleMetadata = () => {
    const video = previewRef.current;
    if (!video) return;
    const info = { width: video.videoWidth, height: video.videoHeight, duration: video.duration };
    setVideoInfo(info);
    if (info.width !== 1920 || info.height !== 1080) {
      setStatus(`Atenção: o vídeo tem ${info.width}×${info.height}. Esta divisão foi configurada para 1920×1080.`);
    } else {
      setStatus('Vídeo compatível com a divisão 480 + 960 + 480.');
    }
  };

  const exportParts = async () => {
    if (!file || !videoInfo) return;
    if (videoInfo.width !== 1920 || videoInfo.height !== 1080) {
      setStatus('Para evitar recortes incorretos, envie um vídeo de exatamente 1920×1080.');
      return;
    }

    setProcessing(true);
    setProgress(0);
    setOutputs((current) => {
      current.forEach(({ url }) => URL.revokeObjectURL(url));
      return [];
    });

    try {
      const engine = await loadEngine();
      const inputName = `input-${Date.now()}.${
        file.name
          .split('.')
          .pop()
          ?.replace(/[^a-zA-Z0-9]/g, '') || 'mp4'
      }`;
      await engine.writeFile(inputName, await fetchFile(file));

      const generated: GeneratedVideo[] = [];

      for (let index = 0; index < OUTPUTS.length; index += 1) {
        const output = OUTPUTS[index];
        setStatus(`Exportando ${output.name} (${index + 1} de ${OUTPUTS.length})...`);

        const outputName = `output-${index}.mp4`;
        await engine.exec([
          '-i',
          inputName,
          ...output.filterArgs,
          '-map',
          '0:a?',
          '-c:v',
          'libx264',
          '-preset',
          'ultrafast',
          '-crf',
          '0',
          '-pix_fmt',
          'yuv420p',
          '-c:a',
          'aac',
          '-b:a',
          '320k',
          '-movflags',
          '+faststart',
          '-y',
          outputName,
        ]);

        const data = await engine.readFile(outputName);
        if (typeof data === 'string') {
          throw new Error('O FFmpeg retornou texto em vez de dados binários.');
        }

        const blob = new Blob([new Uint8Array(data).buffer as ArrayBuffer], { type: 'video/mp4' });

        generated.push({
          url: URL.createObjectURL(blob),
          name: output.name,
          width: output.width,
          filename: output.filename,
        });

        await engine.deleteFile(outputName);
      }

      await engine.deleteFile(inputName);
      setOutputs(generated);
      setProgress(100);
      setStatus('Exportação concluída! Baixe os dois vídeos abaixo.');
    } catch (error) {
      console.error(error);
      setStatus('Ocorreu um erro durante a exportação. Tente um vídeo menor ou outro formato.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <S.SplitVideoPage>
        <S.SplitVideoHeader>
          <h1>Divisor de vídeo</h1>
          <p>Divida um vídeo Full HD em três arquivos independentes, mantendo as dimensões exatas de cada recorte.</p>
        </S.SplitVideoHeader>

        <S.SplitVideoPanel>
          <S.SplitVideoSectionTitle>1. Envie seu vídeo</S.SplitVideoSectionTitle>
          <S.SplitVideoUploadArea>
            <strong>{file ? file.name : 'Clique para selecionar um vídeo'}</strong>
            <span>MP4, MOV, WebM e outros formatos suportados pelo FFmpeg</span>
            <input type="file" accept="video/*" onChange={(event) => handleFile(event.target.files?.[0])} />
          </S.SplitVideoUploadArea>
          {videoInfo && (
            <S.SplitVideoMeta>
              <span>
                Resolução: {videoInfo.width} × {videoInfo.height}
              </span>
              <span>
                Duração:{' '}
                {Number.isFinite(videoInfo.duration)
                  ? `${Math.floor(videoInfo.duration / 60)}:${String(Math.floor(videoInfo.duration % 60)).padStart(2, '0')}`
                  : '—'}
              </span>
              <span>Tamanho: {(file!.size / 1024 / 1024).toFixed(1)} MB</span>
            </S.SplitVideoMeta>
          )}
        </S.SplitVideoPanel>

        {videoUrl && (
          <S.SplitVideoPanel>
            <S.SplitVideoSectionTitle>2. Pré-visualização do vídeo</S.SplitVideoSectionTitle>
            <S.SplitVideoVideo ref={previewRef} src={videoUrl} controls onLoadedMetadata={handleMetadata} />
            <S.SplitVideoNote>Prévia dos três recortes (a reprodução segue o vídeo original).</S.SplitVideoNote>
            <S.SplitVideoSplitPreview>
              {PARTS.map((part) => (
                <S.SplitVideoSlice key={part.name} $width={part.width} $x={part.x} $color={part.color}>
                  <video src={videoUrl} muted playsInline />
                </S.SplitVideoSlice>
              ))}
            </S.SplitVideoSplitPreview>
            <S.SplitVideoNote>
              Os quadros acima são uma referência visual dos recortes. Use o player original para controlar a
              reprodução; os arquivos exportados terão exatamente as dimensões indicadas.
            </S.SplitVideoNote>
          </S.SplitVideoPanel>
        )}

        <S.SplitVideoPanel>
          <S.SplitVideoSectionTitle>3. Configuração dos recortes</S.SplitVideoSectionTitle>
          <S.SplitVideoSliceGrid>
            {PARTS.map((part) => (
              <S.SplitVideoSliceCard key={part.name}>
                <h3 style={{ color: part.color }}>{part.name}</h3>
                <p>{part.width} × 1080 px</p>
                <p>Posição X: {part.x}px</p>
                <p>Arquivo: {part.filename}</p>
              </S.SplitVideoSliceCard>
            ))}
          </S.SplitVideoSliceGrid>
          <S.SplitVideoActions>
            <S.SplitVideoButton
              onClick={exportParts}
              disabled={
                !file ||
                !videoInfo ||
                processing ||
                loadingEngine ||
                videoInfo.width !== 1920 ||
                videoInfo.height !== 1080
              }
            >
              {processing ? 'Processando...' : loadingEngine ? 'Carregando FFmpeg...' : 'Dividir e exportar vídeos'}
            </S.SplitVideoButton>
            {outputs.length > 0 && (
              <S.SplitVideoButton
                $secondary
                onClick={() =>
                  outputs.forEach((output) => {
                    const anchor = document.createElement('a');
                    anchor.href = output.url;
                    anchor.download = output.filename;
                    anchor.click();
                  })
                }
              >
                Baixar todos
              </S.SplitVideoButton>
            )}
          </S.SplitVideoActions>
          {(processing || loadingEngine) && (
            <S.SplitVideoProgressTrack>
              <S.SplitVideoProgressFill $value={progress} />
            </S.SplitVideoProgressTrack>
          )}
          <S.SplitVideoStatus role="status">{status}</S.SplitVideoStatus>
        </S.SplitVideoPanel>

        {outputs.length > 0 && (
          <S.SplitVideoPanel>
            <S.SplitVideoSectionTitle>4. Seus vídeos estão prontos</S.SplitVideoSectionTitle>
            <S.SplitVideoSliceGrid>
              {outputs.map((output, i) => (
                <S.SplitVideoSliceCard key={i}>
                  <h3>{output.name}</h3>
                  <p>{output.width} × 1080 px</p>
                  <S.SplitVideoActions>
                    <S.SplitVideoButton
                      onClick={() => {
                        const anchor = document.createElement('a');
                        anchor.href = output.url;
                        anchor.download = output.filename;
                        anchor.click();
                      }}
                    >
                      Baixar MP4
                    </S.SplitVideoButton>
                  </S.SplitVideoActions>
                </S.SplitVideoSliceCard>
              ))}
            </S.SplitVideoSliceGrid>
          </S.SplitVideoPanel>
        )}

        <S.SplitVideoNote>
          Qualidade: o vídeo é codificado em H.264 lossless (CRF 0). O áudio é convertido para AAC 320 kbps. O
          processamento é feito localmente no navegador. Vídeos longos ou grandes podem exigir bastante memória RAM.
        </S.SplitVideoNote>
      </S.SplitVideoPage>
    </>
  );
};

export default SplitVideo;
