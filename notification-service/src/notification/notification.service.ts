import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './notification.entity';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);
  
  constructor(@InjectRepository(Notification) private notificationRepo: Repository<Notification>) {
    this.logger.log('NotificationService initialized successfully');
  }

  async createNotification(data: {
    user_mobile: string;
    title: string;
    message: string;
  }) {
    this.logger.log(`Creating notification for user: ${data.user_mobile}, title: ${data.title}`);
    
    try {
      const log = this.notificationRepo.create({
        ...data,
        isRead: false,
      });
      const savedNotification = await this.notificationRepo.save(log);
      this.logger.log(`Notification created successfully with ID: ${savedNotification.id}`);
      return savedNotification;
    } catch (error) {
      this.logger.error(`Failed to create notification for user ${data.user_mobile}: ${error.message}`);
      throw error;
    }
  }

  async findNotifications(user_mobile: string): Promise<any[]> {
    this.logger.log(`Fetching notifications for user: ${user_mobile}`);
    
    try {
      const notifications = await this.notificationRepo.find({
        where: {
          user_mobile,
        },
      });
      this.logger.log(`Found ${notifications.length} notifications for user: ${user_mobile}`);
      return notifications;
    } catch (error) {
      this.logger.error(`Failed to fetch notifications for user ${user_mobile}: ${error.message}`);
      throw error;
    }
  }

  async markAsRead(id: number): Promise<void> {
    this.logger.log(`Marking notification as read: ${id}`);
    
    try {
      await this.notificationRepo.update(id, { isRead: true });
      this.logger.log(`Notification marked as read successfully: ${id}`);
    } catch (error) {
      this.logger.error(`Failed to mark notification as read ${id}: ${error.message}`);
      throw error;
    }
  }
}
