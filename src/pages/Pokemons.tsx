import { Suspense, useEffect } from 'react';
import { useLocation } from 'react-router';
import { PokemonList, PokemonListSkeleton } from '@/components/PokemonList';

const Pokemons = () => {
  const { key, state } = useLocation();
  useEffect(() => {
    document.title = 'Pokémon';
  }, []);

  return (
    <div className="flex h-dvh flex-col bg-gray-100">
      <h1 lang="en" className="sr-only">
        Pokémon
      </h1>
      <Suspense key={key} fallback={<PokemonListSkeleton />}>
        <PokemonList historyKey={key} navigationState={state} />
      </Suspense>
    </div>
  );
};

export default Pokemons;
