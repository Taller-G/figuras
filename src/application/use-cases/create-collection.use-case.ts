import { Collection } from '@domain/entities/collection.entity';
import { CollectionRepository } from '@domain/repositories/collection.repository';
import { CreateCollectionDto, CollectionResponseDto } from '../dtos/collection.dto';

export class CreateCollectionUseCase {
  constructor(private readonly collectionRepository: CollectionRepository) {}

  async execute(dto: CreateCollectionDto): Promise<CollectionResponseDto> {
    const collection = Collection.create({
      name: dto.name,
      description: dto.description,
      ownerId: dto.ownerId,
      stampIds: [],
      isPublic: dto.isPublic || false,
    });

    const savedCollection = await this.collectionRepository.save(collection);
    return this.toResponseDto(savedCollection);
  }

  private toResponseDto(collection: Collection): CollectionResponseDto {
    return {
      id: collection.id.toString(),
      name: collection.name,
      description: collection.description,
      ownerId: collection.ownerId,
      stampCount: collection.stampCount,
      isPublic: collection.isPublic,
      createdAt: collection.createdAt,
      updatedAt: collection.updatedAt,
    };
  }
}