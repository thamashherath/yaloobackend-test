import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable()
export class GiftcardClientService implements OnModuleInit {
  constructor(
    @Inject('GIFTCARD_SERVICE') private readonly client: ClientProxy,
  ) {}

  async onModuleInit() {
    try {
      await this.client.connect();
      console.log('Connected to Giftcard Microservice');
    } catch (error) {
      console.error('Failed to connect to Giftcard Microservice:', error.message);
    }
  }

  async updateTransactionId(giftcard_ids: number[], transaction_id: number) {
    const payload = { giftcard_ids, transaction_id };

    try {
      return await firstValueFrom(
        this.client.send('update_giftcards_transaction_id', payload).pipe(
          retry(3),
          catchError(err => {
            console.error('Error updating transaction ID:', err.message);
            return throwError(() => err);
          })
        )
      );
    } catch (error) {
      console.error('Failed to update transaction ID:', error.message);
      return null;
    }
  }
}
