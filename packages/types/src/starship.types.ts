export interface Starship {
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
  hyperdriveRating: string;
  mglt: string;
  starshipClass: string;
  createdAt: string;
  updatedAt: string;
}

export interface StarshipQueryParams {
  page?: number;
  limit?: number;
  name?: string;
  starshipClass?: string;
  manufacturer?: string;
}
