import { Suspense } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import {
  PokemonDetail,
  PokemonDetailSkeleton,
} from '@/components/PokemonDetail';
import { Button } from '@/components/ui/button';
import { NotFoundError } from '@/lib/notFoundError';

const POKEMON_NAME_PATTERN = /^[a-z0-9-]+$/i;

const Detail = () => {
  const { name } = useParams();
  const { state: listPosition } = useLocation();

  if (!name || !POKEMON_NAME_PATTERN.test(name)) {
    throw new NotFoundError();
  }

  return (
    <main className="min-h-dvh bg-gray-100 p-[16px] sm:py-[32px]">
      <div className="mx-auto w-full max-w-md lg:max-w-4xl">
        <Button
          asChild
          variant="ghost"
          className="-ml-2 h-11 px-2 hover:bg-gray-200 sm:h-9"
        >
          <Link to="/" state={listPosition}>
            <ArrowLeft aria-hidden />
            목록으로
          </Link>
        </Button>
        <Suspense key={name} fallback={<PokemonDetailSkeleton />}>
          <PokemonDetail name={name} />
        </Suspense>
      </div>
    </main>
  );
};

export default Detail;
