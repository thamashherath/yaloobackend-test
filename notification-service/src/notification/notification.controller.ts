import { Controller, Get, Param, Put } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { NotificationService } from './notification.service';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get('get/:user_mobile')
    async getGiftcards(@Param('user_mobile') user_mobile: string) {
      return this.notificationService.findNotifications(user_mobile);
  }

  @Put('markAsRead/:id')
  async markAsRead(@Param('id') id: string) {
    await this.notificationService.markAsRead(Number(id));
    return { message: 'Notification marked as read' };
  }

  @MessagePattern('create_notification')
  async handleCreateNotification(data: any) {
    return this.notificationService.createNotification(data);
  }
}
