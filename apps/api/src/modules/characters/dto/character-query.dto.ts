import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/pagination/pagination.dto';

export class CharacterQueryDto extends PaginationDto {
  @ApiPropertyOptional() @IsOptional() @IsString() name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() gender?: string;
  @ApiPropertyOptional() @IsOptional() @Type(() => Number) @IsInt() homeworldId?: number;
  @ApiPropertyOptional() @IsOptional() @Type(() => Number) @IsInt() speciesId?: number;
}
