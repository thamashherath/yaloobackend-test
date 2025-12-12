import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoticesService } from './notices.service';
import { NoticesController } from './notices.controller';
import { Notices } from './notices.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Notices])],
  controllers: [NoticesController],
  providers: [NoticesService],
})
export class NoticesModule {}
