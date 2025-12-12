import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable()
export class NotificationClientService implements OnModuleInit {
  constructor(
    @Inject('NOTIFICATION_SERVICE') private readonly notificationClient: ClientProxy,
  ) {}

  async onModuleInit() {
    try {
      await this.notificationClient.connect();
      console.log('Connected to Notification Microservice');
    } catch (error) {
      console.error('Failed to connect to Notification Microservice:', error.message);
    }
  }

  async notification(user_mobile: string, title: string, message: string) {
    const payload = {
      user_mobile,
      title,
      message,
      timestamp: new Date().toISOString(),
    };

    try {
      const result = await firstValueFrom(
        this.notificationClient.send('create_notification', payload).pipe(
          retry(3),
          catchError(err => {
            console.error('Notification service failed after retries:', err.message);
            return throwError(() => err);
          })
        )
      );
      return result;
    } catch (error) {
      console.error('Notification failed completely:', error.message);
      return null;
    }
  }
}
