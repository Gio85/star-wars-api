import { createHttpClient, HttpClientOptions } from './http';
import { CharactersResource } from './resources/characters';
import { FilmsResource } from './resources/films';
import { PlanetsResource } from './resources/planets';
import { SpeciesResource } from './resources/species';
import { StarshipsResource } from './resources/starships';
import { VehiclesResource } from './resources/vehicles';
import { SearchResource } from './resources/search';

export interface SWClientOptions {
  /** Base URL of the Star Wars API. Defaults to the public API. */
  baseUrl: string;
  /** Optional API key for authenticated requests. */
  apiKey?: string;
  /** Request timeout in milliseconds. Default: 10000 */
  timeout?: number;
}

/**
 * Star Wars API Client
 *
 * @example
 * ```ts
 * import { SWClient } from 'star-wars-sdk';
 *
 * const client = new SWClient({ baseUrl: 'https://your-api.com' });
 *
 * // List characters
 * const characters = await client.characters.list({ page: 1, name: 'Luke' });
 *
 * // Get a specific film
 * const film = await client.films.get(1);
 *
 * // Search across all resources
 * const results = await client.search.query('Skywalker');
 * ```
 */
export class SWClient {
  public readonly characters: CharactersResource;
  public readonly films: FilmsResource;
  public readonly planets: PlanetsResource;
  public readonly species: SpeciesResource;
  public readonly starships: StarshipsResource;
  public readonly vehicles: VehiclesResource;
  public readonly search: SearchResource;

  constructor(options: SWClientOptions) {
    const http = createHttpClient(options);
    this.characters = new CharactersResource(http);
    this.films = new FilmsResource(http);
    this.planets = new PlanetsResource(http);
    this.species = new SpeciesResource(http);
    this.starships = new StarshipsResource(http);
    this.vehicles = new VehiclesResource(http);
    this.search = new SearchResource(http);
  }
}
