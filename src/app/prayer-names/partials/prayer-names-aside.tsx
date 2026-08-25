import { Aside } from '@/components/aside';
import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { InputEvent, useEffect, useState } from 'react';
import { EAppPrayerNamesAside } from './prayer-names-aside.types';
import { IAppPrayerNamesContext } from './prayer-names-context.types';

export const PrayerNamesAside = (props: IAppPrayerNamesContext) => {
  const { get: getPrayerNamesAside, set: setPrayerNamesAside } = useLocalStorage<
    IAppPrayerNamesContext['get']['statePrayerNames']
  >(EAppPrayerNamesAside.Values, { type: 'json' });
  const [stateValue, setStateValue] = useState({ api: '', spreadsheet: '', range: '' });
  const [stateRangeAllow, setStateRangeAllow] = useState(true);
  const {
    set: { setStatePrayerNames, setStateUpdate },
  } = props;
  const handleInputField = (e: InputEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget;
    setStateValue((prev) => {
      const data = { ...prev, [name]: value };
      setPrayerNamesAside(data);
      return data;
    });
  };

  const handleInputRange = (e: InputEvent<HTMLInputElement>) => {
    const { value } = e.currentTarget;
    const [start = '', end = ''] = value.split(':');
    const startTest = new RegExp('\\w+\\d+').test(start);
    const endTest = new RegExp('\\w+\\d+').test(end);
    setStateRangeAllow((startTest && endTest) || (start === '' && end === ''));
    setStateValue((prev) => ({ ...prev, range: value }));
  };

  const handleClickBuild = () => {
    setStatePrayerNames(stateValue);
    setStateUpdate((prev) => !prev);
  };

  useEffect(() => {
    if (getPrayerNamesAside) {
      setStateValue(getPrayerNamesAside);
      setStatePrayerNames(getPrayerNamesAside);
    }
  }, []);

  return (
    <Aside>
      <Input
        label="URL de planilha Google"
        placeholder="https://docs.google.com/spreadsheets/d/<ID>/edit?gid=0#gid=0"
        name="spreadsheet"
        value={stateValue.spreadsheet}
        onInput={handleInputField}
        autoComplete="off"
      />
      <Input
        label="API Google Cloud Console"
        name="api"
        value={stateValue.api}
        onInput={handleInputField}
        autoComplete="off"
      />
      <Input
        label="Range na planilha"
        name="range"
        value={stateValue.range}
        onInput={handleInputRange}
        placeholder="Ex.: A1:B10"
        autoComplete="off"
      />
      <Button disabled={!stateValue.spreadsheet || !stateValue.api || !stateRangeAllow} onClick={handleClickBuild}>
        Gerar
      </Button>
    </Aside>
  );
};
