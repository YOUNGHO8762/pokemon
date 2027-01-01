import { useEffect, useRef } from 'react';
import { PokemonImage } from '@/components/PokemonImage';
import { Skeleton } from '@/components/ui/skeleton';
import { usePokemon } from '@/hooks/usePokemon';
import type { Pokemon } from '@/types/pokemon';

const CARD = 'rounded-xl border bg-card p-[20px] shadow-sm sm:p-[24px]';
const DETAIL_GRID = 'mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-2';

const toWords = (name: string) => name.split('-').join(' ');

const PokemonTypes = ({ types }: { types: Pokemon['types'] }) => {
  if (types.length === 0) return <p>타입: -</p>;

  return (
    <ul aria-label="타입" className="flex flex-wrap justify-center gap-2">
      {types.map(({ slot, type }) => (
        <li
          key={slot}
          lang="en"
          className="rounded-full border px-3 py-1 text-sm font-medium capitalize"
        >
          {type.name}
        </li>
      ))}
    </ul>
  );
};

const PokemonAbilities = ({
  abilities,
}: {
  abilities: Pokemon['abilities'];
}) => {
  if (abilities.length === 0) return <p>-</p>;

  return (
    <ul className="divide-y">
      {abilities.map(({ slot, is_hidden, ability }) => (
        <li
          key={slot}
          className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2"
        >
          <span lang="en" className="min-w-0 break-words capitalize">
            {toWords(ability.name)}
          </span>
          {is_hidden && (
            <span className="shrink-0 rounded bg-secondary px-2 py-0.5 text-xs">
              숨겨진 특성
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

const PokemonStats = ({ stats }: { stats: Pokemon['stats'] }) => {
  if (stats.length === 0) return <p>-</p>;

  return (
    <dl className="divide-y">
      {stats.map(({ base_stat, stat }) => (
        <div key={stat.name} className="flex justify-between py-2">
          <dt lang="en" className="capitalize text-muted-foreground">
            {toWords(stat.name)}
          </dt>
          <dd className="font-semibold tabular-nums">{base_stat}</dd>
        </div>
      ))}
    </dl>
  );
};

export const PokemonDetail = ({ name }: { name: string }) => {
  const pokemon = usePokemon(name);
  const { height, weight } = pokemon;
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = `${pokemon.name} - Pokémon`;
    if (document.activeElement === document.body) {
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [pokemon.name]);

  return (
    <div className={DETAIL_GRID}>
      <section className={`${CARD} flex flex-col items-center`}>
        <h1
          ref={headingRef}
          tabIndex={-1}
          lang="en"
          className="mb-3 max-w-full break-words text-center text-3xl font-bold capitalize tracking-tight outline-none"
        >
          {pokemon.name}
        </h1>
        <PokemonTypes types={pokemon.types} />
        <div className="mt-4">
          <PokemonImage
            src={pokemon.sprites.front_default}
            className="mb-4 size-40"
          />
        </div>
        <div className="grid w-full grid-cols-2 divide-x border-t pt-4 text-center font-semibold">
          <p>키: {height == null ? '-' : `${height * 10} cm`}</p>
          <p>몸무게: {weight == null ? '-' : `${weight / 10} kg`}</p>
        </div>
      </section>
      <div className="grid grid-cols-1 gap-4">
        <section className={CARD} aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="mb-2 text-lg font-semibold">
            기본 능력치
          </h2>
          <PokemonStats stats={pokemon.stats} />
        </section>
        <section className={CARD} aria-labelledby="abilities-heading">
          <h2 id="abilities-heading" className="mb-2 text-lg font-semibold">
            특성
          </h2>
          <PokemonAbilities abilities={pokemon.abilities} />
        </section>
      </div>
    </div>
  );
};

export const PokemonDetailSkeleton = () => (
  <>
    <p role="status" className="sr-only">
      포켓몬 정보를 불러오는 중입니다.
    </p>
    <div aria-hidden className={DETAIL_GRID}>
      <div className={`${CARD} flex flex-col items-center`}>
        <Skeleton className="mb-3 h-9 w-36" />
        <Skeleton className="h-[30px] w-20 rounded-full" />
        <Skeleton className="my-4 size-40 rounded-full" />
        <div className="grid w-full grid-cols-2 divide-x border-t pt-4">
          <div>
            <Skeleton className="mx-auto h-6 w-20" />
          </div>
          <div>
            <Skeleton className="mx-auto h-6 w-20" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        <div className={CARD}>
          <Skeleton className="mb-2 h-7 w-24" />
          <div className="divide-y">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="flex justify-between py-2">
                <Skeleton className="h-6 w-28" />
                <Skeleton className="size-6" />
              </div>
            ))}
          </div>
        </div>
        <div className={CARD}>
          <Skeleton className="mb-2 h-7 w-10" />
          <div className="divide-y">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="py-2">
                <Skeleton className="h-6 w-28" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </>
);
