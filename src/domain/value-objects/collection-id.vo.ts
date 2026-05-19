import { v4 as uuidv4 } from 'uuid';

export class CollectionId {
  private constructor(private readonly value: string) {
    this.validate();
  }

  static create(): CollectionId {
    return new CollectionId(uuidv4());
  }

  static fromString(id: string): CollectionId {
    return new CollectionId(id);
  }

  private validate(): void {
    if (!this.value || this.value.trim().length === 0) {
      throw new Error('CollectionId cannot be empty');
    }

    // UUID v4 validation regex
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(this.value)) {
      throw new Error('Invalid CollectionId format');
    }
  }

  getValue(): string {
    return this.value;
  }

  toString(): string {
    return this.value;
  }

  equals(other: CollectionId): boolean {
    return this.value === other.value;
  }
}