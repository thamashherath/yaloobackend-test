import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { UserService } from '../user/user.service';
import { MailService } from '../mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UserService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) { }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    const token = this.jwtService.sign(payload);
    return { access_token: token };
  }

  async sendOtp(email: string) {
    try {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      await this.usersService.storeOtp(email, otp);

      const emailSent = await this.mailService.sendOtp(email, otp);
      if (!emailSent) {
        return {
          success: false,
          message: 'OTP generated but email sending failed. Please check email configuration.'
        };
      }

      return {
        success: true,
        message: 'OTP sent successfully'
      };
    } catch (error) {
      console.error('Error in sendOtp:', error);
      return {
        success: false,
        message: 'Failed to generate or send OTP'
      };
    }
  }

  async verifyOtp(email: string, otp: string) {
    return await this.usersService.verifyStoredOtp(email, otp);
  }
}
