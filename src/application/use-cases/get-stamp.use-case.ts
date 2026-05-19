import { StampRepository } from '@domain/repositories/stamp.repository';
import { StampId } from '@domain/value-objects/stamp-id.vo';
import { Stamp } from '@domain/entities/stamp.entity';
import { StampResponseDto } from '../dtos/stamp.dto';

export class GetStampUseCase {
  constructor(private readonly stampRepository: StampRepository) {}

  async execute(stampId: string): Promise<StampResponseDto | null> {
    const id = StampId.fromString(stampId);
    const stamp = await this.stampRepository.findById(id);
    
    if (!stamp) {
      return null;
    }

    return this.toResponseDto(stamp);
  }

  private toResponseDto(stamp: Stamp): StampResponseDto {
    return {
      id: stamp.id.toString(),
      name: stamp.name,
      country: stamp.country,
      year: stamp.year,
      condition: {
        grade: stamp.condition.getValue(),
        description: stamp.condition.getDescription(),
      },
      price: {
        amount: stamp.price.getAmount(),
        currency: stamp.price.getCurrency(),
      },
      description: stamp.description,
      imageUrl: stamp.imageUrl,
      catalogNumber: stamp.catalogNumber,
      isInCollection: stamp.isInCollection,
      collectionDate: stamp.collectionDate,
      createdAt: stamp.createdAt,
      updatedAt: stamp.updatedAt,
    };
  }
}