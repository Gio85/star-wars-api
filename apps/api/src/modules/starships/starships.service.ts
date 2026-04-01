import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedResponse } from '../../common/pagination/paginated-response';
import { Starship } from './starship.entity';
import { StarshipQueryDto } from './dto/starship-query.dto';

@Injectable()
export class StarshipsService {
  constructor(@InjectRepository(Starship) private readonly repo: Repository<Starship>) {}

  async findAll(query: StarshipQueryDto): Promise<PaginatedResponse<Starship>> {
    const { page, limit, name, starshipClass, manufacturer } = query;
    const qb = this.repo.createQueryBuilder('starship');
    if (name) qb.andWhere('starship.name ILIKE :name', { name: `%${name}%` });
    if (starshipClass) qb.andWhere('starship.starshipClass ILIKE :starshipClass', { starshipClass: `%${starshipClass}%` });
    if (manufacturer) qb.andWhere('starship.manufacturer ILIKE :manufacturer', { manufacturer: `%${manufacturer}%` });
    qb.skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return new PaginatedResponse(data, total, page, limit);
  }

  async findOne(id: number): Promise<Starship> {
    const starship = await this.repo.findOne({ where: { id } });
    if (!starship) throw new NotFoundException(`Starship #${id} not found`);
    return starship;
  }
}
