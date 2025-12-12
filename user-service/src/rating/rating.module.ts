import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rating } from './rating.entity';
import { RatingService } from './rating.service';
import { RatingController } from './rating.controller';
import { UserModule } from '../user/user.module';
import { LogClientService } from '../shared/log-client/log-client.service';
import { MicroservicesModule } from '../shared/microservices/microservices.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Rating]),
    UserModule,
    MicroservicesModule,
  ],
  providers: [RatingService, LogClientService],
  controllers: [RatingController],
})
export class RatingModule {}
