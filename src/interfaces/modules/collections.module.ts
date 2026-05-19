import { Module } from '@nestjs/common';
import { CollectionsController } from '../controllers/collections.controller';
import { CreateCollectionUseCase } from '@application/use-cases/create-collection.use-case';
import { AddStampToCollectionUseCase } from '@application/use-cases/add-stamp-to-collection.use-case';
import { CollectionRepository } from '@domain/repositories/collection.repository';
import { StampRepository } from '@domain/repositories/stamp.repository';
import { TypeOrmCollectionRepository } from '@infrastructure/repositories/typeorm-collection.repository';
import { TypeOrmStampRepository } from '@infrastructure/repositories/typeorm-stamp.repository';
import { DatabaseModule } from '@infrastructure/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [CollectionsController],
  providers: [
    {
      provide: CollectionRepository,
      useClass: TypeOrmCollectionRepository,
    },
    {
      provide: StampRepository,
      useClass: TypeOrmStampRepository,
    },
    CreateCollectionUseCase,
    AddStampToCollectionUseCase,
  ],
  exports: [CollectionRepository],
})
export class CollectionsModule {}