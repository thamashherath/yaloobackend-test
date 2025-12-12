import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { OffersService } from './offers.service';
import { OffersEntity } from './offers.entity';
import { CreateOffersDto } from './dto/create-offers.dto/create-offers.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { existsSync, mkdirSync } from 'fs';
import { extname } from 'path';
import { MerchantService } from '../merchant/merchant.service';

@Controller('offers')
export class OffersController {
  constructor(
    private readonly offersService: OffersService,
    private readonly merchantService: MerchantService,
  ) {}

  @Post('create')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'image', maxCount: 1 }], {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const folder = './uploads/offerimages';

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
    }),
  )
  async createOffer(
    @Body() dto: CreateOffersDto,
    @UploadedFiles()
    files: {
      image?: Express.Multer.File[];
    },
  ) {
    const image = files.image?.[0]?.filename;

    return this.offersService.create(dto, image);
    // return this.offersService.create(dto, files.image?.[0]);
  }

  @Get('get-all')
  async findAll(@Query('page') page = 1, @Query('limit') limit = 20) {
    // return 'Hello World!';
    // console.log('Hello World!');

    return this.offersService.findAll({
      page: +page,
      limit: +limit,
    });
  }

  @Get('get-merchents-list')
  async getMerchents(
    @Query('page') page = 1,
    @Query('limit') limit = 20,
    @Query('giftcards') giftcards = 'false',
  ) {
    // console.log('sss');

    // return 'dsdddddddddddddddddd';

    return this.merchantService.findAll({
      page: +page,
      limit: +limit,
      includeGiftcards: giftcards === 'false',
    });
  }

  @Get(':id')
  async getOffer(@Param('id') id: number): Promise<OffersEntity | null> {
    // console.log(id);

    const offer = await this.offersService.findOne(id);
    // console.log(offer);

    if (!offer) {
      return null;
    }
    return offer;
  }

  @Put('update/:id')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'image', maxCount: 1 }], {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const folder = './uploads/offerimages';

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
    }),
  )
  async updateOffer(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateOffersDto,
    @UploadedFiles()
    files: {
      image?: Express.Multer.File[];
    },
  ) {
    // console.log(id);
    // console.log(dto);

    const image = files.image?.[0]?.filename;

    return this.offersService.update(id, dto, image);
    // return this.offersService.create(dto, files.image?.[0]);
  }

  @Delete('delete/:id')
  async deleteOffer(@Param('id', ParseIntPipe) id: number) {
    try {
      const deletedOffer = await this.offersService.deleteOffer(id);
      return {
        message: 'Offer marked as inactive successfully',
        Offer: deletedOffer,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error deleting Offer',
        HttpStatus.NOT_FOUND,
      );
    }
  }
}
