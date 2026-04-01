import type { HttpClient } from '../http';
import type { Film, FilmQueryParams, PaginatedResponse } from '@starwars/types';

export class FilmsResource {
  constructor(private readonly http: HttpClient) {}

  /** List all films with optional filtering and pagination */
  async list(params?: FilmQueryParams): Promise<PaginatedResponse<Film>> {
    return this.http.get<PaginatedResponse<Film>>('films', { params });
  }

  /** Get a single film by ID */
  async get(id: number): Promise<Film> {
    return this.http.get<Film>(`films/${id}`);
  }
}
