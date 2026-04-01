export interface Planet {
  id: number;
  name: string;
  rotationPeriod: string;
  orbitalPeriod: string;
  diameter: string;
  climate: string;
  gravity: string;
  terrain: string;
  surfaceWater: string;
  population: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlanetQueryParams {
  page?: number;
  limit?: number;
  name?: string;
  climate?: string;
  terrain?: string;
}
