import type { HttpClient } from '../http';
import type { SearchResponse, ResourceType } from '@starwars/types';

export class SearchResource {
  constructor(private readonly http: HttpClient) {}

  /** Search across all resources or a specific resource type */
  async query(q: string, type?: ResourceType): Promise<SearchResponse> {
    return this.http.get<SearchResponse>('search', {
      params: { q, ...(type ? { type } : {}) },
    });
  }
}
