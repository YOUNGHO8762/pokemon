import noImageUrl from '@/assets/no-image.svg';
import { cn } from '@/lib/utils';

interface Props {
  src?: string | null;
  className?: string;
}

export const PokemonImage = ({ src, className }: Props) => (
  <img
    src={src ?? noImageUrl}
    alt=""
    className={cn('object-contain', className)}
  />
);
