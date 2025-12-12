import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GiftcardModule } from './giftcard/giftcard.module';
import { GiftcardCategoryModule } from './giftcard-category/giftcard-category.module';
import { CategoryDesignModule } from './category-design/category-design.module';
import { GiftcardCategory } from './giftcard-category/giftcard-category.entity';
import { CategoryDesign } from './category-design/category-design.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST') || 'localhost',
        port: configService.get<number>('DB_PORT') || 3306,
        username: configService.get<string>('DB_USERNAME') || 'root',
        password: configService.get<string>('DB_PASSWORD') || '',
        database: configService.get<string>('DB_NAME') || 'enig_giftcard',
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    GiftcardModule,
    GiftcardCategoryModule,
    CategoryDesignModule,
    ScheduleModule.forRoot(),
  ],
})
export class AppModule {}
