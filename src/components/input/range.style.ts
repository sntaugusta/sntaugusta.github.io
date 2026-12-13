import styled from '@emotion/styled';

export const RangeWrapper = styled.div`
  width: 100%;
  padding: 0 8px;
  display: flex;
  gap: 4px;
  flex-direction: column;
`;

export const RangeLabelWrapper = styled.span`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const RangeLabelText = styled.span`
  font-size: 16px;
  min-height: 1.25em;
`;

export const RangeLabelValue = styled.span`
  font-size: 12px;
  background-color: #fff6;
  padding: 0 8px;
  border-radius: 4px;
  position: relative;
  &::before {
    content: '';
    position: absolute;
    border: 3px solid transparent;
    right: 100%;
    top: 50%;
    transform: translate(0, -50%);
    border-right-color: #fff6;
  }
`;
