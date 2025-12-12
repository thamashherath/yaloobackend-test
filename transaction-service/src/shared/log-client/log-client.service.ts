import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable()
export class LogClientService implements OnModuleInit {
  constructor(
    @Inject('LOG_SERVICE') private readonly logClient: ClientProxy,
  ) {}

  async onModuleInit() {
    try {
      await this.logClient.connect();
      console.log('Connected to Log Microservice');
    } catch (error) {
      console.error('Failed to connect to Log Microservice:', error.message);
    }
  }

  async log(action: string, user_id: number, details?: any) {
    const payload = {
      service: 'transaction-service',
      action,
      user_id,
      details,
      timestamp: new Date().toISOString(),
    };

    try {
      const result = await firstValueFrom(
        this.logClient.send('create_log', payload).pipe(
          retry(3), 
          catchError(err => {
            console.error('Log service failed after retries:', err.message);
            return throwError(() => err);
          })
        )
      );
      return result;
    } catch (error) {
      console.error('Logging failed completely:', error.message);
      return null;
    }
  }
}
