import { Injectable, Inject, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, throwError } from 'rxjs';
import { retry, catchError, timeout } from 'rxjs/operators';

@Injectable()
export class NotificationClientService implements OnModuleInit, OnModuleDestroy {
  private isConnected = false;

  constructor(
    @Inject('NOTIFICATION_SERVICE') private readonly notificationClient: ClientProxy,
  ) {}

  async onModuleInit() {
    try {
      // Wait a bit for the notification service to be ready
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await this.notificationClient.connect();
      this.isConnected = true;
      console.log('Connected to Notification Microservice');
    } catch (error) {
      console.error('Failed to connect to Notification Microservice:', error.message);
      this.isConnected = false;
    }
  }

  async onModuleDestroy() {
    try {
      if (this.isConnected) {
        await this.notificationClient.close();
        this.isConnected = false;
        console.log('Disconnected from Notification Microservice');
      }
    } catch (error) {
      console.error('Error closing notification client:', error.message);
    }
  }

  async notification(user_mobile: string, title: string, message: string) {
    // Check if we're connected before attempting to send
    if (!this.isConnected) {
      console.warn('Notification service not connected, attempting to reconnect...');
      try {
        await this.notificationClient.connect();
        this.isConnected = true;
      } catch (error) {
        console.error('Failed to reconnect to notification service:', error.message);
        return null;
      }
    }

    const payload = {
      user_mobile,
      title,
      message,
      timestamp: new Date().toISOString(),
    };

    try {
      const result = await firstValueFrom(
        this.notificationClient.send('create_notification', payload).pipe(
          timeout(5000), // 5 second timeout
          retry({
            count: 3,
            delay: 1000, // 1 second delay between retries
          }),
          catchError(err => {
            console.error('Notification service failed after retries:', err.message);
            this.isConnected = false; // Mark as disconnected on error
            return throwError(() => err);
          })
        )
      );
      return result;
    } catch (error) {
      console.error('Notification failed completely:', error.message);
      this.isConnected = false; // Mark as disconnected on error
      return null;
    }
  }
}
