import styled from '@emotion/styled';
import { Anybody } from 'next/font/google';

const anybody = Anybody({ subsets: ['latin'] });

export const PrayerNamesButtonFullscreen = styled.button`
  position: fixed;
  right: 16px;
  bottom: 16px;
  border-radius: 42px;
  width: 42px;
  height: 42px;
  text-align: center;
  line-height: 0px;
  background-color: #000;
  &:hover {
    background-color: #0003;
  }
  svg {
    width: 24px;
    height: 24px;
  }
`;

export const PrayerNamesWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: -8px;
`;

export const PrayerNamesCenterWrapper = styled.div`
  display: flex;
  max-height: 180px;
  justify-content: center;
  align-items: center;
`;

export const PrayerNamesCenter = styled.div`
  display: flex;
  font-family: Svetze;
  font-size: 120px;
  line-height: 0.6em;
  text-align: center;
`;

export const PrayerNamesAside = styled.div`
  height: 100%;
  overflow: hidden;
  flex: 1;
  display: flex;
`;

export const PrayerNamesAsideInner = styled.div`
  flex-direction: column;
  justify-content: center;
  height: 100%;
  font-size: 20px;
`;

export const PrayerNamesDirection = styled.div`
  font-family: ${anybody.style.fontFamily};
  display: flex;
  flex-wrap: wrap;
`;

export const PrayerNamesContainer = styled.div`
  display: flex;
  flex: 2;
  justify-content: center;
  font-family: ${anybody.style.fontFamily};
`;

export const PrayerNamesHeader = styled(PrayerNamesContainer)`
  align-items: flex-end;
`;

export const PrayerNamesFooter = styled(PrayerNamesContainer)`
  align-items: flex-start;
`;

export const PrayerNamesItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const PrayerNamesToName = styled.div`
  font-size: 20px;
  white-space: nowrap;
`;

export const PrayerNamesToCause = styled.div`
  font-size: 14px;
  font-style: italic;
  font-family: 'Times New Roman', Times, serif;
`;
