import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import {
  StampRepository,
  StampSearchCriteria,
  PaginationOptions,
  PaginatedResult,
} from '@domain/repositories/stamp.repository';
import { Stamp } from '@domain/entities/stamp.entity';
import { StampId } from '@domain/value-objects/stamp-id.vo';
import { StampCondition } from '@domain/value-objects/stamp-condition.vo';
import { Price } from '@domain/value-objects/price.vo';
import { StampEntity } from '../database/entities/stamp.entity';

@Injectable()
export class TypeOrmStampRepository implements StampRepository {
  constructor(
    @InjectRepository(StampEntity)
    private readonly repository: Repository<StampEntity>,
  ) {}

  async save(stamp: Stamp): Promise<Stamp> {
    const entity = this.toEntity(stamp);
    const savedEntity = await this.repository.save(entity);
    return this.toDomain(savedEntity);
  }

  async findById(id: StampId): Promise<Stamp | null> {
    const entity = await this.repository.findOne({
      where: { id: id.toString() },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(options?: PaginationOptions): Promise<PaginatedResult<Stamp>> {
    const page = options?.page || 1;
    const limit = options?.limit || 10;
    const skip = (page - 1) * limit;

    const [entities, total] = await this.repository.findAndCount({
      skip,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      items: entities.map(entity => this.toDomain(entity)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findByCriteria(
    criteria: StampSearchCriteria,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>> {
    const page = options?.page || 1;
    const limit = options?.limit || 10;
    const skip = (page - 1) * limit;

    const queryBuilder = this.buildCriteriaQuery(criteria);
    
    const [entities, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('stamp.createdAt', 'DESC')
      .getManyAndCount();

    return {
      items: entities.map(entity => this.toDomain(entity)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findByCountry(
    country: string,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>> {
    return this.findByCriteria({ country }, options);
  }

  async findByYear(
    year: number,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>> {
    return this.findByCriteria({ year }, options);
  }

  async findInCollection(
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>> {
    return this.findByCriteria({ isInCollection: true }, options);
  }

  async findNotInCollection(
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>> {
    return this.findByCriteria({ isInCollection: false }, options);
  }

  async update(stamp: Stamp): Promise<Stamp> {
    const entity = this.toEntity(stamp);
    const updatedEntity = await this.repository.save(entity);
    return this.toDomain(updatedEntity);
  }

  async delete(id: StampId): Promise<void> {
    await this.repository.delete({ id: id.toString() });
  }

  async exists(id: StampId): Promise<boolean> {
    const count = await this.repository.count({
      where: { id: id.toString() },
    });
    return count > 0;
  }

  async count(): Promise<number> {
    return this.repository.count();
  }

  async countByCriteria(criteria: StampSearchCriteria): Promise<number> {
    const queryBuilder = this.buildCriteriaQuery(criteria);
    return queryBuilder.getCount();
  }

  private buildCriteriaQuery(
    criteria: StampSearchCriteria,
  ): SelectQueryBuilder<StampEntity> {
    const queryBuilder = this.repository.createQueryBuilder('stamp');

    if (criteria.name) {
      queryBuilder.andWhere('stamp.name ILIKE :name', {
        name: `%${criteria.name}%`,
      });
    }

    if (criteria.country) {
      queryBuilder.andWhere('stamp.country ILIKE :country', {
        country: `%${criteria.country}%`,
      });
    }

    if (criteria.year) {
      queryBuilder.andWhere('stamp.year = :year', { year: criteria.year });
    }

    if (criteria.minYear) {
      queryBuilder.andWhere('stamp.year >= :minYear', {
        minYear: criteria.minYear,
      });
    }

    if (criteria.maxYear) {
      queryBuilder.andWhere('stamp.year <= :maxYear', {
        maxYear: criteria.maxYear,
      });
    }

    if (criteria.isInCollection !== undefined) {
      queryBuilder.andWhere('stamp.isInCollection = :isInCollection', {
        isInCollection: criteria.isInCollection,
      });
    }

    if (criteria.catalogNumber) {
      queryBuilder.andWhere('stamp.catalogNumber ILIKE :catalogNumber', {
        catalogNumber: `%${criteria.catalogNumber}%`,
      });
    }

    return queryBuilder;
  }

  private toEntity(stamp: Stamp): StampEntity {
    const entity = new StampEntity();
    entity.id = stamp.id.toString();
    entity.name = stamp.name;
    entity.country = stamp.country;
    entity.year = stamp.year;
    entity.condition = stamp.condition.getValue();
    entity.priceAmount = stamp.price.getAmount();
    entity.priceCurrency = stamp.price.getCurrency();
    entity.description = stamp.description;
    entity.imageUrl = stamp.imageUrl;
    entity.catalogNumber = stamp.catalogNumber;
    entity.isInCollection = stamp.isInCollection;
    entity.collectionDate = stamp.collectionDate;
    entity.createdAt = stamp.createdAt;
    entity.updatedAt = stamp.updatedAt;
    return entity;
  }

  private toDomain(entity: StampEntity): Stamp {
    const condition = StampCondition.fromString(entity.condition);
    const price = Price.create(entity.priceAmount, entity.priceCurrency);
    const id = StampId.fromString(entity.id);

    return Stamp.create({
      id,
      name: entity.name,
      country: entity.country,
      year: entity.year,
      condition,
      price,
      description: entity.description,
      imageUrl: entity.imageUrl,
      catalogNumber: entity.catalogNumber,
      isInCollection: entity.isInCollection,
      collectionDate: entity.collectionDate,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }
}