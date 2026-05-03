import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { StatusService } from './status.service';

@ApiTags('status')
@Controller('status')
@UseGuards(ThrottlerGuard)
export class StatusController {
  constructor(private readonly statusService: StatusService) {}

  @Get()
  @ApiOperation({ summary: 'Check API and database health status' })
  getStatus() {
    return this.statusService.getStatus();
  }
}
