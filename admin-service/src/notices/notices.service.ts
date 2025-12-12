import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notices } from './notices.entity';
import { CreateNoticesDto } from './dto/create-notices.dto';
import { UpdateNoticesDto } from './dto/update-notices.dto';

@Injectable()
export class NoticesService {
  constructor(
    @InjectRepository(Notices)
    private readonly noticesRepository: Repository<Notices>,
  ) {}

  async create(dto: CreateNoticesDto): Promise<Notices> {
    console.log(dto);

    const notice = this.noticesRepository.create(dto);
    return this.noticesRepository.save(notice);
  }

  async findAll(): Promise<Notices[]> {
    return this.noticesRepository.find();
  }

  async findOne(id: number): Promise<Notices> {
    const notice = await this.noticesRepository.findOneBy({ id });
    if (!notice) throw new NotFoundException('Notice not found');
    return notice;
  }

  async update(id: number, dto: UpdateNoticesDto): Promise<Notices> {
    const notice = await this.findOne(id);
    Object.assign(notice, dto);
    return this.noticesRepository.save(notice);
  }

  async remove(id: number): Promise<void> {
    const notice = await this.findOne(id);
    await this.noticesRepository.remove(notice);
  }
}
