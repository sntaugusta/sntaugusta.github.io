import { useContext } from 'react';
import { PrayerNamesContext } from './partials/prayer-names-context';

export const usePrayerNames = () => useContext(PrayerNamesContext);
