import type { HttpClient } from '../http';
import type {
  Character,
  CharacterQueryParams,
  PaginatedResponse,
} from '@starwars/types';

export class CharactersResource {
  constructor(private readonly http: HttpClient) {}

  /** List all characters with optional filtering and pagination */
  async list(params?: CharacterQueryParams): Promise<PaginatedResponse<Character>> {
    return this.http.get<PaginatedResponse<Character>>('characters', { params });
  }

  /** Get a single character by ID */
  async get(id: number): Promise<Character> {
    return this.http.get<Character>(`characters/${id}`);
  }
}
