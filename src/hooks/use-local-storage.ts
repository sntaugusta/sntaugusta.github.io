import { useMemo } from 'react';

export const useLocalStorage = <T extends string | object = string>(
  key: string,
  props: { type: 'json' | 'string' } = { type: 'string' }
) => {
  return useMemo(() => {
    const value = globalThis?.localStorage?.getItem(key);
    const getValue = () => {
      if (props.type === 'string') {
        return value;
      }
      try {
        return value ? (JSON.parse(value) as T) : null;
      } catch (e) {
        console.error(`Error to JSON.parse from key "${key}" at useLocalStorage hook`, e);
        return null;
      }
    };
    return {
      get: getValue() as (typeof props.type extends 'string' ? string : T) | null,
      set(value: (typeof props)['type'] extends 'string' ? string : T) {
        if (props.type === 'string') {
          globalThis?.localStorage?.setItem(key, String(value));
          return true;
        }
        try {
          const valueString = JSON.stringify(value);
          JSON.parse(valueString);
          globalThis.localStorage.setItem(key, valueString);
          return true;
        } catch (e) {
          console.error(`Error to JSON.parse from key "${key}" at useLocalStorage hook`, e);
          return false;
        }
      },
    };
  }, [key, props.type]);
};
