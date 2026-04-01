export interface Film {
  id: number;
  title: string;
  episodeId: number;
  openingCrawl: string;
  director: string;
  producer: string;
  releaseDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface FilmQueryParams {
  page?: number;
  limit?: number;
  title?: string;
  director?: string;
}
