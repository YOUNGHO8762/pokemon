import { forwardRef, type MouseEvent } from 'react';
import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { PokemonImage } from '@/components/PokemonImage';
import { Skeleton } from '@/components/ui/skeleton';
import { getPokemonId } from '@/lib/utils';
import type { Pokemons } from '@/types/pokemon';

const getPokemonImageUrl = (id?: string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

const CARD =
  'flex size-full items-center gap-[12px] rounded-xl border bg-card px-[12px] text-left shadow-sm sm:px-[16px]';
const IMAGE = 'size-[48px] shrink-0 sm:size-[56px]';

interface Props {
  pokemon: Pokemons['results'][number];
  onOpen: () => void;
}

const isNewTabKeyPressed = (event: MouseEvent) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

export const PokemonCard = forwardRef<HTMLAnchorElement, Props>(
  ({ pokemon, onOpen }, ref) => (
    <Link
      to={`/${pokemon.name}`}
      ref={ref}
      className={`${CARD} transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`}
      onClick={event => {
        if (isNewTabKeyPressed(event)) return;
        event.preventDefault();
        onOpen();
      }}
      aria-label={`${pokemon.name} 상세 보기`}
    >
      <PokemonImage
        src={getPokemonImageUrl(getPokemonId(pokemon.url))}
        className={IMAGE}
      />
      <span
        lang="en"
        className="min-w-0 flex-1 truncate font-semibold capitalize"
      >
        {pokemon.name}
      </span>
      <ChevronRight
        aria-hidden
        className="hidden size-[16px] shrink-0 text-muted-foreground sm:block"
      />
    </Link>
  ),
);
PokemonCard.displayName = 'PokemonCard';

export const PokemonCardSkeleton = () => (
  <div className={CARD}>
    <Skeleton className={`${IMAGE} rounded-full`} />
    <Skeleton className="h-6 w-24" />
  </div>
);
