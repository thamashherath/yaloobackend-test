import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { Body, Controller, Get, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ComplaintService } from './complaint.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateReportDto } from './dto/create-report.dto';
import { Complaint } from './complaint.entity';

const uploadFolder = './uploads/complaints';
if (!existsSync(uploadFolder)) {
  mkdirSync(uploadFolder, { recursive: true });
}

@Controller('reports')
export class ComplaintController {
  constructor(private readonly complaintService: ComplaintService) {}

  @Post('create')
  @UseInterceptors(
    FileInterceptor('screenshot', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const path = './uploads/complaints';
          if (!existsSync(path)) {
            mkdirSync(path, { recursive: true });
          }
          cb(null, path);
        },
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueName + extname(file.originalname));
        },
      }),
    }),
  )
  async createReport(
    @UploadedFile() screenshot: Express.Multer.File,
    @Body() createReportDto: CreateReportDto,
  ): Promise<Complaint> {
    return await this.complaintService.create(createReportDto, screenshot?.filename);
  }

  @Get('get-all')
  async findAll(): Promise<Complaint[]> {
    return this.complaintService.findAll();
  }
}
