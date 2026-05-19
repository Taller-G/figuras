import { StampId } from '../value-objects/stamp-id.vo';
import { Price } from '../value-objects/price.vo';
import { StampCondition } from '../value-objects/stamp-condition.vo';

export interface StampProps {
  id?: StampId;
  name: string;
  country: string;
  year: number;
  condition: StampCondition;
  price: Price;
  description?: string;
  imageUrl?: string;
  catalogNumber?: string;
  isInCollection: boolean;
  collectionDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Stamp {
  private constructor(private readonly props: StampProps) {
    this.validateStamp();
  }

  static create(props: StampProps): Stamp {
    const id = props.id || StampId.create();
    const now = new Date();
    
    return new Stamp({
      ...props,
      id,
      createdAt: props.createdAt || now,
      updatedAt: props.updatedAt || now,
    });
  }

  private validateStamp(): void {
    if (!this.props.name || this.props.name.trim().length === 0) {
      throw new Error('Stamp name is required');
    }

    if (!this.props.country || this.props.country.trim().length === 0) {
      throw new Error('Stamp country is required');
    }

    if (this.props.year < 1840 || this.props.year > new Date().getFullYear()) {
      throw new Error('Invalid stamp year');
    }

    if (this.props.isInCollection && !this.props.collectionDate) {
      this.props.collectionDate = new Date();
    }
  }

  // Getters
  get id(): StampId {
    return this.props.id!;
  }

  get name(): string {
    return this.props.name;
  }

  get country(): string {
    return this.props.country;
  }

  get year(): number {
    return this.props.year;
  }

  get condition(): StampCondition {
    return this.props.condition;
  }

  get price(): Price {
    return this.props.price;
  }

  get description(): string | undefined {
    return this.props.description;
  }

  get imageUrl(): string | undefined {
    return this.props.imageUrl;
  }

  get catalogNumber(): string | undefined {
    return this.props.catalogNumber;
  }

  get isInCollection(): boolean {
    return this.props.isInCollection;
  }

  get collectionDate(): Date | undefined {
    return this.props.collectionDate;
  }

  get createdAt(): Date {
    return this.props.createdAt!;
  }

  get updatedAt(): Date {
    return this.props.updatedAt!;
  }

  // Business methods
  addToCollection(): void {
    if (this.props.isInCollection) {
      throw new Error('Stamp is already in collection');
    }

    this.props.isInCollection = true;
    this.props.collectionDate = new Date();
    this.touch();
  }

  removeFromCollection(): void {
    if (!this.props.isInCollection) {
      throw new Error('Stamp is not in collection');
    }

    this.props.isInCollection = false;
    this.props.collectionDate = undefined;
    this.touch();
  }

  updateCondition(newCondition: StampCondition): void {
    this.props.condition = newCondition;
    this.touch();
  }

  updatePrice(newPrice: Price): void {
    this.props.price = newPrice;
    this.touch();
  }

  updateDetails(details: {
    name?: string;
    description?: string;
    imageUrl?: string;
    catalogNumber?: string;
  }): void {
    if (details.name !== undefined) {
      if (!details.name || details.name.trim().length === 0) {
        throw new Error('Stamp name cannot be empty');
      }
      this.props.name = details.name;
    }

    if (details.description !== undefined) {
      this.props.description = details.description;
    }

    if (details.imageUrl !== undefined) {
      this.props.imageUrl = details.imageUrl;
    }

    if (details.catalogNumber !== undefined) {
      this.props.catalogNumber = details.catalogNumber;
    }

    this.touch();
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  equals(other: Stamp): boolean {
    return this.id.equals(other.id);
  }
}