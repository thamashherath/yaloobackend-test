import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async create(dto: CreateCategoryDto): Promise<Category> {
    const existing = await this.categoryRepo.findOne({
      where: { name: dto.name },
    });
    if (existing) return existing;

    const category = this.categoryRepo.create(dto);
    return this.categoryRepo.save(category);
  }

  async findByNames(names: string[]): Promise<Category[]> {
    if (!names || names.length === 0) {
      return [];
    }
    return this.categoryRepo
      .createQueryBuilder('category')
      .where('category.name IN (:...names)', { names })
      .getMany();
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepo.find();
  }

  async findAllWithMerchants() {
    return this.categoryRepo.find({
      relations: ['merchantCategories', 'merchantCategories.merchant'],
    });
  }
}
