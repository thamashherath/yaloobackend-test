import { Module } from '@nestjs/common';
import { CategoryDesignController } from './category-design.controller';
import { CategoryDesignService } from './category-design.service';
import { CategoryDesign } from './category-design.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogClientService } from '../shared/log-client/log-client.service';
import { MicroservicesModule } from '../shared/microservices/microservices.module';

@Module({
  imports: [TypeOrmModule.forFeature([CategoryDesign]), MicroservicesModule],
  controllers: [CategoryDesignController],
  providers: [CategoryDesignService, LogClientService],
  exports: [CategoryDesignService],
})
export class CategoryDesignModule {}
