import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MerchantCategory } from './merchant-category.entity';
import { Category } from 'src/category/category.entity';

@Injectable()
export class MerchantCategoryService {
  constructor(
    @InjectRepository(MerchantCategory)
    private readonly mcRepo: Repository<MerchantCategory>,
  ) {}

  async createMappings(merchantId: number, categories: Category[]): Promise<void> {
    const mappings = categories.map((category) => {
      return this.mcRepo.create({
        merchant: { id: merchantId },
        category: { id: category.id },
      });
    });
    await this.mcRepo.save(mappings);
  }  

  async updateMappings(merchantId: number, categories: Category[]) {
    await this.mcRepo.delete({ merchant: { id: merchantId } });

    await this.createMappings(merchantId, categories);
  }
}
