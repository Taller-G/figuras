import { CollectionId } from '../value-objects/collection-id.vo';
import { StampId } from '../value-objects/stamp-id.vo';

export interface CollectionProps {
  id?: CollectionId;
  name: string;
  description?: string;
  ownerId: string;
  stampIds: StampId[];
  isPublic: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Collection {
  private constructor(private readonly props: CollectionProps) {
    this.validateCollection();
  }

  static create(props: CollectionProps): Collection {
    const id = props.id || CollectionId.create();
    const now = new Date();
    
    return new Collection({
      ...props,
      id,
      stampIds: props.stampIds || [],
      createdAt: props.createdAt || now,
      updatedAt: props.updatedAt || now,
    });
  }

  private validateCollection(): void {
    if (!this.props.name || this.props.name.trim().length === 0) {
      throw new Error('Collection name is required');
    }

    if (!this.props.ownerId || this.props.ownerId.trim().length === 0) {
      throw new Error('Collection owner is required');
    }
  }

  // Getters
  get id(): CollectionId {
    return this.props.id!;
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string | undefined {
    return this.props.description;
  }

  get ownerId(): string {
    return this.props.ownerId;
  }

  get stampIds(): StampId[] {
    return [...this.props.stampIds];
  }

  get stampCount(): number {
    return this.props.stampIds.length;
  }

  get isPublic(): boolean {
    return this.props.isPublic;
  }

  get createdAt(): Date {
    return this.props.createdAt!;
  }

  get updatedAt(): Date {
    return this.props.updatedAt!;
  }

  // Business methods
  addStamp(stampId: StampId): void {
    if (this.hasStamp(stampId)) {
      throw new Error('Stamp is already in this collection');
    }

    this.props.stampIds.push(stampId);
    this.touch();
  }

  removeStamp(stampId: StampId): void {
    const index = this.props.stampIds.findIndex(id => id.equals(stampId));
    if (index === -1) {
      throw new Error('Stamp is not in this collection');
    }

    this.props.stampIds.splice(index, 1);
    this.touch();
  }

  hasStamp(stampId: StampId): boolean {
    return this.props.stampIds.some(id => id.equals(stampId));
  }

  updateDetails(details: {
    name?: string;
    description?: string;
    isPublic?: boolean;
  }): void {
    if (details.name !== undefined) {
      if (!details.name || details.name.trim().length === 0) {
        throw new Error('Collection name cannot be empty');
      }
      this.props.name = details.name;
    }

    if (details.description !== undefined) {
      this.props.description = details.description;
    }

    if (details.isPublic !== undefined) {
      this.props.isPublic = details.isPublic;
    }

    this.touch();
  }

  makePublic(): void {
    this.props.isPublic = true;
    this.touch();
  }

  makePrivate(): void {
    this.props.isPublic = false;
    this.touch();
  }

  isEmpty(): boolean {
    return this.props.stampIds.length === 0;
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  equals(other: Collection): boolean {
    return this.id.equals(other.id);
  }
}