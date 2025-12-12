import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable()
export class MerchantClientService implements OnModuleInit {
  constructor(
    @Inject('MERCHANT_SERVICE') private readonly merchantClient: ClientProxy,
  ) {}

  async onModuleInit() {
    try {
      await this.merchantClient.connect();
      console.log('Connected to Merchant Microservice');
    } catch (error) {
      console.error('Failed to connect to Merchant Microservice:', error.message);
    }
  }

  async getMerchantById(id: number) {
    try {
      return await firstValueFrom(
        this.merchantClient.send('get_merchant', { id }).pipe(
          retry(3),
          catchError(err => {
            console.error(`Error getting merchant by ID (${id}):`, err.message);
            return throwError(() => err);
          })
        )
      );
    } catch (error) {
      console.error(`Failed to get merchant by ID (${id}):`, error.message);
      return null;
    }
  }
}
