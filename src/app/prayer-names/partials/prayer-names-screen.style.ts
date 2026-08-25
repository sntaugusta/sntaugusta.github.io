import styled from '@emotion/styled';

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
  gap: 8px;
`;

export const PrayerNamesItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const PrayerNamesToName = styled.div`
  font-size: 20px;
`;

export const PrayerNamesToCause = styled.div`
  font-size: 14px;
  font-style: italic;
  font-family: 'Times New Roman', Times, serif;
`;
