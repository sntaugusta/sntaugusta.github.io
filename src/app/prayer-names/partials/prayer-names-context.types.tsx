import { Dispatch, SetStateAction } from 'react';

export interface IAppPrayerNamesContext {
  get: {
    statePrayerNames: { spreadsheet: string; api: string; range: string };
    stateUpdate: boolean;
  };
  set: {
    setStatePrayerNames: Dispatch<SetStateAction<IAppPrayerNamesContext['get']['statePrayerNames']>>;
    setStateUpdate: Dispatch<SetStateAction<IAppPrayerNamesContext['get']['stateUpdate']>>;
  };
}
