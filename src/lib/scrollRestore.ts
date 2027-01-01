import { toListPosition, type ListPosition } from '@/lib/listPosition';

const storagePrefix = 'pokemon-scroll:';
const fallbackScrollPositions = new Map<string, ListPosition>();

const getEntryKey = (key: string): string | undefined =>
  key === 'default' ? window.history.state?.pokemonScrollKey : key;

export const saveScrollPosition = (
  key: string,
  position: ListPosition,
): void => {
  try {
    let entryKey = getEntryKey(key);
    if (entryKey === undefined) {
      entryKey = `initial-${crypto.randomUUID()}`;
      window.history.replaceState(
        { ...window.history.state, pokemonScrollKey: entryKey },
        '',
      );
    }

    window.sessionStorage.setItem(
      storagePrefix + entryKey,
      JSON.stringify(position),
    );
    fallbackScrollPositions.delete(key);
  } catch {
    fallbackScrollPositions.set(key, position);
  }
};

export const getScrollPosition = (key: string): ListPosition | undefined => {
  const fallback = fallbackScrollPositions.get(key);
  if (fallback !== undefined) return fallback;

  const entryKey = getEntryKey(key);
  if (entryKey === undefined) return;

  try {
    const storedPosition = window.sessionStorage.getItem(
      storagePrefix + entryKey,
    );
    if (storedPosition === null) return;

    return toListPosition(JSON.parse(storedPosition));
  } catch {
    return undefined;
  }
};
