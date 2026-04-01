import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PlanetsService } from './planets.service';
import { PlanetQueryDto } from './dto/planet-query.dto';

@ApiTags('Planets')
@Controller('planets')
export class PlanetsController {
  constructor(private readonly service: PlanetsService) {}

  @Get()
  @ApiOperation({ summary: 'List all planets' })
  findAll(@Query() query: PlanetQueryDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a planet by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
