'use client';

import { PrayerNamesProvider } from './partials/prayer-names-context';
import PageNamesScreen from './partials/prayer-names-screen';

const PageNames = () => {
  return (
    <PrayerNamesProvider>
      <PageNamesScreen />
    </PrayerNamesProvider>
  );
};

export default PageNames;
