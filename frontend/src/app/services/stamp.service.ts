import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Stamp {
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

export interface CreateStampRequest {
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

export interface StampSearchParams {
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

export interface PaginatedStampResponse {
  items: Stamp[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable({
  providedIn: 'root'
})
export class StampService {
  private readonly apiUrl = `${environment.apiUrl}/stamps`;

  constructor(private http: HttpClient) {}

  createStamp(stamp: CreateStampRequest): Observable<Stamp> {
    return this.http.post<Stamp>(this.apiUrl, stamp);
  }

  getStamp(id: string): Observable<Stamp> {
    return this.http.get<Stamp>(`${this.apiUrl}/${id}`);
  }

  searchStamps(params: StampSearchParams): Observable<PaginatedStampResponse> {
    let httpParams = new HttpParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });

    return this.http.get<PaginatedStampResponse>(this.apiUrl, { params: httpParams });
  }

  updateStamp(id: string, updates: Partial<CreateStampRequest>): Observable<Stamp> {
    return this.http.put<Stamp>(`${this.apiUrl}/${id}`, updates);
  }

  deleteStamp(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}