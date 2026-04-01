import type { HttpClient } from '../http';
import type { Vehicle, VehicleQueryParams, PaginatedResponse } from '@starwars/types';

export class VehiclesResource {
  constructor(private readonly http: HttpClient) {}

  async list(params?: VehicleQueryParams): Promise<PaginatedResponse<Vehicle>> {
    return this.http.get<PaginatedResponse<Vehicle>>('vehicles', { params });
  }

  async get(id: number): Promise<Vehicle> {
    return this.http.get<Vehicle>(`vehicles/${id}`);
  }
}
