import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('stamps')
@Index(['country', 'year'])
@Index(['isInCollection'])
export class StampEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 100 })
  @Index()
  country: string;

  @Column('integer')
  @Index()
  year: number;

  @Column({ length: 50 })
  condition: string;

  @Column('decimal', { precision: 10, scale: 2 })
  priceAmount: number;

  @Column({ length: 3, default: 'USD' })
  priceCurrency: string;

  @Column('text', { nullable: true })
  description?: string;

  @Column({ length: 500, nullable: true })
  imageUrl?: string;

  @Column({ length: 100, nullable: true })
  @Index()
  catalogNumber?: string;

  @Column('boolean', { default: false })
  @Index()
  isInCollection: boolean;

  @Column('timestamp', { nullable: true })
  collectionDate?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}