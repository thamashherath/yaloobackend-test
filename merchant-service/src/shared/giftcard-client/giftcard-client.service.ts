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
      console.error(
        'Failed to connect to Giftcard Microservice:',
        error.message,
      );
    }
  }

  async getGiftcardsGroupedByMerchant(): Promise<
    { merchant_id: string; giftcards: any[] }[]
  > {
    try {
      return await firstValueFrom(
        this.client.send('getGiftcardsGroupedByMerchant', {}).pipe(
          retry(3),
          catchError((err) => {
            console.error('Error grouping giftcards:', err.message);
            return throwError(() => err);
          }),
        ),
      );
    } catch (error) {
      console.error('Failed to group giftcards:', error.message);
      return [];
    }
  }

  async findCategoriesByNames(names: string[]): Promise<any[]> {
    try {
      return await firstValueFrom(
        this.client.send('findCategoriesByNames', names).pipe(
          retry(3),
          catchError((err) => {
            console.error('Error fetching categories by names:', err.message);
            return throwError(() => err);
          }),
        ),
      );
    } catch (error) {
      console.error('Failed to fetch categories:', error.message);
      return [];
    }
  }
}
