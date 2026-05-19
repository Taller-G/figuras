import { CollectionRepository } from '@domain/repositories/collection.repository';
import { StampRepository } from '@domain/repositories/stamp.repository';
import { CollectionId } from '@domain/value-objects/collection-id.vo';
import { StampId } from '@domain/value-objects/stamp-id.vo';
import { AddStampToCollectionDto, CollectionResponseDto } from '../dtos/collection.dto';

export class AddStampToCollectionUseCase {
  constructor(
    private readonly collectionRepository: CollectionRepository,
    private readonly stampRepository: StampRepository,
  ) {}

  async execute(dto: AddStampToCollectionDto): Promise<CollectionResponseDto | null> {
    const collectionId = CollectionId.fromString(dto.collectionId);
    const stampId = StampId.fromString(dto.stampId);

    // Verify collection exists
    const collection = await this.collectionRepository.findById(collectionId);
    if (!collection) {
      throw new Error('Collection not found');
    }

    // Verify stamp exists
    const stamp = await this.stampRepository.findById(stampId);
    if (!stamp) {
      throw new Error('Stamp not found');
    }

    // Add stamp to collection
    collection.addStamp(stampId);

    // Mark stamp as in collection if not already
    if (!stamp.isInCollection) {
      stamp.addToCollection();
      await this.stampRepository.update(stamp);
    }

    const updatedCollection = await this.collectionRepository.update(collection);
    return this.toResponseDto(updatedCollection);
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