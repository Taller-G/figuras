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
import { CreateStampUseCase } from '@application/use-cases/create-stamp.use-case';
import { GetStampUseCase } from '@application/use-cases/get-stamp.use-case';
import { UpdateStampUseCase } from '@application/use-cases/update-stamp.use-case';
import { SearchStampsUseCase } from '@application/use-cases/search-stamps.use-case';
import {
  CreateStampRequestDto,
  UpdateStampRequestDto,
  StampSearchQueryDto,
} from '../dtos/stamp-request.dto';

@ApiTags('stamps')
@Controller('stamps')
export class StampsController {
  constructor(
    private readonly createStampUseCase: CreateStampUseCase,
    private readonly getStampUseCase: GetStampUseCase,
    private readonly updateStampUseCase: UpdateStampUseCase,
    private readonly searchStampsUseCase: SearchStampsUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new stamp' })
  @ApiResponse({ status: 201, description: 'Stamp created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async createStamp(@Body(ValidationPipe) dto: CreateStampRequestDto) {
    try {
      return await this.createStampUseCase.execute(dto);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create stamp',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a stamp by ID' })
  @ApiResponse({ status: 200, description: 'Stamp found' })
  @ApiResponse({ status: 404, description: 'Stamp not found' })
  async getStamp(@Param('id') id: string) {
    try {
      const stamp = await this.getStampUseCase.execute(id);
      
      if (!stamp) {
        throw new HttpException('Stamp not found', HttpStatus.NOT_FOUND);
      }

      return stamp;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Invalid stamp ID format',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a stamp' })
  @ApiResponse({ status: 200, description: 'Stamp updated successfully' })
  @ApiResponse({ status: 404, description: 'Stamp not found' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async updateStamp(
    @Param('id') id: string,
    @Body(ValidationPipe) dto: UpdateStampRequestDto,
  ) {
    try {
      const updatedStamp = await this.updateStampUseCase.execute(id, dto);
      
      if (!updatedStamp) {
        throw new HttpException('Stamp not found', HttpStatus.NOT_FOUND);
      }

      return updatedStamp;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        error.message || 'Failed to update stamp',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get()
  @ApiOperation({ summary: 'Search stamps' })
  @ApiResponse({ status: 200, description: 'Stamps found' })
  async searchStamps(@Query(ValidationPipe) query: StampSearchQueryDto) {
    try {
      return await this.searchStampsUseCase.execute(query);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to search stamps',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}