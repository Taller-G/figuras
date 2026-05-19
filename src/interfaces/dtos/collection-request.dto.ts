import {
  IsString,
  IsBoolean,
  IsOptional,
  IsUUID,
  Length,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCollectionRequestDto {
  @ApiProperty({ example: 'My Vintage Stamps', description: 'Collection name' })
  @IsString()
  @Length(1, 255)
  name: string;

  @ApiPropertyOptional({ 
    example: 'A collection of vintage stamps from around the world',
    description: 'Collection description' 
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ 
    example: 'user-123',
    description: 'ID of the collection owner' 
  })
  @IsString()
  @Length(1, 255)
  ownerId: string;

  @ApiPropertyOptional({ 
    example: false,
    description: 'Whether the collection is public (default: false)' 
  })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}

export class UpdateCollectionRequestDto {
  @ApiPropertyOptional({ example: 'Updated Collection Name', description: 'Collection name' })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  name?: string;

  @ApiPropertyOptional({ example: 'Updated description', description: 'Collection description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: true, description: 'Whether the collection is public' })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}

export class AddStampToCollectionRequestDto {
  @ApiProperty({ 
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'UUID of the stamp to add' 
  })
  @IsString()
  @IsUUID(4)
  stampId: string;
}

export class RemoveStampFromCollectionRequestDto {
  @ApiProperty({ 
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'UUID of the stamp to remove' 
  })
  @IsString()
  @IsUUID(4)
  stampId: string;
}