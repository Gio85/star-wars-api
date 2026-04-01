export interface Vehicle {
  id: number;
  name: string;
  model: string;
  manufacturer: string;
  costInCredits: string;
  length: string;
  maxAtmospheringSpeed: string;
  crew: string;
  passengers: string;
  cargoCapacity: string;
  consumables: string;
  vehicleClass: string;
  createdAt: string;
  updatedAt: string;
}

export interface VehicleQueryParams {
  page?: number;
  limit?: number;
  name?: string;
  vehicleClass?: string;
  manufacturer?: string;
}
