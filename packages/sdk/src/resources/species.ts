import type { HttpClient } from '../http';
import type { Species, SpeciesQueryParams, PaginatedResponse } from '@starwars/types';

export class SpeciesResource {
  constructor(private readonly http: HttpClient) {}

  async list(params?: SpeciesQueryParams): Promise<PaginatedResponse<Species>> {
    return this.http.get<PaginatedResponse<Species>>('species', { params });
  }

  async get(id: number): Promise<Species> {
    return this.http.get<Species>(`species/${id}`);
  }
}
