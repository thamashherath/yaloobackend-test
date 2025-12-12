import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    ClientsModule.registerAsync([
      {
        name: 'USER_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('USER_SERVICE_HOST') || 'localhost',
            port: configService.get<number>('USER_SERVICE_PORT') || 8081,
            retryAttempts: 5,
            retryDelay: 1000,
          },
        }),
      },

      {
        name: 'MERCHANT_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('MERCHANT_SERVICE_HOST') || 'localhost',
            port: configService.get<number>('MERCHANT_SERVICE_PORT') || 8082,
            retryAttempts: 5,
            retryDelay: 1000,
          },
        }),
      },

      {
        name: 'LOG_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('LOG_SERVICE_HOST') || 'localhost',
            port: configService.get<number>('LOG_SERVICE_PORT') || 8080,
            retryAttempts: 5,
            retryDelay: 1000,
          },
        }),
      },

      {
        name: 'NOTIFICATION_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('NOTIFICATION_SERVICE_HOST') || 'localhost',
            port: configService.get<number>('NOTIFICATION_SERVICE_PORT') || 8086,
            retryAttempts: 5,
            retryDelay: 1000,
          },
        }),
      },
      
    ]),
  ],
  exports: [ClientsModule], 
})
export class MicroservicesModule {}
