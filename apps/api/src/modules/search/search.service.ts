import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Character } from '../characters/character.entity';
import { Film } from '../films/film.entity';
import { Planet } from '../planets/planet.entity';
import { Species } from '../species/species.entity';
import { Starship } from '../starships/starship.entity';
import { Vehicle } from '../vehicles/vehicle.entity';

export type ResourceType = 'characters' | 'films' | 'planets' | 'species' | 'starships' | 'vehicles';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Character) private readonly characters: Repository<Character>,
    @InjectRepository(Film) private readonly films: Repository<Film>,
    @InjectRepository(Planet) private readonly planets: Repository<Planet>,
    @InjectRepository(Species) private readonly species: Repository<Species>,
    @InjectRepository(Starship) private readonly starships: Repository<Starship>,
    @InjectRepository(Vehicle) private readonly vehicles: Repository<Vehicle>,
  ) {}

  async search(q: string, type?: ResourceType) {
    const results: Array<{ type: string; data: unknown }> = [];
    const run = async (repo: Repository<{ name: string }>, typeName: string, field = 'name') => {
      const rows = await repo
        .createQueryBuilder('e')
        .where(`e.${field} ILIKE :q`, { q: `%${q}%` })
        .limit(5)
        .getMany();
      rows.forEach((data) => results.push({ type: typeName, data }));
    };

    if (!type || type === 'characters') await run(this.characters as Repository<{ name: string }>, 'character');
    if (!type || type === 'films') {
      const rows = await this.films.createQueryBuilder('f').where('f.title ILIKE :q', { q: `%${q}%` }).limit(5).getMany();
      rows.forEach((data) => results.push({ type: 'film', data }));
    }
    if (!type || type === 'planets') await run(this.planets as Repository<{ name: string }>, 'planet');
    if (!type || type === 'species') await run(this.species as Repository<{ name: string }>, 'species');
    if (!type || type === 'starships') await run(this.starships as Repository<{ name: string }>, 'starship');
    if (!type || type === 'vehicles') await run(this.vehicles as Repository<{ name: string }>, 'vehicle');

    return { results, total: results.length, query: q };
  }
}
