import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { fetchPokemon, fetchPokemons } from '@/api/pokemonApis';
import { POKEMON_PAGE_SIZE } from '@/constants';

const pokemonQueries = {
  all: () => ['pokemon'],
  lists: () => [...pokemonQueries.all(), 'list'],
  list: (startPage: number) =>
    infiniteQueryOptions({
      queryKey: [...pokemonQueries.lists(), startPage],
      queryFn: ({ pageParam: page }) =>
        fetchPokemons({
          offset: page * POKEMON_PAGE_SIZE,
          limit: POKEMON_PAGE_SIZE,
        }),
      initialPageParam: startPage,
      getNextPageParam: (lastPage, _pages, page) =>
        lastPage.next ? page + 1 : undefined,
      getPreviousPageParam: (_firstPage, _pages, page) =>
        page > 0 ? page - 1 : undefined,
    }),
  details: () => [...pokemonQueries.all(), 'detail'],
  detail: (name: string) =>
    queryOptions({
      queryKey: [...pokemonQueries.details(), name],
      queryFn: () => fetchPokemon(name),
    }),
};

export default pokemonQueries;
