import { Controller, Post, Body, Param, Patch, Get, Logger } from '@nestjs/common';
import { GiftcardService } from './giftcard.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { Giftcard } from './giftcard.entity';

@Controller('giftcards')
export class GiftcardController {
  private readonly logger = new Logger(GiftcardController.name);
  
  constructor(private readonly giftcardService: GiftcardService) {
    this.logger.log('GiftcardController initialized');
  }

  @Post('create')
  async create(
    @Body() body: { sender_mobile: string; field: string; value: string },
  ) {
    const { sender_mobile, field, value } = body;
    this.logger.log(`POST /giftcards/create called for sender: ${sender_mobile}, field: ${field}`);
    try {
      const result = await this.giftcardService.createWithSender(sender_mobile, field, value);
      this.logger.log(`Giftcard creation successful for sender: ${sender_mobile}`);
      return result;
    } catch (error) {
      this.logger.error(`Giftcard creation failed for sender: ${sender_mobile}, error: ${error.message}`);
      throw error;
    }
  }

  @Get('get-all')
  async findAll(): Promise<Giftcard[]> {
    this.logger.log('GET /giftcards/get-all called');
    try {
      const result = await this.giftcardService.findAll();
      this.logger.log(`Retrieved ${result.length} giftcards`);
      return result;
    } catch (error) {
      this.logger.error(`Failed to get all giftcards: ${error.message}`);
      throw error;
    }
  }

  @Patch(':id/update')
  async updateAnyField(
    @Param('id') id: number,
    @Body('field') field: string,
    @Body('value') value: any,
  ) {
    this.logger.log(`PATCH /giftcards/${id}/update called, field: ${field}`);
    try {
      const result = await this.giftcardService.updateField(id, field, value);
      this.logger.log(`Giftcard field update successful for ID: ${id}`);
      return result;
    } catch (error) {
      this.logger.error(`Giftcard field update failed for ID: ${id}, error: ${error.message}`);
      throw error;
    }
  }

  @Patch(':id/buy')
  async buyGiftcard(
    @Param('id') id: number,
  ) {
    this.logger.log(`PATCH /giftcards/${id}/buy called`);
    try {
      const result = await this.giftcardService.buyGiftcard(id);
      this.logger.log(`Giftcard purchase successful for ID: ${id}`);
      return result;
    } catch (error) {
      this.logger.error(`Giftcard purchase failed for ID: ${id}, error: ${error.message}`);
      throw error;
    }
  }


  @Patch(':id/add-to-cart')
  async addToCart(
    @Param('id') id: number,
    @Body()
    body: {
      amount: number;
      category_design_id: number;
      message?: string;
    },
  ) {
    this.logger.log(`PATCH /giftcards/${id}/add-to-cart called, amount: ${body.amount}`);
    try {
      const result = await this.giftcardService.addToCart(id, body.amount, body.category_design_id, body.message);
      this.logger.log(`Add to cart successful for giftcard ID: ${id}`);
      return result;
    } catch (error) {
      this.logger.error(`Add to cart failed for giftcard ID: ${id}, error: ${error.message}`);
      throw error;
    }
  }

  @Get('get-cart/:sender_mobile')
  async getCartGiftcards(@Param('sender_mobile') sender_mobile: string) {
    try {
      const result =
        await this.giftcardService.findCartGiftcards(sender_mobile);
      return {
        success: true,
        data: result,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to fetch cart giftcards',
        error: error.message || error.toString(),
        stack: error.stack,
      };
    }
  }

  @Get('get/:sender_mobile')
  async getGiftcards(@Param('sender_mobile') sender_mobile: string) {
    console.log('Fetching giftcards for:', sender_mobile);
    return this.giftcardService.findGiftcards(sender_mobile);
  }

  @Get('get-received/:receiver_mobile')
  async getReceivedGiftcards(
    @Param('receiver_mobile') receiver_mobile: string,
  ) {
    return this.giftcardService.findReceivedGiftcards(receiver_mobile);
  }

  @Get('get-one/:id')
  async getGiftcardById(@Param('id') id: string) {
    return await this.giftcardService.findGiftcard(id);
  }

  @MessagePattern('update_giftcards_transaction_id')
  async handleUpdateTransactionId(payload: {
    giftcard_ids: number[];
    transaction_id: number;
  }) {
    const { giftcard_ids, transaction_id } = payload;
    return this.giftcardService.updateGiftcardsTransactionId(
      giftcard_ids,
      transaction_id,
    );
  }

  @MessagePattern('getGiftcardsGroupedByMerchant')
  async getGiftcardsGroupedByMerchant() {
    return this.giftcardService.getGiftcardsGroupedByMerchant();
  }

  @MessagePattern({ cmd: 'find_giftcards_by_sender' })
  async findGiftcardsBySender(sender_mobile: string): Promise<any[]> {
    return this.giftcardService.findGiftcards(sender_mobile);
  }
}
