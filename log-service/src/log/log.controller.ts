import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { LogService } from './log.service';

@Controller()
export class LogController {
  constructor(private readonly logService: LogService) {}

  @MessagePattern('create_log')
  async handleCreateLog(data: any) {
    return this.logService.createLog(data);
  }
}
