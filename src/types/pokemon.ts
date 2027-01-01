interface NamedResource {
  name: string;
  url: string;
}

export interface Pokemon {
  id: number;
  name: string;
  types: { slot: number; type: NamedResource }[];
  abilities: {
    slot: number;
    is_hidden?: boolean;
    ability: NamedResource;
  }[];
  stats: { base_stat: number; stat: NamedResource }[];
  sprites: {
    front_default: string | null;
  };
  height?: number | null;
  weight?: number | null;
}

export interface Pokemons {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: {
    name: string;
    url: string;
  }[];
}
