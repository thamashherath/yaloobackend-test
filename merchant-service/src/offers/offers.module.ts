import { Module } from '@nestjs/common';
import { OffersService } from './offers.service';
import { OffersController } from './offers.controller';
import { MerchantService } from '../merchant/merchant.service';
import { LogClientService } from '../shared/log-client/log-client.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MicroservicesModule } from '../shared/microservices/microservices.module';
import { OffersEntity } from './offers.entity';
import { MerchantModule } from '../merchant/merchant.module';
import { CategoryModule } from '../category/category.module';
import { MerchantCategoryService } from '../merchant-category/merchant-category.service';
import { MerchantCategoryModule } from '../merchant-category/merchant-category.module';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';
import { GiftcardClientService } from '../shared/giftcard-client/giftcard-client.service';
import { Merchant } from '../merchant/merchant.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([OffersEntity, Merchant]),
    MerchantModule,
    CategoryModule,
    MerchantCategoryModule,
    MicroservicesModule,
  ],
  providers: [
    OffersService,
    MerchantService,
    LogClientService,
    MerchantCategoryService,
    GiftcardClientService,
    NotificationClientService,
  ],
  controllers: [OffersController],
})
export class OffersModule {}
