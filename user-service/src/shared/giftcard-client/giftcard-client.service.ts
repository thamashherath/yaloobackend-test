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

  async findGiftcards(sender_mobile: string): Promise<any[]> {
    try {
      return await firstValueFrom(
        this.client.send({ cmd: 'find_giftcards_by_sender' }, sender_mobile).pipe(
          retry(3),
          catchError(err => {
            console.error('Error fetching giftcards:', err.message);
            return throwError(() => err);
          })
        )
      );
    } catch (error) {
      console.error('Failed to fetch giftcards:', error.message);
      return [];
    }
  }
}
