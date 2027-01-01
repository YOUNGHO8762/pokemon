import { useCallback, useEffect, useRef, type RefObject } from 'react';

interface Params {
  ref: RefObject<HTMLElement>;
  isScrolling: boolean;
}

export const useListFocus = ({ ref, isScrolling }: Params) => {
  useEffect(() => {
    if (isScrolling && document.activeElement === document.body) {
      ref.current?.focus({ preventScroll: true });
    }
  });

  const hasRestoredFocus = useRef(false);
  const restoreFocus = useCallback(
    (card: HTMLAnchorElement | null) => {
      if (!card || hasRestoredFocus.current) return;
      hasRestoredFocus.current = true;
      const { activeElement } = document;
      if (activeElement === document.body || activeElement === ref.current) {
        card.focus({ preventScroll: true });
      }
    },
    [ref],
  );

  return restoreFocus;
};
