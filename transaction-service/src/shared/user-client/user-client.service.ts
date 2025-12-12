import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class UserClientService {
  constructor(
    @Inject('USER_SERVICE') private readonly userClient: ClientProxy,
  ) {}

  getUserByMobileNumber(mobile_number: string) {
    return this.userClient.send('get_user', {
      mobile_number,
    }).toPromise();
  }
}
