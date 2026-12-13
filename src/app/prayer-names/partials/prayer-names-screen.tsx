import { usePrayerNames } from '@/app/prayer-names/prayer-names.hooks';
import { IconFullscreen } from '@/components/icons';
import { useAsideContext } from '@/context/aside.context';
import { useEffect, useRef, useState } from 'react';
import { PrayerNamesAside } from './prayer-names-aside';
import { PageNamesItem } from './prayer-names-item';
import * as S from './prayer-names-screen.style';
import { PayerNamesDirection, PayerNamesList } from './prayer-names-screen.types';

const namesRight = [
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  { name: 'Filipe Guarnieri', cause: 'Saúde' },
  // { name: 'Filipe Guarnieri', cause: 'Saúde' },
];

const PageNamesScreen = () => {
  const context = usePrayerNames();
  const [stateNames, setStateNames] = useState<PayerNamesList>({ left: [], right: [], header: [], footer: [] });
  const screenRef = useRef<HTMLDivElement>(null);
  const {
    get: {
      stateUpdate,
      statePrayerNames: { api, spreadsheet, range },
    },
  } = context;
  const { setStateAside } = useAsideContext().set;

  const handleClickChange = () => {
    const { current } = screenRef;
    if (current) {
      current.requestFullscreen();
    }
  };

  useEffect(() => {
    setStateAside(<PrayerNamesAside {...context} />);
  }, [setStateAside, context.get.statePrayerNames]);

  useEffect(() => {
    let last: PayerNamesDirection | undefined = undefined;
    const names: PayerNamesList = { footer: [], left: [], right: [], header: [] };
    namesRight.forEach((item) => {
      const directionLeft = last === 'footer' ? 'left' : 'header';
      const directionBottom = last === 'right' ? 'footer' : directionLeft;
      const direction = last === undefined || last === 'header' ? 'right' : directionBottom;
      last = direction;
      names[direction].push(item);
    });
    console.log(names);
    setStateNames(names);
    // const { api, spreadsheet, range } = context.get.statePrayerNames;
    // if (api && spreadsheet) {
    //   const sheetId = spreadsheet.replace(/^https.+?\/d\//, '').replace(/\/edit\?.+/, '');
    //   const rangeInput = range.toUpperCase() || 'A1:B200';
    //   fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${rangeInput}?key=${api}`)
    //     .then<{ values: string[][] }>((e) => e.json())
    //     .then(({ values }) => {
    //       setStateNames(values.map(([name, cause]) => ({ name, cause })));
    //     });
    // }
  }, [context.get.statePrayerNames, stateUpdate]);

  return (
    <>
      <S.PrayerNamesButtonFullscreen onClick={handleClickChange}>
        <IconFullscreen />
      </S.PrayerNamesButtonFullscreen>
      <S.PrayerNamesWrapper ref={screenRef}>
        <S.PrayerNamesHeader>
          <PageNamesItem content={stateNames.header} direction="header" />
        </S.PrayerNamesHeader>
        <S.PrayerNamesCenterWrapper>
          <S.PrayerNamesAside style={{ justifyContent: 'flex-end' }}>
            <PageNamesItem content={stateNames.left} direction="left" />
          </S.PrayerNamesAside>
          <S.PrayerNamesCenter>
            mural de
            <br />
            oração
          </S.PrayerNamesCenter>
          <S.PrayerNamesAside style={{ justifyContent: 'flex-start' }}>
            <PageNamesItem content={stateNames.right} direction="right" />
          </S.PrayerNamesAside>
        </S.PrayerNamesCenterWrapper>
        <S.PrayerNamesFooter>
          <PageNamesItem content={stateNames.footer} direction="footer" />
        </S.PrayerNamesFooter>
        {/* {stateNames.map(({ cause, name }, i) => (
          <S.PrayerNamesItem key={i}>
            <S.PrayerNamesToName>{name}</S.PrayerNamesToName>
            <S.PrayerNamesToCause>{cause}</S.PrayerNamesToCause>
          </S.PrayerNamesItem>
        ))} */}
      </S.PrayerNamesWrapper>
    </>
  );
};

export default PageNamesScreen;
