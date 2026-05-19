import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CreateStampRequest, Stamp } from '../../services/stamp.service';

@Component({
  selector: 'app-stamp-form',
  templateUrl: './stamp-form.component.html',
  styleUrls: ['./stamp-form.component.css']
})
export class StampFormComponent {
  @Input() stamp: Stamp | null = null;
  @Input() loading = false;
  @Output() submitForm = new EventEmitter<CreateStampRequest>();
  @Output() cancelForm = new EventEmitter<void>();

  stampForm: FormGroup;

  conditionOptions = [
    { value: 'MINT', label: 'Mint' },
    { value: 'NEAR_MINT', label: 'Near Mint' },
    { value: 'EXCELLENT', label: 'Excellent' },
    { value: 'VERY_FINE', label: 'Very Fine' },
    { value: 'FINE', label: 'Fine' },
    { value: 'AVERAGE', label: 'Average' },
    { value: 'POOR', label: 'Poor' },
  ];

  currencyOptions = [
    { value: 'USD', label: 'US Dollar (USD)' },
    { value: 'EUR', label: 'Euro (EUR)' },
    { value: 'GBP', label: 'British Pound (GBP)' },
    { value: 'JPY', label: 'Japanese Yen (JPY)' },
    { value: 'CAD', label: 'Canadian Dollar (CAD)' },
    { value: 'AUD', label: 'Australian Dollar (AUD)' },
  ];

  constructor(private formBuilder: FormBuilder) {
    this.stampForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.stamp) {
      this.populateForm();
    }
  }

  private createForm(): FormGroup {
    return this.formBuilder.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      country: ['', [Validators.required, Validators.maxLength(100)]],
      year: ['', [Validators.required, Validators.min(1840), Validators.max(new Date().getFullYear())]],
      condition: ['', Validators.required],
      priceAmount: ['', [Validators.required, Validators.min(0)]],
      priceCurrency: ['USD', Validators.required],
      description: [''],
      imageUrl: ['', Validators.pattern(/https?:\/\/.+/)],
      catalogNumber: ['', Validators.maxLength(100)],
      isInCollection: [false]
    });
  }

  private populateForm(): void {
    if (!this.stamp) return;

    this.stampForm.patchValue({
      name: this.stamp.name,
      country: this.stamp.country,
      year: this.stamp.year,
      condition: this.stamp.condition.grade,
      priceAmount: this.stamp.price.amount,
      priceCurrency: this.stamp.price.currency,
      description: this.stamp.description || '',
      imageUrl: this.stamp.imageUrl || '',
      catalogNumber: this.stamp.catalogNumber || '',
      isInCollection: this.stamp.isInCollection
    });
  }

  onSubmit(): void {
    if (this.stampForm.valid) {
      const formValue = this.stampForm.value;
      const stampRequest: CreateStampRequest = {
        name: formValue.name,
        country: formValue.country,
        year: formValue.year,
        condition: formValue.condition,
        price: {
          amount: formValue.priceAmount,
          currency: formValue.priceCurrency
        },
        description: formValue.description || undefined,
        imageUrl: formValue.imageUrl || undefined,
        catalogNumber: formValue.catalogNumber || undefined,
        isInCollection: formValue.isInCollection
      };

      this.submitForm.emit(stampRequest);
    }
  }

  onCancel(): void {
    this.cancelForm.emit();
  }

  getFieldError(fieldName: string): string {
    const field = this.stampForm.get(fieldName);
    if (field && field.errors && field.touched) {
      const errors = field.errors;
      
      if (errors['required']) return `${this.getFieldLabel(fieldName)} is required`;
      if (errors['maxLength']) return `${this.getFieldLabel(fieldName)} is too long`;
      if (errors['min']) return `${this.getFieldLabel(fieldName)} must be at least ${errors['min'].min}`;
      if (errors['max']) return `${this.getFieldLabel(fieldName)} must be at most ${errors['max'].max}`;
      if (errors['pattern']) return `${this.getFieldLabel(fieldName)} format is invalid`;
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      name: 'Name',
      country: 'Country',
      year: 'Year',
      condition: 'Condition',
      priceAmount: 'Price',
      priceCurrency: 'Currency',
      description: 'Description',
      imageUrl: 'Image URL',
      catalogNumber: 'Catalog Number'
    };
    return labels[fieldName] || fieldName;
  }
}