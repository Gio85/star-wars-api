import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedResponse } from '../../common/pagination/paginated-response';
import { Character } from './character.entity';
import { CharacterQueryDto } from './dto/character-query.dto';

@Injectable()
export class CharactersService {
  constructor(@InjectRepository(Character) private readonly repo: Repository<Character>) {}

  async findAll(query: CharacterQueryDto): Promise<PaginatedResponse<Character>> {
    const { page, limit, name, gender, homeworldId, speciesId } = query;
    const qb = this.repo
      .createQueryBuilder('character')
      .leftJoinAndSelect('character.homeworld', 'homeworld')
      .leftJoinAndSelect('character.species', 'species');

    if (name) qb.andWhere('character.name ILIKE :name', { name: `%${name}%` });
    if (gender) qb.andWhere('character.gender = :gender', { gender });
    if (homeworldId) qb.andWhere('character.homeworldId = :homeworldId', { homeworldId });
    if (speciesId) qb.andWhere('species.id = :speciesId', { speciesId });

    qb.skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return new PaginatedResponse(data, total, page, limit);
  }

  async findOne(id: number): Promise<Character> {
    const character = await this.repo.findOne({
      where: { id },
      relations: ['homeworld', 'species', 'starships', 'vehicles'],
    });
    if (!character) throw new NotFoundException(`Character #${id} not found`);
    return character;
  }
}
