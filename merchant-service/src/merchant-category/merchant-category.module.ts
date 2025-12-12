import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MerchantCategoryController } from './merchant-category.controller';
import { MerchantCategoryService } from './merchant-category.service';
import { MerchantCategory } from './merchant-category.entity';
import { Merchant } from '../merchant/merchant.entity';
import { Category } from '../category/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MerchantCategory, Merchant, Category])],
  controllers: [MerchantCategoryController],
  providers: [MerchantCategoryService],
  exports: [MerchantCategoryService],
})
export class MerchantCategoryModule {}
