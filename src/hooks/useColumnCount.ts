import { useSyncExternalStore } from 'react';
import { LIST_COLUMN_BREAKPOINTS } from '@/constants';

const queries = LIST_COLUMN_BREAKPOINTS.map(({ minWidth, columns }) => ({
  media: window.matchMedia(`(min-width: ${minWidth}px)`),
  columns,
}));

const subscribe = (onChange: () => void) => {
  queries.forEach(({ media }) => media.addEventListener('change', onChange));
  return () =>
    queries.forEach(({ media }) =>
      media.removeEventListener('change', onChange),
    );
};

const getColumnCount = () =>
  queries.find(({ media }) => media.matches)?.columns ?? 1;

export const useColumnCount = () =>
  useSyncExternalStore(subscribe, getColumnCount);
