import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedResponse } from '../../common/pagination/paginated-response';
import { Planet } from './planet.entity';
import { PlanetQueryDto } from './dto/planet-query.dto';

@Injectable()
export class PlanetsService {
  constructor(@InjectRepository(Planet) private readonly repo: Repository<Planet>) {}

  async findAll(query: PlanetQueryDto): Promise<PaginatedResponse<Planet>> {
    const { page, limit, name, climate, terrain } = query;
    const qb = this.repo.createQueryBuilder('planet');

    if (name) qb.andWhere('planet.name ILIKE :name', { name: `%${name}%` });
    if (climate) qb.andWhere('planet.climate ILIKE :climate', { climate: `%${climate}%` });
    if (terrain) qb.andWhere('planet.terrain ILIKE :terrain', { terrain: `%${terrain}%` });

    qb.skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return new PaginatedResponse(data, total, page, limit);
  }

  async findOne(id: number): Promise<Planet> {
    const planet = await this.repo.findOne({ where: { id } });
    if (!planet) throw new NotFoundException(`Planet #${id} not found`);
    return planet;
  }
}
