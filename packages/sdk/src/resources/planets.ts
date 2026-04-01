import type { HttpClient } from '../http';
import type { Planet, PlanetQueryParams, PaginatedResponse } from '@starwars/types';

export class PlanetsResource {
  constructor(private readonly http: HttpClient) {}

  async list(params?: PlanetQueryParams): Promise<PaginatedResponse<Planet>> {
    return this.http.get<PaginatedResponse<Planet>>('planets', { params });
  }

  async get(id: number): Promise<Planet> {
    return this.http.get<Planet>(`planets/${id}`);
  }
}
