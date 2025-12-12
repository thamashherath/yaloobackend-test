import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateReportDto } from './dto/create-report.dto';
import { Complaint } from './complaint.entity';
import { LogClientService } from '../shared/log-client/log-client.service';
import { UserClientService } from '../shared/user-client/user-client.service';

@Injectable()
export class ComplaintService {
  private readonly logger = new Logger(ComplaintService.name);
  
  constructor(
    @InjectRepository(Complaint)
    private readonly complaintRepository: Repository<Complaint>,
    private readonly logClientService: LogClientService,
    private readonly userClientService: UserClientService,
  ) {
    this.logger.log('ComplaintService initialized successfully');
  }

  async create(
    createReportDto: CreateReportDto,
    screenshotFilename?: string,
  ): Promise<Complaint> {
    this.logger.log(`Creating complaint for user: ${createReportDto.user_mobile}, type: ${createReportDto.type}`);
    
    try {
      const complaint = this.complaintRepository.create({
        ...createReportDto,
        attachmentUrl: screenshotFilename,
        status: 'PENDING',
      });

      const savedComplaint = await this.complaintRepository.save(complaint);
      this.logger.log(`Complaint created successfully with ID: ${savedComplaint.id}`);

      let sender: any = null;
      try {
        this.logger.debug(`Fetching user details for complaint: ${savedComplaint.user_mobile}`);
        sender = await this.userClientService.getUserByMobileNumber(
          savedComplaint.user_mobile,
        );
        this.logger.debug(`User details fetched for complaint: ${sender?.id || 'Not found'}`);
      } catch (error) {
        this.logger.warn(`Failed to fetch sender for complaint: ${error?.message || error}`);
      }

      try {
        if (sender) {
          this.logger.debug(`Logging complaint creation for user: ${sender.id}`);
          await this.logClientService.log('create_complaint', sender.id, {
            complaint_id: savedComplaint.id,
            type: savedComplaint.type,
          });
          this.logger.debug('Complaint creation logged successfully');
        }
      } catch (error) {
        this.logger.warn(`Failed to log complaint creation: ${error?.message || error}`);
      }

      this.logger.log(`Complaint creation process completed: ${savedComplaint.id}`);
      return savedComplaint;
    } catch (error) {
      this.logger.error(`Failed to create complaint for user ${createReportDto.user_mobile}: ${error.message}`);
      throw error;
    }
  }

  async findAll(): Promise<Complaint[]> {
    return this.complaintRepository.find();
  }
}
