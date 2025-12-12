import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GiftcardCategory } from './giftcard-category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CategoryDesignService } from '../category-design/category-design.service';
import { ConfigService } from '@nestjs/config';
import { LogClientService } from '../shared/log-client/log-client.service';

@Injectable()
export class GiftcardCategoryService {
  private readonly baseUrl: string;
  constructor(
    @InjectRepository(GiftcardCategory)
    private categoryRepo: Repository<GiftcardCategory>,
    private designService: CategoryDesignService,
    private readonly logClientService: LogClientService,
    private configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('BASE_URL') || 'http://localhost:3010';
  }

  async createCategory(
    dto: CreateCategoryDto,
    icon: Express.Multer.File | undefined,
    designFiles: Express.Multer.File[],
  ): Promise<GiftcardCategory> {
    const category = this.categoryRepo.create({
      category_name: dto.category_name,
      status: 'ACTIVE',
      icon: icon?.filename,
    });

    const savedCategory = await this.categoryRepo.save(category);
    const merchantId = dto.merchant_id ? Number(dto.merchant_id) : null;
    const merchantIds = designFiles.map(() => merchantId);
    await this.designService.createDesigns(
      savedCategory,
      designFiles,
      merchantIds,
    );

    await this.logClientService.log('create_category', 0, {
      category_id: savedCategory.id,
      category_name: dto.category_name,
      icon: icon?.filename,
      design_files_count: designFiles.length,
    });

    return savedCategory;
  }
  async updateCategory(
    id: number,
    dto: any,
    icon: Express.Multer.File | undefined,
    newDesignFiles: Express.Multer.File[],
    designMerchants: (number | null)[],
  ): Promise<GiftcardCategory> {
    const category = await this.categoryRepo.findOne({
      where: { id },
      relations: ['category_designs'],
    });

    if (!category) {
      throw new Error('Category not found');
    }

    category.category_name = dto.category_name || category.category_name;

    if (icon) {
      category.icon = icon.filename;
    }

    let designUpdates: { id: number; merchant_id: number | null }[] = [];
    try {
      if (typeof dto.existingDesigns === 'string') {
        designUpdates = JSON.parse(dto.existingDesigns);
      }
    } catch (e) {
      console.warn('Invalid existingDesigns format:', dto.existingDesigns);
    }

    for (const update of designUpdates) {
      const designEntity = category.category_designs.find(
        (d) => d.id === update.id,
      );
      if (designEntity) {
        designEntity.merchant_id = update.merchant_id || null;
        await this.designService.updateDesignMerchant(designEntity);
      }
    }

    const updatedCategory = await this.categoryRepo.save(category);

    // const merchantId = dto.merchant_id ? Number(dto.merchant_id) : null;

    await this.designService.createDesigns(
      updatedCategory,
      newDesignFiles,
      designMerchants,
    );

    await this.logClientService.log('update_category', 0, {
      category_id: updatedCategory.id,
      icon_updated: !!icon,
      new_designs: newDesignFiles.length,
      updated_designs: designUpdates.map((d) => d.id),
    });

    return updatedCategory;
  }

  async getAllCategories(merchantId?: number): Promise<GiftcardCategory[]> {
    const categories = await this.categoryRepo.find({
      relations: ['category_designs'],
    });

    return categories.map((category) => ({
      ...category,
      icon: category.icon
        ? `${this.baseUrl}/uploads/icons/${category.icon}`
        : '',
      category_designs: category.category_designs?.map((design) => ({
        ...design,
        design: design.design
          ? `${this.baseUrl}/uploads/designs/${design.design}`
          : '',
      })),
    }));
  }

  async deleteCategory(id: number): Promise<GiftcardCategory> {
    const category = await this.categoryRepo.findOne({ where: { id } });
    if (!category) {
      throw new Error('Category not found');
    }

    category.status = 'INACTIVE';
    return await this.categoryRepo.save(category);
  }

  async activateCategory(id: number): Promise<GiftcardCategory> {
    const category = await this.categoryRepo.findOne({ where: { id } });
    if (!category) {
      throw new Error('Category not found');
    }

    category.status = 'ACTIVE';
    return await this.categoryRepo.save(category);
  }

  async findByNames(names: string[]): Promise<GiftcardCategory[]> {
    if (!names?.length) return [];

    return await this.categoryRepo.find({
      where: names.map((name) => ({ category_name: name })),
    });
  }
}
