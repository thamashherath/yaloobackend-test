import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { OffersEntity } from './offers.entity';
import { MerchantService } from '../merchant/merchant.service';
import { CreateOffersDto } from './dto/create-offers.dto/create-offers.dto';
import { Merchant } from '../merchant/merchant.entity';

@Injectable()
export class OffersService {
  private readonly baseUrl: string;

  constructor(
    @InjectRepository(Merchant)
    private readonly merchantRepo: Repository<Merchant>,
    @InjectRepository(OffersEntity)
    private readonly offerRepo: Repository<OffersEntity>,
    private configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('BASE_URL') || 'http://localhost:3002';
  }

  async create(
    dto: CreateOffersDto,
    // p0: Express.Multer.File | undefined,
    imageFilename?: string,
  ): Promise<OffersEntity> {
    const { title, expire_date, status, merchant_id, ...offerData } = dto;

    // const offer = this.offerRepo.create({
    //   ...offerData,
    //   image: imageFilename,
    // });

    const offer = this.offerRepo.create({
      ...offerData,
      title,
      status,
      expire_date,
      image: imageFilename,
    });

    if (merchant_id) {
      const merchant = await this.merchantRepo.findOne({
        where: { id: +merchant_id },
      });
      if (!merchant) {
        throw new NotFoundException(
          `Merchant with ID ${merchant_id} not found.`,
        );
      }
      offer.merchant = merchant;
    }
    // const offer = this.offerRepo.create(offer);
    return this.offerRepo.save(offer);
  }

  async findByNames(titles: string[]): Promise<OffersEntity[]> {
    if (!titles || titles.length === 0) {
      return [];
    }
    return this.offerRepo
      .createQueryBuilder('offers')
      .where('offers.title IN (:...titles)', { titles })
      .getMany();
  }
  async findAll({
    page = 1,
    limit = 20,
  }: {
    page?: number;
    limit?: number;
  } = {}): Promise<{ data: OffersEntity[]; total: number }> {
    const skip = (page - 1) * limit;

    const [offers, total] = await this.offerRepo.findAndCount({
      relations: ['merchant'],
      take: limit,
      skip,
    });

    const result = offers.map((offer) => {
      return {
        ...offer,
        image: offer.image
          ? `${this.baseUrl}/uploads/offerimages/${offer.image}`
          : '',
      };
    });
    // print(result);

    return { data: result, total };
  }

  async findAllWithMerchants() {
    return this.offerRepo.find({
      relations: ['merchant'],
    });
  }

  async deleteOffer(id: number): Promise<OffersEntity> {
    const category = await this.offerRepo.findOne({ where: { id } });
    if (!category) {
      throw new Error('Offer not found');
    }

    category.status = 'INACTIVE';
    return await this.offerRepo.save(category);
  }

  async findOne(id: number): Promise<OffersEntity | null> {
    const offer = await this.offerRepo.findOne({
      where: { id },
      relations: ['merchant'],
    });

    if (!offer) return null;

    const imageUrl = offer.image
      ? `${this.baseUrl}/uploads/offerimages/${offer.image}`
      : '';

    return {
      ...offer,
      image: imageUrl,
    };
  }

  async update(
    id: number,
    dto: Partial<CreateOffersDto>,
    imageFilename?: string,
  ): Promise<OffersEntity> {
    const offer = await this.offerRepo.findOne({
      where: { id },
      relations: ['merchant'],
    });

    if (!offer) {
      throw new NotFoundException(`Offer with ID ${id} not found.`);
    }

    const { title, expire_date, status, merchant_id, ...offerData } = dto;

    // Object.assign(offer, { ...offerData, id: offer.id });
    Object.assign(offer, {
      ...offerData,
      title,
      expire_date,
      status,
      id: offer.id,
    });
    console.log(offer);
    // console.log(imageFilename);

    if (imageFilename) offer.image = imageFilename;

    if (merchant_id) {
      const merchant = await this.merchantRepo.findOne({
        where: { id: +merchant_id },
      });
      if (!merchant) {
        throw new NotFoundException(
          `Merchant with ID ${merchant_id} not found.`,
        );
      }
      offer.merchant = merchant;
    }

    await this.offerRepo.save(offer);

    return this.findOne(offer.id) as Promise<OffersEntity>;
  }
}
