import type { Character } from './character.types';
import type { Film } from './film.types';
import type { Planet } from './planet.types';
import type { Species } from './species.types';
import type { Starship } from './starship.types';
import type { Vehicle } from './vehicle.types';

export type ResourceType = 'characters' | 'films' | 'planets' | 'species' | 'starships' | 'vehicles';

export type SearchResult =
  | { type: 'character'; data: Character }
  | { type: 'film'; data: Film }
  | { type: 'planet'; data: Planet }
  | { type: 'species'; data: Species }
  | { type: 'starship'; data: Starship }
  | { type: 'vehicle'; data: Vehicle };

export interface SearchResponse {
  results: SearchResult[];
  total: number;
  query: string;
}
