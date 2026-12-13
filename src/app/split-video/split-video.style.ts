import styled from '@emotion/styled';

export const SplitVideoPage = styled.main`
  width: min(1100px, calc(100% - 40px));
  margin: 0 auto;
  padding: 52px 0 64px;
`;

export const SplitVideoHeader = styled.header`
  margin-bottom: 30px;
  h1 {
    margin: 0 0 9px;
    font-size: clamp(26px, 4vw, 38px);
    letter-spacing: -1.2px;
  }
  p {
    margin: 0;
    color: #9ca8bc;
    line-height: 1.6;
  }
`;

export const SplitVideoPanel = styled.section`
  background: #131b2e;
  border: 1px solid #26334b;
  border-radius: 16px;
  padding: 22px;
  margin-top: 18px;
`;

export const SplitVideoUploadArea = styled.label`
  min-height: 150px;
  border: 1px dashed #526583;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  text-align: center;
  cursor: pointer;
  background: #10182a;
  transition:
    border-color 0.2s,
    background 0.2s;
  &:hover {
    border-color: #8baeff;
    background: #15213a;
  }
  strong {
    font-size: 15px;
  }
  span {
    color: #9ca8bc;
    font-size: 13px;
  }
  input {
    display: none;
  }
`;

export const SplitVideoSectionTitle = styled.h2`
  font-size: 17px;
  margin: 0 0 16px;
`;

export const SplitVideoVideo = styled.video`
  display: block;
  width: 100%;
  max-height: 480px;
  background: #05070d;
  border-radius: 10px;
`;

export const SplitVideoMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  color: #aeb9cc;
  font-size: 13px;
  margin-top: 12px;
`;

export const SplitVideoSplitPreview = styled.div`
  display: flex;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 10px;
  background: #05070d;
`;

export const SplitVideoSlice = styled.div<{ $width: number; $x: number; $color: string }>`
  width: ${({ $width }) => `${($width / 1920) * 100}%`};
  flex: 0 0 ${({ $width }) => `${($width / 1920) * 100}%`};
  position: relative;
  overflow: hidden;
  border-right: 1px solid rgba(255, 255, 255, 0.65);
  &:last-child {
    border-right: 0;
  }
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border: 2px solid ${({ $color }) => $color};
    pointer-events: none;
  }
  video {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: ${({ $width }) => `${(1920 / $width) * 100}%`};
    max-width: none;
    object-fit: fill;
    transform: translateX(${({ $x }) => `${(-$x / 1920) * 100}%`});
  }
`;

export const SplitVideoSliceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

export const SplitVideoSliceCard = styled.div`
  background: #10182a;
  border: 1px solid #293751;
  border-radius: 12px;
  padding: 14px;
  min-width: 0;
  h3 {
    margin: 0 0 5px;
    font-size: 14px;
  }
  p {
    margin: 0;
    color: #9ca8bc;
    font-size: 12px;
  }
`;

export const SplitVideoButton = styled.button<{ $secondary?: boolean }>`
  border: 1px solid ${({ $secondary }) => ($secondary ? '#40516f' : '#8aa9ff')};
  background: ${({ $secondary }) => ($secondary ? '#1a2740' : '#4778ed')};
  color: white;
  border-radius: 9px;
  padding: 11px 16px;
  cursor: pointer;
  font-weight: 650;
  font-size: 14px;
  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  &:hover:not(:disabled) {
    filter: brightness(1.1);
  }
`;

export const SplitVideoActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
`;

export const SplitVideoProgressTrack = styled.div`
  width: 100%;
  height: 8px;
  background: #26334b;
  border-radius: 20px;
  overflow: hidden;
  margin-top: 12px;
`;

export const SplitVideoProgressFill = styled.div<{ $value: number }>`
  width: ${({ $value }) => `${$value}%`};
  height: 100%;
  background: #79a0ff;
  transition: width 0.2s;
`;

export const SplitVideoStatus = styled.p`
  color: #b9c7df;
  font-size: 13px;
  line-height: 1.5;
  margin: 12px 0 0;
`;

export const SplitVideoNote = styled.p`
  color: #8f9db3;
  font-size: 12px;
  line-height: 1.6;
  margin: 14px 0 0;
`;
