import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { MerchantService } from './merchant.service';
import { CreateMerchantDto } from './dto/create-merchant.dto';
import { Merchant } from './merchant.entity';
import {
  FileFieldsInterceptor,
  FileInterceptor,
  FilesInterceptor,
} from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { MessagePattern } from '@nestjs/microservices';

@Controller('merchants')
export class MerchantController {
  constructor(private readonly merchantService: MerchantService) {}

  @Post('create')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'image', maxCount: 1 },
        { name: 'logo', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: './uploads/merchants',
          filename: (req, file, cb) => {
            const uniqueName =
              Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, uniqueName + extname(file.originalname));
          },
        }),
        fileFilter: (req, file, cb) => {
          if (!file.mimetype.startsWith('image/')) {
            return cb(
              new BadRequestException('Only image files are allowed!'),
              false,
            );
          }
          cb(null, true);
        },
      },
    ),
  )
  async createMerchant(
    @UploadedFiles()
    files: { image?: Express.Multer.File[]; logo?: Express.Multer.File[] },
    @Body() dto: CreateMerchantDto,
  ) {
    const image = files.image?.[0]?.filename;
    const logo = files.logo?.[0]?.filename;

    return this.merchantService.create(dto, image, logo);
  }

  @Get('get-all')
  async findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 20,
    @Query('giftcards') giftcards = 'false',
  ) {
    return this.merchantService.findAll({
      page: +page,
      limit: +limit,
      includeGiftcards: giftcards === 'true',
    });
  }

  @Get('grouped-by-category')
  async getMerchantsGroupedByCategory() {
    return this.merchantService.getMerchantsGroupedByCategory();
  }

  @Get(':id')
  async getMerchant(@Param('id') id: number): Promise<Merchant | null> {
    const merchant = await this.merchantService.findOne(id);
    if (!merchant) {
      return null;
    }
    return merchant;
  }

  // @Put('update/:id')
  // @UseInterceptors(FileInterceptor('image'))
  // async update(
  //   @Param('id', ParseIntPipe) id: number,
  //   @Body() dto: Partial<CreateMerchantDto>,
  //   @UploadedFile() image: Express.Multer.File,
  // ) {
  //   return this.merchantService.update(id, dto, image?.filename);
  // }
  @Put('update/:id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'image', maxCount: 1 },
        { name: 'logo', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: './uploads/merchants',
          filename: (req, file, cb) => {
            const uniqueName =
              Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, uniqueName + extname(file.originalname));
          },
        }),
        fileFilter: (req, file, cb) => {
          if (!file.mimetype.startsWith('image/')) {
            return cb(
              new BadRequestException('Only image files are allowed!'),
              false,
            );
          }
          cb(null, true);
        },
      },
    ),
  )
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Partial<CreateMerchantDto>,
    @UploadedFiles()
    files: { image?: Express.Multer.File[]; logo?: Express.Multer.File[] },
  ) {
    const image = files.image?.[0]?.filename;
    const logo = files.logo?.[0]?.filename;

    return this.merchantService.update(id, dto, image, logo);
  }

  @Delete('delete/:id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.merchantService.delete(id);
    return { message: 'Merchant set to inactive' };
  }

  @MessagePattern('get_merchant')
  async getMerchantById(data: { id: number }) {
    const { id } = data;
    return this.merchantService.findOne(id);
  }
}
