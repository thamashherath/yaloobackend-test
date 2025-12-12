import { Double } from 'typeorm';

export class CreateTransactionDto {
  sender_mobile: string;
  merchant_id: number;
  amount: number;
  status: string;
  transactionId: string;
  giftcard_ids: number[];
}
