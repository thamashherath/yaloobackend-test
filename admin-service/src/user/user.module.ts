import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LogClientService } from '../shared/log-client/log-client.service';
import { MicroservicesModule } from '../shared/microservices/microservices.module';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    ConfigModule,
    MicroservicesModule,
  ],
  controllers: [UserController],
  providers: [UserService, LogClientService, NotificationClientService],
  exports: [UserService],
})
export class UsersModule {}
