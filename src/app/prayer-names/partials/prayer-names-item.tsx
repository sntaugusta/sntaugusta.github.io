import { FC } from 'react';
import * as S from './prayer-names-screen.style';
import { IPayerNamesItemList } from './prayer-names-screen.types';

export const PageNamesItem: FC<IPayerNamesItemList> = ({ content, direction }) => {
  const flexDirection = (
    {
      left: 'column',
      right: 'column',
      header: 'row',
      footer: 'row',
    } as const
  )[direction];
  const justifyContent = (
    {
      left: 'flex-end',
      right: 'flex-start',
      header: 'center',
      footer: 'center',
    } as const
  )[direction];

  return content.map(({ name, cause }, i) => (
    <S.PrayerNamesDirection key={i} style={{ flexDirection, justifyContent }}>
      <div>{name}</div>
      <div>{cause}</div>
    </S.PrayerNamesDirection>
  ));
};
