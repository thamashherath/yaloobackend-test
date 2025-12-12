import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Log } from './log.entity';

@Injectable()
export class LogService {
  constructor(@InjectRepository(Log) private repo: Repository<Log>) {}

  async createLog(data: {
    service: string;
    action: string;
    userId: string;
    details?: any;
  }) {
    const log = this.repo.create(data);
    return this.repo.save(log);
  }
}
