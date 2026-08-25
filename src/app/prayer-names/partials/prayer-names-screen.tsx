import { usePrayerNames } from '@/app/prayer-names/prayer-names.hooks';
import { IconFullscreen } from '@/components/icons';
import { useAsideContext } from '@/context/aside.context';
import { useEffect, useState } from 'react';
import { PrayerNamesAside } from './prayer-names-aside';
import * as S from './prayer-names-screen.style';

const PageNamesScreen = () => {
  const context = usePrayerNames();
  const [stateNames, setStateNames] = useState<{ name: string; cause: string }[]>([]);
  const {
    get: {
      stateUpdate,
      statePrayerNames: { api, spreadsheet, range },
    },
  } = context;
  const { setStateAside } = useAsideContext().set;

  const handleClickChange = () => {};

  useEffect(() => {
    setStateAside(<PrayerNamesAside {...context} />);
  }, [setStateAside, context.get.statePrayerNames]);

  useEffect(() => {
    const { api, spreadsheet, range } = context.get.statePrayerNames;
    if (api && spreadsheet) {
      const sheetId = spreadsheet.replace(/^https.+?\/d\//, '').replace(/\/edit\?.+/, '');
      const rangeInput = range.toUpperCase() || 'A1:B200';
      fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${rangeInput}?key=${api}`)
        .then<{ values: string[][] }>((e) => e.json())
        .then(({ values }) => {
          setStateNames(values.map(([name, cause]) => ({ name, cause })));
        });
    }
  }, [context.get.statePrayerNames, stateUpdate]);

  return (
    <>
      <S.PrayerNamesButtonFullscreen onClick={handleClickChange}>
        <IconFullscreen />
      </S.PrayerNamesButtonFullscreen>
      <S.PrayerNamesWrapper>
        {stateNames.map(({ cause, name }, i) => (
          <S.PrayerNamesItem key={i}>
            <S.PrayerNamesToName>{name}</S.PrayerNamesToName>
            <S.PrayerNamesToCause>{cause}</S.PrayerNamesToCause>
          </S.PrayerNamesItem>
        ))}
      </S.PrayerNamesWrapper>
    </>
  );
};

export default PageNamesScreen;
