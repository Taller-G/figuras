export class Price {
  private constructor(
    private readonly amount: number,
    private readonly currency: string,
  ) {
    this.validate();
  }

  static create(amount: number, currency: string = 'USD'): Price {
    return new Price(amount, currency);
  }

  private validate(): void {
    if (this.amount < 0) {
      throw new Error('Price amount cannot be negative');
    }

    if (!this.currency || this.currency.trim().length === 0) {
      throw new Error('Currency is required');
    }

    if (this.currency.length !== 3) {
      throw new Error('Currency must be a 3-letter ISO code');
    }

    // Round to 2 decimal places for currency precision
    const rounded = Math.round(this.amount * 100) / 100;
    if (rounded !== this.amount) {
      throw new Error('Price amount must have at most 2 decimal places');
    }
  }

  getAmount(): number {
    return this.amount;
  }

  getCurrency(): string {
    return this.currency;
  }

  equals(other: Price): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  isGreaterThan(other: Price): boolean {
    this.ensureSameCurrency(other);
    return this.amount > other.amount;
  }

  isLessThan(other: Price): boolean {
    this.ensureSameCurrency(other);
    return this.amount < other.amount;
  }

  add(other: Price): Price {
    this.ensureSameCurrency(other);
    return new Price(this.amount + other.amount, this.currency);
  }

  subtract(other: Price): Price {
    this.ensureSameCurrency(other);
    const newAmount = this.amount - other.amount;
    if (newAmount < 0) {
      throw new Error('Resulting price cannot be negative');
    }
    return new Price(newAmount, this.currency);
  }

  multiply(factor: number): Price {
    if (factor < 0) {
      throw new Error('Multiplication factor cannot be negative');
    }
    return new Price(Math.round(this.amount * factor * 100) / 100, this.currency);
  }

  private ensureSameCurrency(other: Price): void {
    if (this.currency !== other.currency) {
      throw new Error(`Cannot compare prices with different currencies: ${this.currency} vs ${other.currency}`);
    }
  }

  toString(): string {
    return `${this.amount.toFixed(2)} ${this.currency}`;
  }

  toJSON(): { amount: number; currency: string } {
    return {
      amount: this.amount,
      currency: this.currency,
    };
  }
}