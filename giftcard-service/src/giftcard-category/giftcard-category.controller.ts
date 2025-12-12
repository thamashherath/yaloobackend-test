import {
  Controller,
  Post,
  Body,
  UploadedFiles,
  UseInterceptors,
  Get,
  Delete,
  ParseIntPipe,
  Param,
  HttpException,
  HttpStatus,
  Patch,
  Put,
  Query,
} from '@nestjs/common';
import { GiftcardCategoryService } from './giftcard-category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('giftcard-categories')
export class GiftcardCategoryController {
  constructor(private readonly categoryService: GiftcardCategoryService) {}

  @Post('create')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'icon', maxCount: 1 },
        { name: 'designs', maxCount: 10 },
      ],
      {
        storage: diskStorage({
          destination: (req, file, cb) => {
            const folder =
              file.fieldname === 'icon'
                ? './uploads/icons'
                : './uploads/designs';

            if (!existsSync(folder)) {
              mkdirSync(folder, { recursive: true });
            }

            cb(null, folder);
          },
          filename: (req, file, cb) => {
            const uniqueSuffix =
              Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, uniqueSuffix + extname(file.originalname));
          },
        }),
      },
    ),
  )
  async createCategory(
    @Body() dto: CreateCategoryDto,
    @UploadedFiles()
    files: {
      icon?: Express.Multer.File[];
      designs?: Express.Multer.File[];
    },
  ) {
    return this.categoryService.createCategory(
      dto,
      files.icon?.[0],
      files.designs || [],
    );
  }

  // @Get('get')
  // async getAll() {
  //   return this.categoryService.getAllCategories();
  // }
  @Get('get')
  async getAll(@Query('merchant_id') merchantId?: number) {
    return this.categoryService.getAllCategories(
      merchantId ? +merchantId : undefined,
    );
  }

  @Put('update/:id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'icon', maxCount: 1 },
        { name: 'designs', maxCount: 10 },
      ],
      {
        storage: diskStorage({
          destination: (req, file, cb) => {
            const folder =
              file.fieldname === 'icon'
                ? './uploads/icons'
                : './uploads/designs';

            if (!existsSync(folder)) {
              mkdirSync(folder, { recursive: true });
            }

            cb(null, folder);
          },
          filename: (req, file, cb) => {
            const uniqueSuffix =
              Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, uniqueSuffix + extname(file.originalname));
          },
        }),
      },
    ),
  )
  async updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: any,
    @UploadedFiles()
    files: {
      icon?: Express.Multer.File[];
      designs?: Express.Multer.File[];
    },
  ) {
    // extract merchant ID per design
    const merchantMap: (number | null)[] = [];

    const designMerchantsRaw = dto['design_merchants'] || {};
    const designFiles = files.designs || [];

    for (let i = 0; i < designFiles.length; i++) {
      const raw = designMerchantsRaw[i] ?? '';
      merchantMap.push(raw ? Number(raw) : null);
    }

    return this.categoryService.updateCategory(
      id,
      dto,
      files.icon?.[0],
      designFiles,
      merchantMap,
    );
  }

  @Delete('delete/:id')
  async deleteCategory(@Param('id', ParseIntPipe) id: number) {
    try {
      const deletedCategory = await this.categoryService.deleteCategory(id);
      return {
        message: 'Category marked as inactive successfully',
        category: deletedCategory,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error deleting category',
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @Patch('activate/:id')
  async activateCategory(@Param('id', ParseIntPipe) id: number) {
    try {
      const activatedCategory = await this.categoryService.activateCategory(id);
      return {
        message: 'Category marked as active successfully',
        category: activatedCategory,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error activating category',
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @MessagePattern('findCategoriesByNames')
  async handleFindCategoriesByNames(@Payload() names: string[]) {
    if (!Array.isArray(names)) return [];

    return await this.categoryService.findByNames(names); // You already wrote this method
  }
}
// function PUT(arg0: string): (target: GiftcardCategoryController, propertyKey: "updateCategory", descriptor: TypedPropertyDescriptor<(dto: CreateCategoryDto, files: {
//   icon?: Express.Multer.File[];
//   designs?: Express.Multer.File[];
// }) => Promise<...>>) => void | TypedPropertyDescriptor<...> {
//   throw new Error('Function not implemented.');
// }
