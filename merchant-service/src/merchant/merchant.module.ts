import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Merchant } from './merchant.entity';
import { MerchantService } from './merchant.service';
import { MerchantController } from './merchant.controller';
import { MerchantCategory } from '../merchant-category/merchant-category.entity';
import { MerchantCategoryService } from '../merchant-category/merchant-category.service';
import { CategoryModule } from '../category/category.module';
import { LogClientService } from '../shared/log-client/log-client.service';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';
import { MicroservicesModule } from '../shared/microservices/microservices.module';
import { GiftcardClientService } from '../shared/giftcard-client/giftcard-client.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Merchant, MerchantCategory]),
    CategoryModule,
    MicroservicesModule,
  ],
  providers: [
    MerchantService,
    MerchantCategoryService,
    LogClientService,
    NotificationClientService,
    GiftcardClientService,
  ],
  controllers: [MerchantController],
  exports: [MerchantService, TypeOrmModule],
})
export class MerchantModule {}
