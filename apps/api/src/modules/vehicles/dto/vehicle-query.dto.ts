import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/pagination/pagination.dto';

export class VehicleQueryDto extends PaginationDto {
  @ApiPropertyOptional() @IsOptional() @IsString() name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() vehicleClass?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() manufacturer?: string;
}
