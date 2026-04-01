import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { StarshipsService } from './starships.service';
import { StarshipQueryDto } from './dto/starship-query.dto';

@ApiTags('Starships')
@Controller('starships')
export class StarshipsController {
  constructor(private readonly service: StarshipsService) {}

  @Get()
  @ApiOperation({ summary: 'List all starships' })
  findAll(@Query() query: StarshipQueryDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a starship by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
