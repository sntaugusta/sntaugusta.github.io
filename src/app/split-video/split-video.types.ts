import { FFmpeg } from '@ffmpeg/ffmpeg';

export interface SplitVideoPart {
  name: string;
  width: number;
  x: number;
  color: string;
  filename: string;
}

export interface SplitVideoOutput {
  name: string;
  width: number;
  filename: string;
  filterArgs: string[];
}

export interface GeneratedVideo extends Omit<SplitVideoOutput, 'filterArgs'> {
  url: string;
}

export type FFmpegGlobalType = typeof window & {
  FFmpegWASM?: {
    FFmpeg: new () => FFmpeg;
  };
};
