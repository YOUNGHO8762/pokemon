import { useState } from 'react';
import { useNavigate } from 'react-router';
import { PokemonCard, PokemonCardSkeleton } from '@/components/PokemonCard';
import { Button } from '@/components/ui/button';
import { POKEMON_ITEM_SIZE } from '@/constants';
import { useColumnCount } from '@/hooks/useColumnCount';
import { useListFocus } from '@/hooks/useListFocus';
import { usePokemons } from '@/hooks/usePokemons';
import { useSaveScrollPosition } from '@/hooks/useSaveScrollPosition';
import { toListPosition } from '@/lib/listPosition';
import { getScrollPosition, saveScrollPosition } from '@/lib/scrollRestore';

const LIST_CONTAINER = 'mx-auto w-full max-w-6xl px-[8px]';
const LIST_ITEM = 'px-[8px] py-[4px]';

export const PokemonListSkeleton = () => {
  const columns = useColumnCount();
  const rows = Math.ceil(window.innerHeight / POKEMON_ITEM_SIZE);

  return (
    <main className="min-h-0 w-full flex-1 overflow-hidden">
      <p role="status" className="sr-only">
        포켓몬 목록을 불러오는 중입니다.
      </p>
      <div aria-hidden className={LIST_CONTAINER}>
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gridAutoRows: `${POKEMON_ITEM_SIZE}px`,
          }}
        >
          {Array.from({ length: rows * columns }, (_, index) => (
            <div key={index} className={LIST_ITEM}>
              <PokemonCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export const PokemonList = ({
  historyKey,
  navigationState,
}: {
  historyKey: string;
  navigationState: unknown;
}) => {
  const [restorePosition] = useState(
    () => getScrollPosition(historyKey) ?? toListPosition(navigationState),
  );
  const {
    ref,
    virtualizer,
    columns,
    count,
    getPokemon,
    isFetching,
    hasFailedPage,
    retryFailedPage,
  } = usePokemons(restorePosition);
  const navigate = useNavigate();

  const { isScrolling } = virtualizer;
  useSaveScrollPosition({ ref, isScrolling, historyKey, columns });
  const restoreFocus = useListFocus({ ref, isScrolling });

  const handlePokemonOpen = (name: string, index: number) => {
    const position = {
      offset: ref.current?.scrollTop ?? 0,
      columns,
      index,
    };
    saveScrollPosition(historyKey, position);
    navigate(`/${name}`, {
      state: position,
      replace: window.location.pathname !== '/',
    });
  };

  const handleRetry = () => {
    ref.current?.focus({ preventScroll: true });
    retryFailedPage();
  };

  return (
    <>
      <main
        ref={ref}
        tabIndex={-1}
        className="min-h-0 w-full flex-1 overflow-auto focus-visible:outline-none"
      >
        <div className={LIST_CONTAINER}>
          <ul
            role="list"
            aria-label="포켓몬 목록"
            className="relative w-full"
            style={{
              height: `${virtualizer.getTotalSize()}px`,
            }}
          >
            {virtualizer
              .getVirtualItems()
              .flatMap(({ index: row, size, start }) =>
                Array.from(
                  { length: Math.min(columns, count - row * columns) },
                  (_, column) => {
                    const index = row * columns + column;
                    const pokemon = getPokemon(index);

                    return (
                      <li
                        key={index}
                        aria-posinset={index + 1}
                        aria-setsize={count}
                        aria-hidden={!pokemon}
                        className={`${LIST_ITEM} absolute top-0`}
                        style={{
                          left: `${(column / columns) * 100}%`,
                          width: `${100 / columns}%`,
                          height: `${size}px`,
                          transform: `translateY(${start}px)`,
                        }}
                      >
                        {pokemon ? (
                          <PokemonCard
                            ref={
                              index === restorePosition?.index
                                ? restoreFocus
                                : undefined
                            }
                            pokemon={pokemon}
                            onOpen={() =>
                              handlePokemonOpen(pokemon.name, index)
                            }
                          />
                        ) : (
                          <PokemonCardSkeleton />
                        )}
                      </li>
                    );
                  },
                ),
              )}
          </ul>
        </div>
      </main>
      <div role="status">
        {isFetching && <p className="sr-only">포켓몬을 불러오는 중입니다.</p>}
        {hasFailedPage && (
          <p className="border-t bg-background px-4 pt-3 text-center text-sm text-muted-foreground">
            일부 포켓몬을 불러오지 못했습니다.
          </p>
        )}
      </div>
      {hasFailedPage && (
        <div className="flex justify-center bg-background px-4 pb-3 pt-2">
          <Button type="button" variant="outline" onClick={handleRetry}>
            다시 시도
          </Button>
        </div>
      )}
    </>
  );
};
