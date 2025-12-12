import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LogClientService } from '../shared/log-client/log-client.service';
import { MicroservicesModule } from '../shared/microservices/microservices.module';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';
import { GiftcardClientService } from '../shared/giftcard-client/giftcard-client.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: configService.get<string>('JWT_EXPIRES_IN') },
      }),
      inject: [ConfigService],
    }),
    MicroservicesModule,
  ],
  controllers: [UserController],
  providers: [
    UserService,
    LogClientService,
    NotificationClientService,
    GiftcardClientService,
  ],
  exports: [UserService],
})
export class UserModule {}
