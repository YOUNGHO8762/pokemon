import { useEffect, type RefObject } from 'react';
import { saveScrollPosition } from '@/lib/scrollRestore';

interface Params {
  ref: RefObject<HTMLElement>;
  isScrolling: boolean;
  historyKey: string;
  columns: number;
}

export const useSaveScrollPosition = ({
  ref,
  isScrolling,
  historyKey,
  columns,
}: Params) => {
  useEffect(() => {
    const saveCurrentPosition = () => {
      if (!ref.current || window.location.pathname !== '/') return;
      saveScrollPosition(historyKey, {
        offset: ref.current.scrollTop,
        columns,
      });
    };

    if (!isScrolling) saveCurrentPosition();
    window.addEventListener('pagehide', saveCurrentPosition);
    return () => window.removeEventListener('pagehide', saveCurrentPosition);
  }, [isScrolling, historyKey, columns, ref]);
};
