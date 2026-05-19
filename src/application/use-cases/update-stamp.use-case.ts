import { StampRepository } from '@domain/repositories/stamp.repository';
import { StampId } from '@domain/value-objects/stamp-id.vo';
import { Stamp } from '@domain/entities/stamp.entity';
import { UpdateStampDto, StampResponseDto } from '../dtos/stamp.dto';

export class UpdateStampUseCase {
  constructor(private readonly stampRepository: StampRepository) {}

  async execute(stampId: string, dto: UpdateStampDto): Promise<StampResponseDto | null> {
    const id = StampId.fromString(stampId);
    const stamp = await this.stampRepository.findById(id);
    
    if (!stamp) {
      return null;
    }

    stamp.updateDetails({
      name: dto.name,
      description: dto.description,
      imageUrl: dto.imageUrl,
      catalogNumber: dto.catalogNumber,
    });

    const updatedStamp = await this.stampRepository.update(stamp);
    return this.toResponseDto(updatedStamp);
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