import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryDesign } from './category-design.entity';
import { Repository } from 'typeorm';
import { GiftcardCategory } from '../giftcard-category/giftcard-category.entity';

@Injectable()
export class CategoryDesignService {
  constructor(
    @InjectRepository(CategoryDesign)
    private designRepo: Repository<CategoryDesign>,
  ) {}

  // async createDesigns(
  //   category: GiftcardCategory,
  //   files: Express.Multer.File[],
  //   merchantId?: any,
  // ): Promise<void> {
  //   const designs = files.map((file) => {
  //     const design = new CategoryDesign();
  //     design.design = file.filename;
  //     design.category = category;
  //     design.merchant_id = merchantId || null;
  //     return design;
  //   });

  //   await this.designRepo.save(designs);
  // }

  async createDesigns(
    category: GiftcardCategory,
    files: Express.Multer.File[],
    merchantIds: (number | null)[],
  ): Promise<void> {
    const designs = files.map((file, i) => {
      const design = new CategoryDesign();
      design.design = file.filename;
      design.category = category;
      design.merchant_id = merchantIds[i] ?? null;
      return design;
    });

    await this.designRepo.save(designs);
  }

  async removeDesigns(designs: CategoryDesign[]): Promise<void> {
    if (!designs.length) return;

    await this.designRepo.remove(designs);
  }

  async updateDesignMerchant(design: CategoryDesign): Promise<void> {
    await this.designRepo.save(design);
  }
}
