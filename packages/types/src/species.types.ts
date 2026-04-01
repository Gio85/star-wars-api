export interface Species {
  id: number;
  name: string;
  classification: string;
  designation: string;
  averageHeight: string;
  skinColors: string;
  hairColors: string;
  eyeColors: string;
  averageLifespan: string;
  language: string;
  homeworldId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface SpeciesQueryParams {
  page?: number;
  limit?: number;
  name?: string;
  classification?: string;
}
