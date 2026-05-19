import { StampRepository, StampSearchCriteria, PaginationOptions } from '@domain/repositories/stamp.repository';
import { Stamp } from '@domain/entities/stamp.entity';
import { StampSearchDto, PaginatedStampResponseDto, StampResponseDto } from '../dtos/stamp.dto';

export class SearchStampsUseCase {
  constructor(private readonly stampRepository: StampRepository) {}

  async execute(dto: StampSearchDto): Promise<PaginatedStampResponseDto> {
    const criteria: StampSearchCriteria = {
      name: dto.name,
      country: dto.country,
      year: dto.year,
      minYear: dto.minYear,
      maxYear: dto.maxYear,
      isInCollection: dto.isInCollection,
      catalogNumber: dto.catalogNumber,
    };

    const pagination: PaginationOptions = {
      page: dto.page || 1,
      limit: dto.limit || 10,
    };

    const result = await this.stampRepository.findByCriteria(criteria, pagination);

    return {
      items: result.items.map(stamp => this.toResponseDto(stamp)),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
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