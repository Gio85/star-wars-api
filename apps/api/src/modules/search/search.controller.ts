import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { SearchService, ResourceType } from './search.service';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(private readonly service: SearchService) {}

  @Get()
  @ApiOperation({ summary: 'Search across all resources' })
  @ApiQuery({ name: 'q', required: true })
  @ApiQuery({ name: 'type', required: false, enum: ['characters', 'films', 'planets', 'species', 'starships', 'vehicles'] })
  search(@Query('q') q: string, @Query('type') type?: ResourceType) {
    return this.service.search(q, type);
  }
}
