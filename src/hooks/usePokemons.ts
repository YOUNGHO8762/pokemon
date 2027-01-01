import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  useQueryClient,
  useSuspenseInfiniteQuery,
  type InfiniteData,
  type QueryClient,
} from '@tanstack/react-query';
import { useVirtualizer } from '@tanstack/react-virtual';
import { POKEMON_ITEM_SIZE, POKEMON_PAGE_SIZE } from '@/constants';
import { useColumnCount } from '@/hooks/useColumnCount';
import {
  getPage,
  getRestoreOffset,
  getRowIndex,
  type ListPosition,
} from '@/lib/listPosition';
import pokemonQueries from '@/queries/pokemonQueries';
import type { Pokemons } from '@/types/pokemon';

const findStartPage = (queryClient: QueryClient, page: number): number => {
  const cachedLists = queryClient.getQueriesData<
    InfiniteData<Pokemons, number>
  >({ queryKey: pokemonQueries.lists() });
  const cachedList = cachedLists.find(([, data]) =>
    data?.pageParams.includes(page),
  );

  return cachedList ? Number(cachedList[0].slice(-1)[0]) : page;
};

export const usePokemons = (position?: ListPosition) => {
  const ref = useRef<HTMLDivElement>(null);
  const columns = useColumnCount();
  const queryClient = useQueryClient();
  const [initialOffset] = useState(() =>
    position ? getRestoreOffset(position, columns) : 0,
  );
  const [startPage] = useState(() =>
    findStartPage(queryClient, getPage(getRowIndex(initialOffset) * columns)),
  );

  const {
    data: { pages, pageParams },
    hasNextPage,
    hasPreviousPage,
    fetchNextPage,
    fetchPreviousPage,
    isFetching,
    isError,
    isFetchPreviousPageError,
  } = useSuspenseInfiniteQuery(pokemonQueries.list(startPage));

  const { count } = pages[0];
  const firstPage = pageParams[0];
  const loadedStart = firstPage * POKEMON_PAGE_SIZE;
  const loadedEnd = loadedStart + pages.length * POKEMON_PAGE_SIZE;

  const skeletonRows = Math.ceil(window.innerHeight / POKEMON_ITEM_SIZE);
  const listEnd = Math.min(count, loadedEnd + skeletonRows * columns);

  // eslint-disable-next-line react-hooks/incompatible-library -- This app does not use React Compiler.
  const virtualizer = useVirtualizer({
    count: Math.ceil(listEnd / columns),
    estimateSize: () => POKEMON_ITEM_SIZE,
    overscan: 5,
    getScrollElement: () => ref.current,
    initialOffset,
  });

  const previousColumns = useRef(columns);
  useLayoutEffect(() => {
    const previous = previousColumns.current;
    if (previous === columns) return;
    previousColumns.current = columns;

    virtualizer.scrollToOffset(
      getRestoreOffset(
        { offset: virtualizer.scrollOffset ?? 0, columns: previous },
        columns,
      ),
    );
  }, [virtualizer, columns]);

  const virtualItems = virtualizer.getVirtualItems();
  const firstRow = virtualItems[0]?.index;
  const lastRow = virtualItems[virtualItems.length - 1]?.index;
  const needsNextPage =
    hasNextPage && lastRow !== undefined && (lastRow + 1) * columns > loadedEnd;
  const needsPreviousPage =
    hasPreviousPage &&
    firstRow !== undefined &&
    firstRow * columns < loadedStart;

  useEffect(() => {
    if (isFetching || isError) return;
    if (needsNextPage) void fetchNextPage();
    else if (needsPreviousPage) void fetchPreviousPage();
  }, [
    isFetching,
    isError,
    needsNextPage,
    needsPreviousPage,
    fetchNextPage,
    fetchPreviousPage,
  ]);

  return {
    ref,
    virtualizer,
    columns,
    count,
    getPokemon: (index: number) =>
      pages[getPage(index) - firstPage]?.results[index % POKEMON_PAGE_SIZE],
    isFetching,
    hasFailedPage: isError && !isFetching,
    retryFailedPage: () =>
      void (isFetchPreviousPageError ? fetchPreviousPage() : fetchNextPage()),
  };
};
