import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import {
  CollectionRepository,
  CollectionSearchCriteria,
} from '@domain/repositories/collection.repository';
import { PaginationOptions, PaginatedResult } from '@domain/repositories/stamp.repository';
import { Collection } from '@domain/entities/collection.entity';
import { CollectionId } from '@domain/value-objects/collection-id.vo';
import { StampId } from '@domain/value-objects/stamp-id.vo';
import { CollectionEntity } from '../database/entities/collection.entity';

@Injectable()
export class TypeOrmCollectionRepository implements CollectionRepository {
  constructor(
    @InjectRepository(CollectionEntity)
    private readonly repository: Repository<CollectionEntity>,
  ) {}

  async save(collection: Collection): Promise<Collection> {
    const entity = this.toEntity(collection);
    const savedEntity = await this.repository.save(entity);
    return this.toDomain(savedEntity);
  }

  async findById(id: CollectionId): Promise<Collection | null> {
    const entity = await this.repository.findOne({
      where: { id: id.toString() },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(options?: PaginationOptions): Promise<PaginatedResult<Collection>> {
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

  async findByOwnerId(
    ownerId: string,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Collection>> {
    return this.findByCriteria({ ownerId }, options);
  }

  async findPublicCollections(
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Collection>> {
    return this.findByCriteria({ isPublic: true }, options);
  }

  async findByCriteria(
    criteria: CollectionSearchCriteria,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Collection>> {
    const page = options?.page || 1;
    const limit = options?.limit || 10;
    const skip = (page - 1) * limit;

    const queryBuilder = this.buildCriteriaQuery(criteria);
    
    const [entities, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('collection.createdAt', 'DESC')
      .getManyAndCount();

    return {
      items: entities.map(entity => this.toDomain(entity)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async update(collection: Collection): Promise<Collection> {
    const entity = this.toEntity(collection);
    const updatedEntity = await this.repository.save(entity);
    return this.toDomain(updatedEntity);
  }

  async delete(id: CollectionId): Promise<void> {
    await this.repository.delete({ id: id.toString() });
  }

  async exists(id: CollectionId): Promise<boolean> {
    const count = await this.repository.count({
      where: { id: id.toString() },
    });
    return count > 0;
  }

  async count(): Promise<number> {
    return this.repository.count();
  }

  async countByOwnerId(ownerId: string): Promise<number> {
    return this.repository.count({ where: { ownerId } });
  }

  private buildCriteriaQuery(
    criteria: CollectionSearchCriteria,
  ): SelectQueryBuilder<CollectionEntity> {
    const queryBuilder = this.repository.createQueryBuilder('collection');

    if (criteria.name) {
      queryBuilder.andWhere('collection.name ILIKE :name', {
        name: `%${criteria.name}%`,
      });
    }

    if (criteria.ownerId) {
      queryBuilder.andWhere('collection.ownerId = :ownerId', {
        ownerId: criteria.ownerId,
      });
    }

    if (criteria.isPublic !== undefined) {
      queryBuilder.andWhere('collection.isPublic = :isPublic', {
        isPublic: criteria.isPublic,
      });
    }

    return queryBuilder;
  }

  private toEntity(collection: Collection): CollectionEntity {
    const entity = new CollectionEntity();
    entity.id = collection.id.toString();
    entity.name = collection.name;
    entity.description = collection.description;
    entity.ownerId = collection.ownerId;
    entity.stampIds = collection.stampIds.map(id => id.toString());
    entity.isPublic = collection.isPublic;
    entity.createdAt = collection.createdAt;
    entity.updatedAt = collection.updatedAt;
    return entity;
  }

  private toDomain(entity: CollectionEntity): Collection {
    const id = CollectionId.fromString(entity.id);
    const stampIds = entity.stampIds.map(id => StampId.fromString(id));

    return Collection.create({
      id,
      name: entity.name,
      description: entity.description,
      ownerId: entity.ownerId,
      stampIds,
      isPublic: entity.isPublic,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }
}