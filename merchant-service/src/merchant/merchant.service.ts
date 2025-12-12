import {
  BadRequestException,
  Injectable,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Merchant } from './merchant.entity';
import { CreateMerchantDto } from './dto/create-merchant.dto';
import { CategoryService } from '../category/category.service';
import { MerchantCategoryService } from '../merchant-category/merchant-category.service';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';
import { GiftcardClientService } from '../shared/giftcard-client/giftcard-client.service';
import { Category } from 'src/category/category.entity';

@Injectable()
export class MerchantService {
  private readonly logger = new Logger(MerchantService.name);
  private readonly baseUrl: string;

  constructor(
    @InjectRepository(Merchant)
    private readonly merchantRepo: Repository<Merchant>,
    private readonly categoryService: CategoryService,
    private readonly merchantCategoryService: MerchantCategoryService,
    private readonly notificationClientService: NotificationClientService,
    private readonly giftcardClientService: GiftcardClientService,
    private configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('BASE_URL') || 'http://localhost:3002';
    this.logger.log('MerchantService initialized successfully');
  }

  async create(
    dto: CreateMerchantDto,
    imageFilename?: string,
    logoFilename?: string,
  ): Promise<Merchant> {
    const {
      categories,
      name,
      tagline,
      description,
      brc_number,
      valid_period_type,
      valid_period_value,
      ...merchantData
    } = dto;

    let parsedCategories: string[] = [];
    try {
      parsedCategories =
        typeof categories === 'string' ? JSON.parse(categories) : categories;
    } catch (err) {
      throw new BadRequestException(
        'Invalid categories format. Must be a JSON array.',
      );
    }

    const existing = await this.merchantRepo.findOne({ where: { brc_number } });
    if (existing) {
      throw new BadRequestException(
        `Merchant with BRC "${brc_number}" already exists.`,
      );
    }

    let validPeriodDays = valid_period_value;
    switch (valid_period_type) {
      case 'months':
        validPeriodDays = valid_period_value * 30;
        break;
      case 'years':
        validPeriodDays = valid_period_value * 365;
        break;
      case 'days':
        validPeriodDays = valid_period_value;
        break;
      default:
        throw new BadRequestException(
          'Invalid valid_period_type. Use "days", "months", or "years".',
        );
    }

    const merchant = this.merchantRepo.create({
      name,
      tagline,
      description,
      brc_number,
      image: imageFilename,
      logo: logoFilename,
      valid_period: validPeriodDays,
      ...merchantData,
    });
    await this.merchantRepo.save(merchant);

    const categoryEntities =
      await this.categoryService.findByNames(parsedCategories);
    await this.merchantCategoryService.createMappings(
      merchant.id,
      categoryEntities,
    );

    return this.findOne(merchant.id) as Promise<Merchant>;
  }

  async findOne(id: number): Promise<Merchant | null> {
    const merchant = await this.merchantRepo.findOne({
      where: { id },
      relations: ['merchantCategories', 'merchantCategories.category'],
    });

    if (!merchant) return null;

    const imageUrl = merchant.image
      ? `${this.baseUrl}/uploads/merchants/${merchant.image}`
      : '';
    const logoUrl = merchant.logo
      ? `${this.baseUrl}/uploads/merchants/${merchant.logo}`
      : '';

    return {
      ...merchant,
      image: imageUrl,
      logo: logoUrl,
    };
  }

  async findAll({
    page = 1,
    limit = 20,
    includeGiftcards = false,
  }: {
    page?: number;
    limit?: number;
    includeGiftcards?: boolean;
  } = {}): Promise<{ data: Merchant[]; total: number }> {
    const skip = (page - 1) * limit;

    console.time('fetchMerchants');
    const [merchants, total] = await this.merchantRepo.findAndCount({
      relations: ['merchantCategories', 'merchantCategories.category'],
      take: limit,
      skip,
    });
    console.timeEnd('fetchMerchants');

    let giftcardsMap = new Map<number, any[]>();
    if (includeGiftcards) {
      try {
        console.time('fetchGiftcards');
        const giftcardsGrouped =
          await this.giftcardClientService.getGiftcardsGroupedByMerchant();
        console.timeEnd('fetchGiftcards');

        giftcardsMap = new Map<number, any[]>(
          giftcardsGrouped.map((entry) => [
            Number(entry.merchant_id),
            entry.giftcards,
          ]),
        );
      } catch (error) {
        console.error('Failed to fetch giftcardsGrouped:', error);
      }
    }

    const result = merchants.map((merchant) => ({
      ...merchant,
      image: merchant.image
        ? `${this.baseUrl}/uploads/merchants/${merchant.image}`
        : '',
      logo: merchant.logo
        ? `${this.baseUrl}/uploads/merchants/${merchant.logo}`
        : '',
      giftcards: includeGiftcards
        ? giftcardsMap.get(merchant.id) || []
        : undefined,
    }));

    return { data: result, total };
  }

  async getMerchantsGroupedByCategory(limitPerCategory = 5) {
    let categories: Category[] = [];
    try {
      categories = await this.categoryService.findAllWithMerchants();
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      categories = [];
    }

    return categories.map((category) => {
      const merchants = category.merchantCategories
        .slice(0, limitPerCategory)
        .map((mc) => {
          const merchant = mc.merchant;
          return {
            id: merchant.id,
            name: merchant.name,
            image: merchant.image
              ? `${this.baseUrl}/uploads/merchants/${merchant.image}`
              : '',
          };
        });

      return {
        category: category.name,
        merchants,
      };
    });
  }

  async update(
    id: number,
    dto: Partial<CreateMerchantDto>,
    imageFilename?: string,
    logoFilename?: string,
  ): Promise<Merchant> {
    const merchant = await this.merchantRepo.findOne({
      where: { id },
      relations: ['merchantCategories', 'merchantCategories.category'],
    });

    if (!merchant) {
      throw new NotFoundException(`Merchant with ID ${id} not found.`);
    }

    const { categories, valid_period_type, valid_period_value, ...rest } = dto;

    Object.assign(merchant, { ...rest, id: merchant.id });

    if (imageFilename) merchant.image = imageFilename;
    if (logoFilename) merchant.logo = logoFilename;

    if (valid_period_type && valid_period_value !== undefined) {
      switch (valid_period_type) {
        case 'months':
          merchant.valid_period = valid_period_value * 30;
          break;
        case 'years':
          merchant.valid_period = valid_period_value * 365;
          break;
        case 'days':
          merchant.valid_period = valid_period_value;
          break;
        default:
          throw new BadRequestException(
            'Invalid valid_period_type. Use "days", "months", or "years".',
          );
      }
    }

    delete (merchant as any).merchantCategories;
    await this.merchantRepo.save(merchant);

    if (categories) {
      let parsedCategories: string[];
      try {
        parsedCategories =
          typeof categories === 'string' ? JSON.parse(categories) : categories;
      } catch (err) {
        throw new BadRequestException(
          'Invalid categories format. Must be a JSON array.',
        );
      }

      const categoryEntities =
        await this.categoryService.findByNames(parsedCategories);

      await this.merchantCategoryService.updateMappings(
        merchant.id,
        categoryEntities,
      );
    }

    return this.findOne(merchant.id) as Promise<Merchant>;
  }

  async delete(id: number): Promise<void> {
    const merchant = await this.merchantRepo.findOne({ where: { id } });

    if (!merchant) {
      throw new NotFoundException(`Merchant with ID ${id} not found.`);
    }

    merchant.status = 'INACTIVE';
    await this.merchantRepo.save(merchant);
  }
}
