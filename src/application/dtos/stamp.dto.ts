export interface CreateStampDto {
  name: string;
  country: string;
  year: number;
  condition: string;
  price: {
    amount: number;
    currency: string;
  };
  description?: string;
  imageUrl?: string;
  catalogNumber?: string;
  isInCollection?: boolean;
}

export interface UpdateStampDto {
  name?: string;
  description?: string;
  imageUrl?: string;
  catalogNumber?: string;
}

export interface StampResponseDto {
  id: string;
  name: string;
  country: string;
  year: number;
  condition: {
    grade: string;
    description: string;
  };
  price: {
    amount: number;
    currency: string;
  };
  description?: string;
  imageUrl?: string;
  catalogNumber?: string;
  isInCollection: boolean;
  collectionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface StampSearchDto {
  name?: string;
  country?: string;
  year?: number;
  minYear?: number;
  maxYear?: number;
  isInCollection?: boolean;
  catalogNumber?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedStampResponseDto {
  items: StampResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StampValuationDto {
  stampId: string;
  currentPrice: {
    amount: number;
    currency: string;
  };
  estimatedValue: {
    amount: number;
    currency: string;
  };
  accuracy: 'undervalued' | 'overvalued' | 'accurate';
  deviation: number;
}

export interface UpdateStampConditionDto {
  condition: string;
}

export interface UpdateStampPriceDto {
  amount: number;
  currency: string;
}