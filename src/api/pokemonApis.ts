import { httpClient } from '@/api/httpClient';
import { POKEMON } from '@/api/endpoints';
import type { Pokemon, Pokemons } from '@/types/pokemon';

interface FetchPokemonsParams {
  offset: number;
  limit: number;
}

export const fetchPokemons = (params: FetchPokemonsParams): Promise<Pokemons> =>
  httpClient.get<Pokemons>(POKEMON, { params });

export const fetchPokemon = (name: string): Promise<Pokemon> =>
  httpClient.get<Pokemon>(`${POKEMON}/${name}`);
