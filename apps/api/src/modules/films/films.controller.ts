import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilmsService } from './films.service';
import { FilmQueryDto } from './dto/film-query.dto';

@ApiTags('Films')
@Controller('films')
export class FilmsController {
  constructor(private readonly service: FilmsService) {}

  @Get()
  @ApiOperation({ summary: 'List all films' })
  findAll(@Query() query: FilmQueryDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a film by ID with full cast and relations' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
