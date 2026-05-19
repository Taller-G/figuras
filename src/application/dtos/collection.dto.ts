export interface CreateCollectionDto {
  name: string;
  description?: string;
  ownerId: string;
  isPublic?: boolean;
}

export interface UpdateCollectionDto {
  name?: string;
  description?: string;
  isPublic?: boolean;
}

export interface CollectionResponseDto {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  stampCount: number;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CollectionWithStampsDto {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  stamps: Array<{
    id: string;
    name: string;
    country: string;
    year: number;
    imageUrl?: string;
  }>;
  stampCount: number;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CollectionSearchDto {
  name?: string;
  ownerId?: string;
  isPublic?: boolean;
  page?: number;
  limit?: number;
}

export interface PaginatedCollectionResponseDto {
  items: CollectionResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AddStampToCollectionDto {
  collectionId: string;
  stampId: string;
}

export interface RemoveStampFromCollectionDto {
  collectionId: string;
  stampId: string;
}