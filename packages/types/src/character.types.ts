import type { Film } from './film.types';
import type { Planet } from './planet.types';
import type { Species } from './species.types';
import type { Starship } from './starship.types';
import type { Vehicle } from './vehicle.types';

export interface Character {
  id: number;
  name: string;
  height: string;
  mass: string;
  hairColor: string;
  skinColor: string;
  eyeColor: string;
  birthYear: string;
  gender: string;
  homeworldId: number | null;
  homeworld?: Planet;
  films?: Film[];
  species?: Species[];
  starships?: Starship[];
  vehicles?: Vehicle[];
  createdAt: string;
  updatedAt: string;
}

export interface CharacterQueryParams {
  page?: number;
  limit?: number;
  name?: string;
  gender?: string;
  homeworldId?: number;
  speciesId?: number;
}
