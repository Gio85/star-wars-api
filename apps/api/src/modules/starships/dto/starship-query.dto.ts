import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/pagination/pagination.dto';

export class StarshipQueryDto extends PaginationDto {
  @ApiPropertyOptional() @IsOptional() @IsString() name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() starshipClass?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() manufacturer?: string;
}
