import { Collection } from '../entities/collection.entity';
import { CollectionId } from '../value-objects/collection-id.vo';
import { PaginationOptions, PaginatedResult } from './stamp.repository';

export interface CollectionSearchCriteria {
  name?: string;
  ownerId?: string;
  isPublic?: boolean;
}

export interface CollectionRepository {
  save(collection: Collection): Promise<Collection>;
  findById(id: CollectionId): Promise<Collection | null>;
  findAll(options?: PaginationOptions): Promise<PaginatedResult<Collection>>;
  findByOwnerId(
    ownerId: string,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Collection>>;
  findPublicCollections(
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Collection>>;
  findByCriteria(
    criteria: CollectionSearchCriteria,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Collection>>;
  update(collection: Collection): Promise<Collection>;
  delete(id: CollectionId): Promise<void>;
  exists(id: CollectionId): Promise<boolean>;
  count(): Promise<number>;
  countByOwnerId(ownerId: string): Promise<number>;
}