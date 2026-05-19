import { Stamp } from '@domain/entities/stamp.entity';
import { StampRepository } from '@domain/repositories/stamp.repository';
import { StampCondition } from '@domain/value-objects/stamp-condition.vo';
import { Price } from '@domain/value-objects/price.vo';
import { CreateStampDto, StampResponseDto } from '../dtos/stamp.dto';

export class CreateStampUseCase {
  constructor(private readonly stampRepository: StampRepository) {}

  async execute(dto: CreateStampDto): Promise<StampResponseDto> {
    const condition = StampCondition.fromString(dto.condition);
    const price = Price.create(dto.price.amount, dto.price.currency);

    const stamp = Stamp.create({
      name: dto.name,
      country: dto.country,
      year: dto.year,
      condition,
      price,
      description: dto.description,
      imageUrl: dto.imageUrl,
      catalogNumber: dto.catalogNumber,
      isInCollection: dto.isInCollection || false,
    });

    const savedStamp = await this.stampRepository.save(stamp);
    return this.toResponseDto(savedStamp);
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