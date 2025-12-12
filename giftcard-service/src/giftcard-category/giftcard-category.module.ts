import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GiftcardCategoryController } from './giftcard-category.controller';
import { GiftcardCategoryService } from './giftcard-category.service';
import { GiftcardCategory } from './giftcard-category.entity';
import { CategoryDesignModule } from '../category-design/category-design.module';
import { LogClientService } from '../shared/log-client/log-client.service';
import { MicroservicesModule } from '../shared/microservices/microservices.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([GiftcardCategory]),
    CategoryDesignModule,
    MicroservicesModule,
  ],
  controllers: [GiftcardCategoryController],
  providers: [GiftcardCategoryService, LogClientService],
})
export class GiftcardCategoryModule {}
