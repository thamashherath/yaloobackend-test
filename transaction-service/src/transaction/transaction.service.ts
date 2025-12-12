import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transaction } from './transaction.entity';
import { Repository } from 'typeorm';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { LogClientService } from '../shared/log-client/log-client.service';
import { GiftcardClientService } from '../shared/giftcard-client/giftcard-client.service';
import { UserClientService } from '../shared/user-client/user-client.service';
import { MerchantClientService } from '../shared/merchant-client/merchant-client.service';

@Injectable()
export class TransactionService {
  private readonly logger = new Logger(TransactionService.name);
  
  constructor(
    @InjectRepository(Transaction)
    private transactionRepo: Repository<Transaction>,
    private readonly logClientService: LogClientService,
    private readonly giftcardClientService: GiftcardClientService,
    private readonly userClientService: UserClientService,
    private readonly merchantClientService: MerchantClientService,
  ) {
    this.logger.log('TransactionService initialized successfully');
  }

  async createTransaction(dto: CreateTransactionDto) {
    this.logger.log(`Starting transaction creation for sender: ${dto.sender_mobile}, amount: ${dto.amount}`);
    
    try {
      this.logger.debug(`Creating transaction entity with transaction ID: ${dto.transactionId}`);
      const transaction = this.transactionRepo.create({
        sender_mobile: dto.sender_mobile,
        merchant_id: dto.merchant_id,
        amount: dto.amount,
        status: dto.status,
        transactionId: dto.transactionId,
      });
      const saved = await this.transactionRepo.save(transaction);
      this.logger.log(`Transaction created successfully with ID: ${saved.id}`);

      try {
        this.logger.debug(`Updating giftcard transaction IDs: ${dto.giftcard_ids?.join(', ')}`);
        await this.giftcardClientService.updateTransactionId(
          dto.giftcard_ids,
          saved.id,
        );
        this.logger.debug('Giftcard transaction IDs updated successfully');
      } catch (error) {
        this.logger.warn(`Failed to update giftcard transaction ID: ${error?.message || error}`);
      }

      let receiver: any = null;
      try {
        this.logger.debug(`Fetching receiver details for: ${dto.sender_mobile}`);
        receiver = await this.userClientService.getUserByMobileNumber(
          dto.sender_mobile,
        );
        this.logger.debug(`Receiver details fetched: ${receiver?.id || 'Not found'}`);
      } catch (error) {
        this.logger.warn(`Failed to fetch receiver: ${error?.message || error}`);
      }

      try {
        if (receiver) {
          this.logger.debug(`Logging transaction creation for user: ${receiver.id}`);
          await this.logClientService.log('create_transaction', receiver.id, {
            transaction_id: saved.id,
            amount: dto.amount,
            giftcard_ids: dto.giftcard_ids,
          });
          this.logger.debug('Transaction creation logged successfully');
        }
      } catch (error) {
        this.logger.warn(`Failed to log transaction: ${error?.message || error}`);
      }

      this.logger.log(`Transaction creation completed successfully: ${saved.id}`);
      return saved;
    } catch (error) {
      this.logger.error(`Failed to create transaction: ${error?.message || error}`);
      return null;
    }
  }

  async findAll(): Promise<any[]> {
    try {
      const transactions = await this.transactionRepo.find();

      const enrichedTransactions = await Promise.all(
        transactions.map(async (tx) => {
          let user = null;
          let merchant = null;

          try {
            user = await this.userClientService.getUserByMobileNumber(
              tx.sender_mobile,
            );
          } catch (err) {
            console.warn(
              `Failed to fetch user for mobile: ${tx.sender_mobile}`,
              err?.message || err,
            );
          }

          try {
            merchant = await this.merchantClientService.getMerchantById(
              tx.merchant_id,
            );
          } catch (err) {
            console.warn(
              `Failed to fetch merchant for id: ${tx.merchant_id}`,
              err?.message || err,
            );
          }

          return {
            ...tx,
            user,
            merchant,
          };
        }),
      );

      return enrichedTransactions;
    } catch (error) {
      console.error('Failed to fetch transactions:', error?.message || error);
      return [];
    }
  }
}
