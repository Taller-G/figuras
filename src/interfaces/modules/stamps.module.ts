import { Module } from '@nestjs/common';
import { StampsController } from '../controllers/stamps.controller';
import { CreateStampUseCase } from '@application/use-cases/create-stamp.use-case';
import { GetStampUseCase } from '@application/use-cases/get-stamp.use-case';
import { UpdateStampUseCase } from '@application/use-cases/update-stamp.use-case';
import { SearchStampsUseCase } from '@application/use-cases/search-stamps.use-case';
import { StampRepository } from '@domain/repositories/stamp.repository';
import { TypeOrmStampRepository } from '@infrastructure/repositories/typeorm-stamp.repository';
import { DatabaseModule } from '@infrastructure/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [StampsController],
  providers: [
    {
      provide: StampRepository,
      useClass: TypeOrmStampRepository,
    },
    CreateStampUseCase,
    GetStampUseCase,
    UpdateStampUseCase,
    SearchStampsUseCase,
  ],
  exports: [StampRepository],
})
export class StampsModule {}