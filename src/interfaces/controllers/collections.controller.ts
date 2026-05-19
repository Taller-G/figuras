import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpStatus,
  HttpException,
  ValidationPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateCollectionUseCase } from '@application/use-cases/create-collection.use-case';
import { AddStampToCollectionUseCase } from '@application/use-cases/add-stamp-to-collection.use-case';
import {
  CreateCollectionRequestDto,
  AddStampToCollectionRequestDto,
} from '../dtos/collection-request.dto';

@ApiTags('collections')
@Controller('collections')
export class CollectionsController {
  constructor(
    private readonly createCollectionUseCase: CreateCollectionUseCase,
    private readonly addStampToCollectionUseCase: AddStampToCollectionUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new collection' })
  @ApiResponse({ status: 201, description: 'Collection created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async createCollection(@Body(ValidationPipe) dto: CreateCollectionRequestDto) {
    try {
      return await this.createCollectionUseCase.execute(dto);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create collection',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Post(':id/stamps')
  @ApiOperation({ summary: 'Add a stamp to a collection' })
  @ApiResponse({ status: 200, description: 'Stamp added to collection successfully' })
  @ApiResponse({ status: 404, description: 'Collection or stamp not found' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async addStampToCollection(
    @Param('id') collectionId: string,
    @Body(ValidationPipe) dto: AddStampToCollectionRequestDto,
  ) {
    try {
      const result = await this.addStampToCollectionUseCase.execute({
        collectionId,
        stampId: dto.stampId,
      });

      if (!result) {
        throw new HttpException('Collection not found', HttpStatus.NOT_FOUND);
      }

      return result;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        error.message || 'Failed to add stamp to collection',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}