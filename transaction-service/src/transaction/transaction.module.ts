import { Module } from '@nestjs/common';
import { TransactionController } from './transaction.controller';
import { TransactionService } from './transaction.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transaction } from './transaction.entity';
import { MicroservicesModule } from '../shared/microservices/microservices.module';
import { GiftcardClientService } from '../shared/giftcard-client/giftcard-client.service';
import { LogClientService } from '../shared/log-client/log-client.service';
import { UserClientService } from '../shared/user-client/user-client.service';
import { MerchantClientService } from '../shared/merchant-client/merchant-client.service';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';

@Module({
  imports: [TypeOrmModule.forFeature([Transaction]), MicroservicesModule],
  controllers: [TransactionController],
  providers: [
    TransactionService,
    GiftcardClientService,
    LogClientService,
    UserClientService,
    MerchantClientService,
    NotificationClientService,
  ],
})
export class TransactionModule {}
