import { Stamp } from '../entities/stamp.entity';
import { StampId } from '../value-objects/stamp-id.vo';

export interface StampSearchCriteria {
  name?: string;
  country?: string;
  year?: number;
  minYear?: number;
  maxYear?: number;
  isInCollection?: boolean;
  catalogNumber?: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StampRepository {
  save(stamp: Stamp): Promise<Stamp>;
  findById(id: StampId): Promise<Stamp | null>;
  findAll(options?: PaginationOptions): Promise<PaginatedResult<Stamp>>;
  findByCriteria(
    criteria: StampSearchCriteria,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>>;
  findByCountry(
    country: string,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>>;
  findByYear(
    year: number,
    options?: PaginationOptions,
  ): Promise<PaginatedResult<Stamp>>;
  findInCollection(options?: PaginationOptions): Promise<PaginatedResult<Stamp>>;
  findNotInCollection(options?: PaginationOptions): Promise<PaginatedResult<Stamp>>;
  update(stamp: Stamp): Promise<Stamp>;
  delete(id: StampId): Promise<void>;
  exists(id: StampId): Promise<boolean>;
  count(): Promise<number>;
  countByCriteria(criteria: StampSearchCriteria): Promise<number>;
}