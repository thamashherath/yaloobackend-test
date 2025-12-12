import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { AdminUser } from './entities/admin-user.entity';
import { Client } from './entities/user.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  
  constructor(
    private jwtService: JwtService,
    @InjectRepository(AdminUser, 'adminDB')
    private adminRepo: Repository<AdminUser>,
    @InjectRepository(Client, 'userDB')
    private userRepo: Repository<Client>,
  ) {
    this.logger.log('AuthService initialized successfully');
  }

  async verifyToken(token: string) {
    this.logger.log('Starting token verification process');
    
    try {
      this.logger.debug('Parsing JWT token');
      const payload = this.jwtService.verify(token.replace('Bearer ', ''));
      this.logger.debug(`Token payload extracted for email: ${payload.email}`);

      // Check admin database first
      this.logger.debug('Checking admin database for user');
      const admin = await this.adminRepo.findOne({
        where: { email: payload.email }
      });

      if (admin) {
        this.logger.log(`Admin user found: ${admin.id}, role: ${admin.role}`);
        return {
          isValid: true,
          userId: admin.id,
          role: admin.role,
          type: 'admin'
        };
      }

      // Check user database if not admin
      this.logger.debug('Admin not found, checking user database');
      const user = await this.userRepo.findOne({
        where: { email: payload.email }
      });

      if (user) {
        return {
          isValid: true,
          userId: user.id,
          role: 'user',
          type: 'user'
        };
      }

      return { isValid: false };
    } catch (e) {
      return { isValid: false };
    }
  }
}