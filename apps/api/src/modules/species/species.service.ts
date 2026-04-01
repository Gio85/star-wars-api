import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedResponse } from '../../common/pagination/paginated-response';
import { Species } from './species.entity';
import { SpeciesQueryDto } from './dto/species-query.dto';

@Injectable()
export class SpeciesService {
  constructor(@InjectRepository(Species) private readonly repo: Repository<Species>) {}

  async findAll(query: SpeciesQueryDto): Promise<PaginatedResponse<Species>> {
    const { page, limit, name, classification } = query;
    const qb = this.repo.createQueryBuilder('species');
    if (name) qb.andWhere('species.name ILIKE :name', { name: `%${name}%` });
    if (classification) qb.andWhere('species.classification ILIKE :classification', { classification: `%${classification}%` });
    qb.skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return new PaginatedResponse(data, total, page, limit);
  }

  async findOne(id: number): Promise<Species> {
    const species = await this.repo.findOne({ where: { id } });
    if (!species) throw new NotFoundException(`Species #${id} not found`);
    return species;
  }
}
