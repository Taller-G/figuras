import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StampService, Stamp, StampSearchParams, PaginatedStampResponse } from '../../services/stamp.service';

@Component({
  selector: 'app-stamps',
  templateUrl: './stamps.component.html',
  styleUrls: ['./stamps.component.css']
})
export class StampsPageComponent implements OnInit {
  stamps: Stamp[] = [];
  loading = false;
  error: string | null = null;
  searchForm: FormGroup;
  
  // Pagination
  currentPage = 1;
  pageSize = 12;
  totalItems = 0;
  totalPages = 0;

  // Filter options
  conditionOptions = [
    { value: 'MINT', label: 'Mint' },
    { value: 'NEAR_MINT', label: 'Near Mint' },
    { value: 'EXCELLENT', label: 'Excellent' },
    { value: 'VERY_FINE', label: 'Very Fine' },
    { value: 'FINE', label: 'Fine' },
    { value: 'AVERAGE', label: 'Average' },
    { value: 'POOR', label: 'Poor' },
  ];

  constructor(
    private stampService: StampService,
    private formBuilder: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.searchForm = this.formBuilder.group({
      name: [''],
      country: [''],
      year: [''],
      minYear: [''],
      maxYear: [''],
      isInCollection: [''],
      catalogNumber: ['']
    });
  }

  ngOnInit(): void {
    this.loadStamps();
  }

  loadStamps(): void {
    this.loading = true;
    this.error = null;

    const searchParams: StampSearchParams = {
      ...this.searchForm.value,
      page: this.currentPage,
      limit: this.pageSize
    };

    // Remove empty values
    Object.keys(searchParams).forEach(key => {
      if (searchParams[key as keyof StampSearchParams] === '' || 
          searchParams[key as keyof StampSearchParams] === null) {
        delete searchParams[key as keyof StampSearchParams];
      }
    });

    this.stampService.searchStamps(searchParams).subscribe({
      next: (response: PaginatedStampResponse) => {
        this.stamps = response.items;
        this.totalItems = response.total;
        this.totalPages = response.totalPages;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load stamps';
        this.loading = false;
        this.snackBar.open('Error loading stamps', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadStamps();
  }

  onClearSearch(): void {
    this.searchForm.reset();
    this.currentPage = 1;
    this.loadStamps();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadStamps();
  }

  getPaginationArray(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(this.totalPages, startPage + maxVisible - 1);

    // Adjust start page if we're near the end
    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }
}