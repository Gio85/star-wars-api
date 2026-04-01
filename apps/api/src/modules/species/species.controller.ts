import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { SpeciesService } from './species.service';
import { SpeciesQueryDto } from './dto/species-query.dto';

@ApiTags('Species')
@Controller('species')
export class SpeciesController {
  constructor(private readonly service: SpeciesService) {}

  @Get()
  @ApiOperation({ summary: 'List all species' })
  findAll(@Query() query: SpeciesQueryDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a species by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
