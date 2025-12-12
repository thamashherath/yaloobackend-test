import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Faqs } from './faqs.entity';
import { CreateFaqsDto } from './dto/create-faqs.dto';
import { UpdateFaqsDto } from './dto/update-faqs.dto';

@Injectable()
export class FaqsService {
  constructor(
    @InjectRepository(Faqs)
    private readonly faqsRepository: Repository<Faqs>,
  ) {}

  async create(dto: CreateFaqsDto): Promise<Faqs> {
    console.log(dto);

    const faq = this.faqsRepository.create(dto);
    return this.faqsRepository.save(faq);
  }

  async findAll(): Promise<Faqs[]> {
    return this.faqsRepository.find();
  }

  async findOne(id: number): Promise<Faqs> {
    const faq = await this.faqsRepository.findOneBy({ id });
    if (!faq) throw new NotFoundException('Faq not found');
    return faq;
  }

  async update(id: number, dto: UpdateFaqsDto): Promise<Faqs> {
    const faq = await this.findOne(id);
    Object.assign(faq, dto);
    return this.faqsRepository.save(faq);
  }

  async remove(id: number): Promise<void> {
    const faq = await this.findOne(id);
    await this.faqsRepository.remove(faq);
  }
}
