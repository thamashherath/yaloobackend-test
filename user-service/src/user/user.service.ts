import {
  Injectable,
  HttpException,
  HttpStatus,
  NotFoundException,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserMobileDto } from './dto/create-user-mobile.dto';
import * as otpGenerator from 'otp-generator';
import * as twilio from 'twilio';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { UpdateUserDto } from './dto/user.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import * as QRCode from 'qrcode';
import { LogClientService } from '../shared/log-client/log-client.service';
import { ConfigService } from '@nestjs/config';
import { NotificationClientService } from '../shared/notification-client/notification-client.service';
import { GiftcardClientService } from '../shared/giftcard-client/giftcard-client.service';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  private readonly baseUrl: string;

  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly logClientService: LogClientService,
    private readonly notificationClientService: NotificationClientService,
    private readonly giftcardClientService: GiftcardClientService,
    private configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('BASE_URL') || 'http://localhost:3001';
    this.logger.log('UserService initialized successfully');
  }

  async registerWithMobile(
    dto: CreateUserMobileDto,
  ): Promise<{ message: string }> {
    this.logger.log(`Starting mobile registration process for: ${dto.mobile_number}`);
    
    let user = await this.userRepo.findOne({
      where: { mobile_number: dto.mobile_number },
    });
    
    this.logger.debug(`User lookup result for ${dto.mobile_number}: ${user ? 'Found existing user' : 'New user'}`);
    
    if (!user) {
      this.logger.log(`Creating new user for mobile: ${dto.mobile_number}`);
      user = this.userRepo.create({ mobile_number: dto.mobile_number });
      await this.userRepo.save(user);
      this.logger.log(`New user created with ID: ${user.id}`);
    }

    this.logger.log(`Generating and sending OTP for user: ${user.id}`);
    await this.generateAndSendOtp(user.mobile_number);

    try {
      await this.logClientService.log('register_with_mobile', user.id, {
        mobile_number: user.mobile_number,
      });
      this.logger.debug(`Log service called successfully for user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Log service unavailable for user ${user.id}: ${err?.message || err}`);
    }

    this.logger.log(`Mobile registration completed successfully for: ${dto.mobile_number}`);
    return { message: 'OTP sent successfully' };
  }

  private async sendOtpToPhone(
    mobile_number: string,
    otp: string,
  ): Promise<void> {
    this.logger.log(`Sending OTP to phone: ${mobile_number}`);
    const client = twilio(process.env.ACC_SID, process.env.ACC_SK);

    try {
      const message = await client.messages.create({
        body: `Your OTP is: ${otp}`,
        from: process.env.TWILIO_PHONE_NUMBER, // must be a verified Twilio number
        to: mobile_number, // must be in E.164 format (e.g., +94771234567)
      });
      this.logger.log(`OTP sent successfully to ${mobile_number}, Message SID: ${message.sid}`);
    } catch (error) {
      this.logger.error(`Twilio error for ${mobile_number}: ${error.message || error}`);
      throw error;
    }
  }

  async generateAndSendOtp(mobile_number: string): Promise<boolean> {
    this.logger.log(`Generating OTP for mobile: ${mobile_number}`);
    
    const otp = otpGenerator.generate(4, {
      upperCaseAlphabets: false,
      specialChars: false,
      lowerCaseAlphabets: false,
      digits: true,
    });

    this.logger.debug(`OTP generated for ${mobile_number}: ${otp}`);

    try {
      this.logger.log(`Updating user record with OTP for: ${mobile_number}`);
      await this.userRepo.update(
        { mobile_number },
        { otp, otpExpiry: new Date(Date.now() + 1 * 60000) },
      );
      this.logger.log(`User record updated successfully for: ${mobile_number}`);

      await this.sendOtpToPhone(mobile_number, otp);

      const user = await this.userRepo.findOne({ where: { mobile_number } });
      if (user) {
        try {
          await this.logClientService.log('otp_generated', user.id, { otp });
          this.logger.debug(`OTP generation logged for user: ${user.id}`);
        } catch (err) {
          this.logger.warn(`Log service unavailable for OTP generation: ${err?.message || err}`);
        }
      }
      
      this.logger.log(`OTP generation and sending completed successfully for: ${mobile_number}`);
      return true;
    } catch (err) {
      this.logger.error(`Error in OTP generation/sending for ${mobile_number}: ${err?.message || err}`);
      return false;
      throw err;
    }
  }

  // Verify OTP
  async verifyOtp(verifyOtpDto: VerifyOtpDto): Promise<any> {
    const { mobile_number, otp } = verifyOtpDto;
    this.logger.log(`Starting OTP verification for mobile: ${mobile_number}`);

    const user = await this.userRepo.findOne({ where: { mobile_number } });

    if (!user) {
      this.logger.warn(`OTP verification failed - User not found: ${mobile_number}`);
      throw new HttpException(
        {
          statusCode: HttpStatus.NOT_FOUND,
          message: 'User not found',
        },
        HttpStatus.NOT_FOUND,
      );
    }

    this.logger.debug(`User found for OTP verification: ${user.id}`);

    if (user.otp !== otp) {
      this.logger.warn(`OTP verification failed - Invalid OTP for user: ${user.id}`);
      throw new HttpException(
        {
          statusCode: HttpStatus.BAD_REQUEST,
          message: 'Invalid OTP',
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    if (new Date() > user.otpExpiry) {
      this.logger.warn(`OTP verification failed - OTP expired for user: ${user.id}`);
      throw new HttpException(
        {
          statusCode: HttpStatus.BAD_REQUEST,
          message: 'OTP expired',
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    // OTP is correct, mark as verified
    this.logger.log(`OTP verified successfully, updating user: ${user.id}`);
    await this.userRepo.update({ mobile_number }, { otpVerified: 1 });

    try {
      await this.logClientService.log('otp_verified', user.id);
      this.logger.debug(`OTP verification logged for user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Log service unavailable for OTP verification: ${err?.message || err}`);
    }

    this.logger.log(`OTP verification completed successfully for user: ${user.id}`);
    return {
      statusCode: HttpStatus.OK,
      message: 'OTP verified successfully',
      user,
    };
  }

  async login(mobile_number: string, password: string) {
    this.logger.log(`Starting login process for mobile: ${mobile_number}`);
    
    const user = await this.userRepo.findOne({
      where: { mobile_number: mobile_number },
    });

    if (!user) {
      this.logger.warn(`Login failed - User not found: ${mobile_number}`);
      throw new HttpException('User not found', 404);
    } else if (user.isRegistered == 0) {
      this.logger.warn(`Login failed - Inactive user: ${mobile_number}`);
      throw new HttpException('Inactive User', 404);
    }

    this.logger.debug(`User found for login: ${user.id}, checking password`);
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      this.logger.warn(`Login failed - Invalid credentials for user: ${user.id}`);
      throw new HttpException('Invalid credentials', 401);
    }

    this.logger.log(`Password verified, generating JWT token for user: ${user.id}`);
    const payload = { sub: user.id, phoneNumber: user.mobile_number };
    const token = this.jwtService.sign(payload);

    try {
      await this.logClientService.log('login_success', user.id);
      this.logger.debug(`Login success logged for user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Log service unavailable for login: ${err?.message || err}`);
    }

    this.logger.log(`Login completed successfully for user: ${user.id}`);
    return { access_token: token };
  }

  async updateUser(
    updateUserDto: UpdateUserDto,
    profileImageFilename?: string,
  ): Promise<any> {
    const { mobile_number, password, ...otherUpdateData } = updateUserDto;
    this.logger.log(`Starting user profile update for mobile: ${mobile_number}`);

    const user = await this.userRepo.findOne({ where: { mobile_number } });

    if (!user) {
      this.logger.error(`User update failed - User not found: ${mobile_number}`);
      throw new Error('User not found');
    }

    this.logger.debug(`User found for update: ${user.id}`);

    if (password) {
      this.logger.log(`Updating password for user: ${user.id}`);
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      user.password = hashedPassword;
      this.logger.debug(`Password updated for user: ${user.id}`);
    }

    if (profileImageFilename) {
      this.logger.log(`Updating profile picture for user: ${user.id}`);
      user.profile_picture = profileImageFilename;
    }

    user.status = 'ACTIVE';
    user.isRegistered = 1;

    Object.assign(user, otherUpdateData);
    this.logger.debug(`User data updated for user: ${user.id}, fields: ${Object.keys(otherUpdateData)}`);

    this.logger.log(`Generating QR code for user: ${user.id}`);
    const qrData = `USER:${user.mobile_number}`;
    const qrCodeDataUrl = await QRCode.toDataURL(qrData);
    user.profile_qr = qrCodeDataUrl;
    this.logger.debug(`QR code generated for user: ${user.id}`);

    const updatedUser = await this.userRepo.save(user);
    this.logger.log(`User profile saved successfully: ${user.id}`);

    try {
      await this.logClientService.log('user_profile_setup', user.id, {
        updatedFields: Object.keys(otherUpdateData),
      });
      this.logger.debug(`Profile setup logged for user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Log service unavailable for profile setup: ${err?.message || err}`);
    }

    try {
      await this.notificationClientService.notification(
        user.mobile_number,
        'Great News!',
        'Your account has been successfully created. Start shopping for gift cards now!',
      );
      this.logger.debug(`Welcome notification sent to user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Notification service unavailable for welcome message: ${err?.message || err}`);
    }

    this.logger.log(`User profile update completed successfully for user: ${user.id}`);
    return updatedUser;
  }

  async getUserDetails(phoneNumber: string): Promise<any | null> {
    this.logger.log(`Fetching user details for mobile: ${phoneNumber}`);
    
    const user = await this.userRepo.findOne({
      where: { mobile_number: phoneNumber },
    });

    if (!user) {
      this.logger.warn(`User details not found for mobile: ${phoneNumber}`);
      return null;
    }

    this.logger.debug(`User details found for: ${user.id}`);
    const profilePictureUrl = user.profile_picture
      ? `${this.baseUrl}/uploads/users/${user.profile_picture}`
      : '';

    this.logger.log(`User details retrieved successfully for: ${user.id}`);
    return {
      ...user,
      profile_picture: profilePictureUrl,
    };
  }

  async deleteUser(
    mobile_number: string,
    reason?: string,
  ): Promise<{ message: string }> {
    this.logger.log(`Starting user deletion process for mobile: ${mobile_number}`);
    
    const user = await this.userRepo.findOne({ where: { mobile_number } });

    if (!user) {
      this.logger.warn(`User deletion failed - User not found: ${mobile_number}`);
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    this.logger.log(`Marking user as inactive: ${user.id}, reason: ${reason || 'No reason provided'}`);
    user.status = 'INACTIVE';
    user.isRegistered = 0;
    user.deleted_reason = reason || '';
    user.deleted_at = new Date();

    await this.userRepo.save(user);
    this.logger.log(`User marked as inactive successfully: ${user.id}`);

    try {
      await this.logClientService.log('user_deleted', user.id, {
        reason: reason || null,
      });
      this.logger.debug(`User deletion logged for user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Log service unavailable for user deletion: ${err?.message || err}`);
    }

    this.logger.log(`User deletion process completed for user: ${user.id}`);
    return { message: 'User account marked as inactive' };
  }

  async resetPassword(
    mobile_number: string,
    newPassword: string,
  ): Promise<boolean> {
    this.logger.log(`Starting password reset for mobile: ${mobile_number}`);
    
    const user = await this.userRepo.findOne({ where: { mobile_number } });

    if (!user) {
      this.logger.warn(`Password reset failed - User not found: ${mobile_number}`);
      throw new NotFoundException('User not found');
    }

    this.logger.debug(`User found for password reset: ${user.id}`);

    if (newPassword) {
      this.logger.log(`Hashing new password for user: ${user.id}`);
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
      user.password = hashedPassword;
      this.logger.debug(`Password hashed successfully for user: ${user.id}`);
    }

    await this.userRepo.save(user);
    this.logger.log(`Password updated in database for user: ${user.id}`);

    try {
      await this.logClientService.log('reset_password', user.id, {
        mobile_number,
        note: 'User password was reset',
      });
      this.logger.debug(`Password reset logged for user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Log service unavailable for password reset: ${err?.message || err}`);
    }

    try {
      await this.notificationClientService.notification(
        mobile_number,
        'Password Reset Successful',
        'Your account password has been successfully reset.',
      );
      this.logger.debug(`Password reset notification sent to user: ${user.id}`);
    } catch (err) {
      this.logger.warn(`Notification service unavailable for password reset: ${err?.message || err}`);
    }

    this.logger.log(`Password reset completed successfully for user: ${user.id}`);
    return true;
  }

  async getAllUsers(): Promise<any[]> {
    this.logger.log('Fetching all users with their giftcards');
    
    const users = await this.userRepo.find();
    this.logger.debug(`Found ${users.length} users in database`);

    return Promise.all(
      users.map(async (user) => {
        this.logger.debug(`Processing user data for user: ${user.id}`);
        
        const profilePictureUrl = user.profile_picture
          ? `${this.baseUrl}/uploads/users/${user.profile_picture}`
          : '';

        const giftcards = await (async () => {
          try {
            this.logger.debug(`Fetching giftcards for user: ${user.id}`);
            const cards = await this.giftcardClientService.findGiftcards(
              user.mobile_number,
            );
            this.logger.debug(`Found ${cards?.length || 0} giftcards for user: ${user.id}`);
            return cards;
          } catch (err) {
            this.logger.warn(
              `Giftcard service unavailable for user ${user.id}: ${err?.message || err}`,
            );
            return [];
          }
        })();

        return {
          ...user,
          profile_picture: profilePictureUrl,
          giftcards,
        };
      }),
    );
  }

  async updatePassword(
    mobile_number: string,
    old_password: string,
    new_password: string,
  ) {
    this.logger.log(`Starting password update for mobile: ${mobile_number}`);
    
    const user = await this.userRepo.findOne({ where: { mobile_number } });
    if (!user) {
      this.logger.warn(`Password update failed - User not found: ${mobile_number}`);
      throw new HttpException('User not found', 404);
    }

    this.logger.debug(`User found for password update: ${user.id}, verifying old password`);
    const isMatch = await bcrypt.compare(old_password, user.password);
    if (!isMatch) {
      this.logger.warn(`Password update failed - Old password incorrect for user: ${user.id}`);
      throw new HttpException('Old password is incorrect', 401);
    }

    this.logger.log(`Old password verified, updating to new password for user: ${user.id}`);
    const hashedPassword = await bcrypt.hash(new_password, 10);
    user.password = hashedPassword;
    await this.userRepo.save(user);

    this.logger.log(`Password updated successfully for user: ${user.id}`);
    return { message: 'Password updated successfully' };
  }
}
