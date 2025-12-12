import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Giftcard } from './giftcard.entity';
import { Not, Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { UserClientService } from '../shared/user-client/user-client.service';
import { MerchantClientService } from '../shared/merchant-client/merchant-client.service';
import { ConfigService } from '@nestjs/config';
import { LogClientService } from '../shared/log-client/log-client.service';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';
import { LessThanOrEqual, MoreThan } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class GiftcardService {
  private readonly logger = new Logger(GiftcardService.name);
  private readonly baseUrl: string;
  
  constructor(
    @InjectRepository(Giftcard)
    private giftcardRepo: Repository<Giftcard>,
    private readonly userClientService: UserClientService,
    private readonly merchantClientService: MerchantClientService,
    private readonly logClientService: LogClientService,
    private readonly notificationClientService: NotificationClientService,
    private configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('BASE_URL') || 'http://localhost:3010';
  }

  async notifyExpiringGiftcards(): Promise<void> {
    this.logger.log('Starting giftcard expiration notification process');
    
    const today = new Date();
    const thresholdDate = new Date();
    thresholdDate.setDate(today.getDate() + 3); // Notify if expires in 3 days or less

    this.logger.debug(`Checking for giftcards expiring before: ${thresholdDate.toISOString()}`);

    // Find giftcards that are SENT or PURCHASED, not redeemed, and expiring soon
    const expiringGiftcards = await this.giftcardRepo.find({
      where: {
        status: Not('PENDING'),
        is_redeemed: 0,
        expire_date: LessThanOrEqual(thresholdDate),
      },
    });

    this.logger.log(`Found ${expiringGiftcards.length} giftcards expiring soon`);

    for (const giftcard of expiringGiftcards) {
      this.logger.debug(`Processing expiring giftcard: ${giftcard.id}`);
      try {
        const receiver = await this.userClientService.getUserByMobileNumber(
          giftcard.receiver_mobile,
        );
        const merchant = await this.merchantClientService.getMerchantById(
          giftcard.merchant_id,
        );

        if (receiver && merchant) {
          const message = `Your ${merchant.name} gift card worth ${giftcard.amount} LKR will expire soon. Don't miss it!`;
          await this.notificationClientService.notification(
            giftcard.receiver_mobile,
            'Gift Card Expiring Soon',
            message,
          );
        }
      } catch (e) {
        console.error(
          `Failed to notify for giftcard ID ${giftcard.id}:`,
          e.message || e,
        );
      }
    }
  }

  async createWithSender(
    sender_mobile: string,
    field: string,
    value: string,
  ): Promise<Giftcard> {
    console.log('sender_mobile', sender_mobile);
    console.log('field', field);
    console.log('value', value);
    const giftcard = this.giftcardRepo.create({
      sender_mobile,
      status: 'PENDING',
      [field]: value,
    });

    const savedGiftcard = await this.giftcardRepo.save(giftcard);
    let sender: { id: number } | null = null;
    try {
      sender = await this.userClientService.getUserByMobileNumber(
        giftcard.sender_mobile,
      );
    } catch (e) {
      console.error('Failed to fetch sender:', e.message || e);
    }

    try {
      if (sender) {
        await this.logClientService.log('create_giftcard', sender.id, {
          sender_mobile,
          giftcard_id: savedGiftcard.id,
        });
      }
    } catch (e) {
      console.error('Log service failed:', e.message || e);
    }

    return savedGiftcard;
  }

  async updateField(
    id: number,
    field: string,
    value: any,
  ): Promise<{ data: Giftcard; warnings?: string[] }> {
    const warnings: string[] = [];

    const allowedFields = [
      'receiver_mobile',
      'merchant_id',
      'amount',
      'category_design_id',
      'message',
      'status',
    ];

    if (!allowedFields.includes(field)) {
      console.error('Invalid field');
    }

    const giftcard = await this.giftcardRepo.findOneBy({ id });
    if (!giftcard) {
      throw new Error('Giftcard not found');
    }

    const updatePayload: any = { [field]: value };

    if (field === 'status' && value === 'SENT') {
      let merchant: any = null;
      try {
        merchant = await this.merchantClientService.getMerchantById(
          giftcard.merchant_id,
        );
      } catch (e) {
        console.error('Failed to fetch merchant:', e.message || e);
      }

      if (merchant) {
        const today = new Date();
        const expireDate = new Date();
        expireDate.setDate(expireDate.getDate() + merchant.valid_period);

        updatePayload.expire_date = expireDate;
        updatePayload.sent_date = today;

        try {
          const sender = await this.userClientService.getUserByMobileNumber(
            giftcard.sender_mobile,
          );
          await this.notificationClientService.notification(
            giftcard.receiver_mobile,
            'You’ve received a gift card!',
            `${sender.first_name}, sent you a ${giftcard.amount}LKR ${merchant.name} gift card. Check it out now!`,
          );
        } catch (e) {
          console.error('Notification service failed:', e.message || e);
        }
      } else {
        warnings.push('Merchant is not available now.');
      }
    }

    await this.giftcardRepo.update(id, updatePayload);

    const updatedGiftcard = await this.giftcardRepo.findOneBy({ id });
    if (!updatedGiftcard) {
      throw new Error('Giftcard not found after update');
    }

    try {
      const sender = await this.userClientService.getUserByMobileNumber(
        updatedGiftcard.sender_mobile,
      );
      await this.logClientService.log('update_giftcard_field', sender.id, {
        giftcard_id: id,
        field,
        value,
      });
    } catch (e) {
      console.error('Log service failed:', e.message || e);
    }

    return { data: updatedGiftcard, warnings };
  }

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handleExpiringGiftcardsNotification() {
    await this.notifyExpiringGiftcards();
  }

  async addToCart(
    id: number,
    amount: number,
    category_design_id: number,
    message?: string,
  ): Promise<Giftcard> {
    const giftcard = await this.giftcardRepo.findOneBy({ id });

    if (!giftcard) {
      throw new Error('Giftcard not found');
    }

    giftcard.amount = amount;
    giftcard.category_design_id = category_design_id;
    giftcard.message = message || '';
    giftcard.status = 'CART';

    const updatedGiftcard = await this.giftcardRepo.save(giftcard);

    try {
      const sender = await this.userClientService.getUserByMobileNumber(
        updatedGiftcard.sender_mobile,
      );
      await this.logClientService.log('add_to_cart', sender.id, {
        giftcard_id: id,
        amount,
        category_design_id,
        message,
      });
    } catch (e) {
      console.error('Log service failed:', e.message || e);
    }

    return updatedGiftcard;
  }

  async findCartGiftcards(sender_mobile: string): Promise<any[]> {
    try {
      const giftcards = await this.giftcardRepo.find({
        where: {
          sender_mobile,
          status: 'CART',
        },
      });

      const enrichedGiftcards = await Promise.all(
        giftcards.map(async (giftcard) => {
          let receiver = null;
          let sender = null;
          let merchant = null;

          try {
            if (receiver) {
              receiver = await this.userClientService.getUserByMobileNumber(
                giftcard.receiver_mobile,
              );
            } else {
              receiver = null;
            }

            sender = await this.userClientService.getUserByMobileNumber(
              giftcard.sender_mobile,
            );
          } catch (e) {
            receiver = null;
            // sender = null;
            giftcard['receiver_error'] =
              `Receiver fetch failed: ${e.message || e.toString()}`;
          }

          try {
            merchant = await this.merchantClientService.getMerchantById(
              giftcard.merchant_id,
            );
          } catch (e) {
            merchant = null;
            giftcard['merchant_error'] =
              `Merchant fetch failed: ${e.message || e.toString()}`;
          }

          return {
            ...giftcard,
            receiver,
            sender,
            merchant,
          };
        }),
      );

      return enrichedGiftcards;
    } catch (error) {
      throw new Error(
        `Error in findCartGiftcards(): ${error.message || error.toString()}`,
      );
    }
  }

  async generateUniqueQrCode(): Promise<string> {
    let qrCode: string;
    let isUnique = false;

    while (!isUnique) {
      qrCode = uuidv4();

      const existing = await this.giftcardRepo.findOneBy({
        qr_code: qrCode,
        is_redeemed: 0,
      });

      if (!existing) {
        isUnique = true;
      }
    }

    return qrCode!;
  }

  async updateGiftcardsTransactionId(
    giftcard_ids: number[],
    transaction_id: number,
  ): Promise<Giftcard[]> {
    const updatedGiftcards: Giftcard[] = [];
    const today = new Date();

    for (const id of giftcard_ids) {
      const qrCode = await this.generateUniqueQrCode();

      const expireDate = new Date();

      const giftcard = await this.giftcardRepo.findOneBy({ id });
      if (!giftcard) {
        throw new Error('Giftcard not found');
      }
      let merchant: any = null;
      try {
        merchant = await this.merchantClientService.getMerchantById(
          giftcard.merchant_id,
        );
      } catch (e) {
        console.error('Failed to fetch merchant:', e.message || e);
      }
      expireDate.setDate(expireDate.getDate() + merchant.valid_period);

      await this.giftcardRepo.update(id, {
        transaction_id: transaction_id,
        status: 'PURCHASED',
        qr_code: qrCode,
        expire_date: expireDate,
        purchased_date: today,
      });

      const updated = await this.giftcardRepo.findOneBy({ id });
      if (updated) {
        updatedGiftcards.push(updated);
      }
    }

    const sender = await this.userClientService.getUserByMobileNumber(
      updatedGiftcards[0].sender_mobile,
    );

    try {
      await this.logClientService.log('purchase_giftcards', sender.id, {
        giftcard_ids,
        transaction_id,
      });
    } catch (err) {
      console.error('Log service failed:', err.message || err);
    }

    try {
      await this.notificationClientService.notification(
        sender.mobile_number,
        'Purchase Successful!',
        'Your gift card is ready to use. Check your receiver tab for details.',
      );
    } catch (err) {
      console.error('Notification service failed:', err.message || err);
    }

    return updatedGiftcards;
  }

  async findAll(): Promise<Giftcard[]> {
    const giftcards = await this.giftcardRepo.find({
      relations: ['category_design', 'category_design.category'],
    });

    const enrichedGiftcards = await Promise.all(
      giftcards.map(async (giftcard) => {
        let sender = null,
          receiver = null,
          merchant = null;

        try {
          sender = await this.userClientService.getUserByMobileNumber(
            giftcard.sender_mobile,
          );
        } catch (e) {
          console.error('Sender fetch failed:', e.message || e);
        }

        try {
          receiver = await this.userClientService.getUserByMobileNumber(
            giftcard.receiver_mobile,
          );
        } catch (e) {
          console.error('Receiver fetch failed:', e.message || e);
        }

        try {
          merchant = await this.merchantClientService.getMerchantById(
            giftcard.merchant_id,
          );
        } catch (e) {
          console.error('Merchant fetch failed:', e.message || e);
        }

        const categoryDesign = giftcard.category_design;
        const category = categoryDesign?.category;

        return {
          ...giftcard,
          sender,
          receiver,
          merchant,
          category_design: {
            ...categoryDesign,
            design: categoryDesign?.design
              ? `${this.baseUrl}/uploads/designs/${categoryDesign.design}`
              : '',
            category: {
              ...category,
              icon: category?.icon
                ? `${this.baseUrl}/uploads/icons/${category.icon}`
                : '',
            },
          },
        };
      }),
    );

    return enrichedGiftcards;
  }

  async findGiftcards(sender_mobile: string): Promise<any[]> {
    const giftcards = await this.giftcardRepo.find({
      where: {
        sender_mobile,
        status: Not('PENDING'),
      },
      relations: ['category_design', 'category_design.category'],
    });

    const enrichedGiftcards = await Promise.all(
      giftcards.map(async (giftcard) => {
        let sender = null;
        let receiver = null;
        let merchant = null;

        try {
          sender = await this.userClientService.getUserByMobileNumber(
            giftcard.sender_mobile,
          );
        } catch (e) {
          console.error('Failed to fetch sender:', e.message || e);
        }

        try {
          receiver = await this.userClientService.getUserByMobileNumber(
            giftcard.receiver_mobile,
          );
        } catch (e) {
          console.error('Failed to fetch receiver:', e.message || e);
        }

        try {
          merchant = await this.merchantClientService.getMerchantById(
            giftcard.merchant_id,
          );
        } catch (e) {
          console.error('Failed to fetch merchant:', e.message || e);
        }

        const categoryDesign = giftcard.category_design;
        const category = categoryDesign?.category;

        return {
          ...giftcard,
          sender,
          receiver,
          merchant,
          category_design: {
            ...categoryDesign,
            design: categoryDesign?.design
              ? `${this.baseUrl}/uploads/designs/${categoryDesign.design}`
              : '',
            category: {
              ...category,
              icon: category?.icon
                ? `${this.baseUrl}/uploads/icons/${category.icon}`
                : '',
            },
          },
        };
      }),
    );

    return enrichedGiftcards;
  }

  async findReceivedGiftcards(receiver_mobile: string): Promise<any[]> {
    try {
      const giftcards = await this.giftcardRepo.find({
        where: {
          receiver_mobile,
          status: 'SENT',
        },
        relations: ['category_design', 'category_design.category'],
      });

      const enrichedGiftcards = await Promise.all(
        giftcards.map(async (giftcard) => {
          let sender = null;
          let merchant = null;

          try {
            sender = await this.userClientService.getUserByMobileNumber(
              giftcard.sender_mobile,
            );
          } catch (e) {
            console.error('Failed to fetch sender:', e.message || e);
          }

          try {
            merchant = await this.merchantClientService.getMerchantById(
              giftcard.merchant_id,
            );
          } catch (e) {
            console.error('Failed to fetch merchant:', e.message || e);
          }

          const categoryDesign = giftcard.category_design;
          const category = categoryDesign?.category;

          return {
            ...giftcard,
            sender,
            merchant,
            category_design: {
              ...categoryDesign,
              design: categoryDesign?.design
                ? `${this.baseUrl}/uploads/designs/${categoryDesign.design}`
                : '',
              category: {
                ...category,
                icon: category?.icon
                  ? `${this.baseUrl}/uploads/icons/${category.icon}`
                  : '',
              },
            },
          };
        }),
      );

      return enrichedGiftcards;
    } catch (error) {
      console.error('Error in findReceivedGiftcards:', error);
      throw new InternalServerErrorException('Failed to retrieve giftcards');
    }
  }

  async findGiftcard(id: string): Promise<any> {
    const giftcard = await this.giftcardRepo.findOne({
      where: {
        id: Number(id),
        status: Not('PENDING'),
      },
      relations: ['category_design', 'category_design.category'],
    });

    if (!giftcard) {
      throw new NotFoundException(`Giftcard with ID ${id} not found.`);
    }

    let sender = null;
    let receiver = null;
    let merchant = null;

    try {
      sender = await this.userClientService.getUserByMobileNumber(
        giftcard.sender_mobile,
      );
    } catch (e) {
      console.error('Failed to fetch sender:', e.message || e);
    }

    try {
      receiver = await this.userClientService.getUserByMobileNumber(
        giftcard.receiver_mobile,
      );
    } catch (e) {
      console.error('Failed to fetch receiver:', e.message || e);
    }

    try {
      merchant = await this.merchantClientService.getMerchantById(
        giftcard.merchant_id,
      );
    } catch (e) {
      console.error('Failed to fetch merchant:', e.message || e);
    }

    const categoryDesign = giftcard.category_design;
    const category = categoryDesign?.category;

    return {
      ...giftcard,
      sender,
      receiver,
      merchant,
      category_design: {
        ...categoryDesign,
        design: categoryDesign?.design
          ? `${this.baseUrl}/uploads/designs/${categoryDesign.design}`
          : '',
        category: {
          ...category,
          icon: category?.icon
            ? `${this.baseUrl}/uploads/icons/${category.icon}`
            : '',
        },
      },
    };
  }

  async getGiftcardsGroupedByMerchant(): Promise<
    { merchant_id: number; giftcards: Giftcard[] }[]
  > {
    const giftcards = await this.giftcardRepo.find({
      where: { status: Not('PENDING') },
    });

    const grouped = new Map<number, Giftcard[]>();

    for (const card of giftcards) {
      const key = card.merchant_id;
      if (!grouped.has(key)) {
        grouped.set(key, []);
      }
      grouped.get(key)!.push(card);
    }

    return Array.from(grouped.entries()).map(([merchant_id, giftcards]) => ({
      merchant_id,
      giftcards,
    }));
  }

    async buyGiftcard(id: number): Promise<any> {
      console.log(`Starting buyGiftcard process for giftcard ID: ${id}`);
      
      const giftcard = await this.giftcardRepo.findOneBy({ id });
      if (!giftcard) {
        console.error(`Giftcard not found with ID: ${id}`);
        throw new NotFoundException('Giftcard not found');
      }

      console.log(`Found giftcard: ${JSON.stringify(giftcard)}`);

      const qrCode = await this.generateUniqueQrCode();
      console.log(`Generated unique QR code: ${qrCode}`);
      
      const today = new Date();
      const expireDate = new Date();
      expireDate.setMonth(expireDate.getMonth() + 1); // One month from now

      console.log(`Setting expire date to: ${expireDate.toISOString()}`);

      await this.giftcardRepo.update(id, {
        qr_code: qrCode,
        status: 'PURCHASED',
        expire_date: expireDate,
        purchased_date: today,
      });

      console.log(`Successfully updated giftcard ${id} to PURCHASED status`);

      const updatedGiftcard = await this.giftcardRepo.findOneBy({ id });
      
      console.log(`buyGiftcard process completed for giftcard ID: ${id}`);
      return updatedGiftcard;
    }
    }

