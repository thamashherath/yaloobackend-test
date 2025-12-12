import { Controller, Post, Body, Put, Get, Param, Patch, UseInterceptors, UploadedFile, Logger } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserMobileDto } from './dto/create-user-mobile.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { UpdateUserDto } from './dto/user.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { MessagePattern } from '@nestjs/microservices';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Controller('users')
export class UserController {
  private readonly logger = new Logger(UserController.name);
  
  constructor(private readonly userService: UserService) {
    this.logger.log('UserController initialized');
  }

  @Post('register-mobile')
  async registerWithMobile(@Body() dto: CreateUserMobileDto) {
    this.logger.log(`POST /users/register-mobile called for mobile: ${dto.mobile_number}`);
    try {
      const result = await this.userService.registerWithMobile(dto);
      this.logger.log(`Registration successful for mobile: ${dto.mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`Registration failed for mobile: ${dto.mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @Post('login')
  async login(@Body() body: { mobile_number: string; password: string }) {
    this.logger.log(`POST /users/login called for mobile: ${body.mobile_number}`);
    try {
      const result = await this.userService.login(body.mobile_number, body.password);
      this.logger.log(`Login successful for mobile: ${body.mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`Login failed for mobile: ${body.mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @Post('generate-otp')
  async generateOtp(@Body() dto: CreateUserMobileDto) {
    this.logger.log(`POST /users/generate-otp called for mobile: ${dto.mobile_number}`);
    try {
      const result = await this.userService.generateAndSendOtp(dto.mobile_number);
      this.logger.log(`OTP generation successful for mobile: ${dto.mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`OTP generation failed for mobile: ${dto.mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @Post('verify-otp')
  async verifyOtp(@Body() verifyOtpDto: VerifyOtpDto) {
    this.logger.log(`POST /users/verify-otp called for mobile: ${verifyOtpDto.mobile_number}`);
    try {
      const result = await this.userService.verifyOtp(verifyOtpDto);
      this.logger.log(`OTP verification successful for mobile: ${verifyOtpDto.mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`OTP verification failed for mobile: ${verifyOtpDto.mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @Put('update-user')
  @UseInterceptors(
    FileInterceptor('profile_picture', {
      storage: diskStorage({
        destination: './uploads/users',  
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const fileName = uniqueName + extname(file.originalname);
          cb(null, fileName);
        },
      }),
    }),
  )
  async updateUser(
    @UploadedFile() profilePic: Express.Multer.File,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    this.logger.log(`PUT /users/update-user called for mobile: ${updateUserDto.mobile_number}`);
    this.logger.debug(`Profile picture: ${profilePic ? profilePic.filename : 'No file uploaded'}`);
    
    try {
      const result = await this.userService.updateUser(updateUserDto, profilePic?.filename);
      this.logger.log(`User update completed for mobile: ${updateUserDto.mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`User update failed for mobile: ${updateUserDto.mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @Get('get-user/:phoneNumber')
  async getUserDetails(@Param('phoneNumber') phoneNumber: string) {
    this.logger.log(`GET /users/get-user/${phoneNumber} called`);
    try {
      const result = await this.userService.getUserDetails(phoneNumber);
      this.logger.log(`User details retrieved for: ${phoneNumber}`);
      return result;
    } catch (error) {
      this.logger.error(`Failed to get user details for: ${phoneNumber}, error: ${error.message}`);
      throw error;
    }
  }

  @Patch('delete/:mobile_number')
  async deleteUser(
    @Param('mobile_number') mobile_number: string,
    @Body('reason') reason?: string
  ) {
    this.logger.log(`PATCH /users/delete/${mobile_number} called, reason: ${reason || 'No reason provided'}`);
    try {
      const result = await this.userService.deleteUser(mobile_number, reason);
      this.logger.log(`User deletion completed for: ${mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`User deletion failed for: ${mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @Post('reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    this.logger.log(`POST /users/reset-password called for mobile: ${resetPasswordDto.mobile_number}`);
    try {
      const result = await this.userService.resetPassword(resetPasswordDto.mobile_number, resetPasswordDto.newPassword);
      this.logger.log(`Password reset completed for mobile: ${resetPasswordDto.mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`Password reset failed for mobile: ${resetPasswordDto.mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @Get('get-all')
  async getAllUsers() {
    this.logger.log('GET /users/get-all called');
    try {
      const result = await this.userService.getAllUsers();
      this.logger.log(`Retrieved ${result.length} users`);
      return result;
    } catch (error) {
      this.logger.error(`Failed to get all users, error: ${error.message}`);
      throw error;
    }
  }

  @Put('update-password')
  async updatePassword(@Body() body: UpdatePasswordDto) {
    const { mobile_number, old_password, new_password } = body;
    this.logger.log(`PUT /users/update-password called for mobile: ${mobile_number}`);
    try {
      const result = await this.userService.updatePassword(mobile_number, old_password, new_password);
      this.logger.log(`Password update completed for mobile: ${mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`Password update failed for mobile: ${mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

  @MessagePattern('get_user')
  async getUser(data: { mobile_number: string }) {
    const { mobile_number } = data;
    this.logger.log(`MessagePattern 'get_user' called for mobile: ${mobile_number}`);
    try {
      const result = await this.userService.getUserDetails(mobile_number);
      this.logger.log(`User data retrieved via MessagePattern for: ${mobile_number}`);
      return result;
    } catch (error) {
      this.logger.error(`Failed to get user via MessagePattern for: ${mobile_number}, error: ${error.message}`);
      throw error;
    }
  }

}
