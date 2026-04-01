import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedResponse } from '../../common/pagination/paginated-response';
import { Film } from './film.entity';
import { FilmQueryDto } from './dto/film-query.dto';

@Injectable()
export class FilmsService {
  constructor(@InjectRepository(Film) private readonly repo: Repository<Film>) {}

  async findAll(query: FilmQueryDto): Promise<PaginatedResponse<Film>> {
    const { page, limit, title, director } = query;
    const qb = this.repo.createQueryBuilder('film');
    if (title) qb.andWhere('film.title ILIKE :title', { title: `%${title}%` });
    if (director) qb.andWhere('film.director ILIKE :director', { director: `%${director}%` });
    qb.skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return new PaginatedResponse(data, total, page, limit);
  }

  async findOne(id: number): Promise<Film> {
    const film = await this.repo.findOne({
      where: { id },
      relations: ['characters', 'planets', 'species', 'starships', 'vehicles'],
    });
    if (!film) throw new NotFoundException(`Film #${id} not found`);
    return film;
  }
}
