import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsPositive,
  IsInt,
  Min,
  Max,
  Length,
  IsIn,
  ValidateNested,
  IsUrl,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class PriceDto {
  @ApiProperty({ example: 25.99, description: 'Price amount' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  amount: number;

  @ApiProperty({ example: 'USD', description: 'Currency code (ISO 4217)' })
  @IsString()
  @Length(3, 3)
  currency: string;
}

export class CreateStampRequestDto {
  @ApiProperty({ example: 'Penny Black', description: 'Stamp name' })
  @IsString()
  @Length(1, 255)
  name: string;

  @ApiProperty({ example: 'United Kingdom', description: 'Country of origin' })
  @IsString()
  @Length(1, 100)
  country: string;

  @ApiProperty({ example: 1840, description: 'Year of issue' })
  @IsInt()
  @Min(1840)
  @Max(new Date().getFullYear())
  year: number;

  @ApiProperty({
    example: 'EXCELLENT',
    description: 'Stamp condition',
    enum: ['MINT', 'NEAR_MINT', 'EXCELLENT', 'VERY_FINE', 'FINE', 'AVERAGE', 'POOR'],
  })
  @IsString()
  @IsIn(['MINT', 'NEAR_MINT', 'EXCELLENT', 'VERY_FINE', 'FINE', 'AVERAGE', 'POOR'])
  condition: string;

  @ApiProperty({ type: PriceDto, description: 'Stamp price' })
  @ValidateNested()
  @Type(() => PriceDto)
  price: PriceDto;

  @ApiPropertyOptional({ example: 'First adhesive postage stamp', description: 'Stamp description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'https://example.com/stamp.jpg', description: 'Image URL' })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiPropertyOptional({ example: 'SG1', description: 'Catalog number' })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  catalogNumber?: string;

  @ApiPropertyOptional({ example: true, description: 'Whether stamp is in collection' })
  @IsOptional()
  @IsBoolean()
  isInCollection?: boolean;
}

export class UpdateStampRequestDto {
  @ApiPropertyOptional({ example: 'Updated Stamp Name', description: 'Stamp name' })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  name?: string;

  @ApiPropertyOptional({ example: 'Updated description', description: 'Stamp description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'https://example.com/new-stamp.jpg', description: 'Image URL' })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiPropertyOptional({ example: 'SG1a', description: 'Catalog number' })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  catalogNumber?: string;
}

export class StampSearchQueryDto {
  @ApiPropertyOptional({ example: 'Penny', description: 'Search by stamp name' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'United Kingdom', description: 'Filter by country' })
  @IsOptional()
  @IsString()
  country?: string;

  @ApiPropertyOptional({ example: 1840, description: 'Filter by specific year' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  year?: number;

  @ApiPropertyOptional({ example: 1840, description: 'Filter by minimum year' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  minYear?: number;

  @ApiPropertyOptional({ example: 1900, description: 'Filter by maximum year' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  maxYear?: number;

  @ApiPropertyOptional({ example: true, description: 'Filter by collection status' })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean()
  isInCollection?: boolean;

  @ApiPropertyOptional({ example: 'SG', description: 'Search by catalog number' })
  @IsOptional()
  @IsString()
  catalogNumber?: string;

  @ApiPropertyOptional({ example: 1, description: 'Page number (default: 1)' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ example: 10, description: 'Items per page (default: 10, max: 100)' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}