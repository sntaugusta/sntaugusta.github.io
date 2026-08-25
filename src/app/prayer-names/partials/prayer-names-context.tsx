import { createContext, FC, PropsWithChildren, useState } from 'react';
import { IAppPrayerNamesContext } from './prayer-names-context.types';

const init = {
  get: { statePrayerNames: { spreadsheet: '', api: '', range: '' }, stateUpdate: false },
  set: { setStatePrayerNames: () => null, setStateUpdate: () => null },
};

export const PrayerNamesContext = createContext<IAppPrayerNamesContext>(init);

export const PrayerNamesProvider: FC<PropsWithChildren> = ({ children }) => {
  const [statePrayerNames, setStatePrayerNames] = useState(init.get.statePrayerNames);
  const [stateUpdate, setStateUpdate] = useState(init.get.stateUpdate);
  const values = {
    get: { statePrayerNames, stateUpdate },
    set: { setStatePrayerNames, setStateUpdate },
  };
  return <PrayerNamesContext.Provider value={values}>{children}</PrayerNamesContext.Provider>;
};
