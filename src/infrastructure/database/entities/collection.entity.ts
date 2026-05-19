import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('collections')
@Index(['ownerId'])
@Index(['isPublic'])
export class CollectionEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column('text', { nullable: true })
  description?: string;

  @Column({ length: 255 })
  @Index()
  ownerId: string;

  @Column('text', { array: true, default: '{}' })
  stampIds: string[];

  @Column('boolean', { default: false })
  @Index()
  isPublic: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}