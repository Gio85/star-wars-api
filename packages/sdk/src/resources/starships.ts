import type { HttpClient } from '../http';
import type { Starship, StarshipQueryParams, PaginatedResponse } from '@starwars/types';

export class StarshipsResource {
  constructor(private readonly http: HttpClient) {}

  async list(params?: StarshipQueryParams): Promise<PaginatedResponse<Starship>> {
    return this.http.get<PaginatedResponse<Starship>>('starships', { params });
  }

  async get(id: number): Promise<Starship> {
    return this.http.get<Starship>(`starships/${id}`);
  }
}
