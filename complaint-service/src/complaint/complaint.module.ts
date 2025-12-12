import { Module } from '@nestjs/common';
import { ComplaintController } from './complaint.controller';
import { ComplaintService } from './complaint.service';
import { Complaint } from './complaint.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MicroservicesModule } from '../shared/microservices/microservices.module';
import { LogClientService } from '../shared/log-client/log-client.service';
import { UserClientService } from '../shared/user-client/user-client.service';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';

@Module({
  imports: [TypeOrmModule.forFeature([Complaint]), MicroservicesModule],
  controllers: [ComplaintController],
  providers: [ComplaintService, LogClientService, UserClientService, NotificationClientService],
})
export class ComplaintModule {}
