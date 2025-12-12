import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as twilio from 'twilio';
import { User } from './user.entity';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  private readonly baseUrl: string;
  
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('BASE_URL') || 'http://localhost:3001';
    this.logger.log('Admin UserService initialized successfully');
  }

  async findByEmail(email: string): Promise<User | null> {
    this.logger.log(`Finding admin user by email: ${email}`);
    try {
      const user = await this.userRepository.findOne({ where: { email } });
      this.logger.log(`Admin user ${user ? 'found' : 'not found'} for email: ${email}`);
      return user;
    } catch (error) {
      this.logger.error(`Error finding admin user by email ${email}: ${error.message}`);
      throw error;
    }
  }

  private async sendOtpToPhone(
    mobile_number: string,
    otp: string,
  ): Promise<void> {
    this.logger.log(`Sending OTP to admin phone: ${mobile_number}`);
    try {
      const client = twilio(process.env.ACC_SID, process.env.ACC_SK);
      await client.messages.create({
        body: `Your OTP is: ${otp}`,
        from: '+16169529625',
        to: mobile_number,
      });
      this.logger.log(`OTP sent successfully to admin: ${mobile_number}`);
    } catch (error) {
      this.logger.error(`Failed to send OTP to admin ${mobile_number}: ${error.message}`);
      throw error;
    }
  }

  async create(dto: CreateAdminDto): Promise<User> {
    this.logger.log(`Creating new admin user: ${dto.email}`);
    try {
      const hashedPassword = await bcrypt.hash(dto.password, 10);
      console.log(`Password hashed for admin: ${dto.email}`);

      const user = this.userRepository.create({
        ...dto,
        password: hashedPassword,
      });
      const savedUser = await this.userRepository.save(user);
      this.logger.log(`Admin user created successfully: ${savedUser.id}`);
      return savedUser;
    } catch (error) {
      this.logger.error(`Failed to create admin user ${dto.email}: ${error.message}`);
      
      // Handle duplicate entry errors
      if (error.code === 'ER_DUP_ENTRY') {
        if (error.sqlMessage.includes('email')) {
          throw new HttpException(
            'Email address is already registered',
            HttpStatus.BAD_REQUEST,
          );
        }
        if (error.sqlMessage.includes('mobile_number')) {
          throw new HttpException(
            'Mobile number is already registered',
            HttpStatus.BAD_REQUEST,
          );
        }
        throw new HttpException(
          'User with this information already exists',
          HttpStatus.BAD_REQUEST,
        );
      }
      
      throw error;
    }
  }

  async storeOtp(email: string, otp: string): Promise<boolean> {
    this.logger.log(`Storing OTP for admin email: ${email}`);
    try {
      const result = await this.userRepository.update(
        { email },
        {
          otp,
          otpExpiry: new Date(Date.now() + 1 * 60000),
        },
      );
      this.logger.log(`OTP stored successfully for admin: ${email}`);
      return result.affected !== 0;
    } catch (error) {
      this.logger.error(`Failed to store OTP for admin ${email}: ${error.message}`);
      throw error;
    }
  }

  async verifyStoredOtp(email: string, otp: string): Promise<any> {
    console.log('Verifying OTP for email:', email);
    const user = await this.findByEmail(email);

    if (!user) {
      console.log('User not found');
      throw new HttpException(
        {
          statusCode: HttpStatus.NOT_FOUND,
          message: 'User not found',
        },
        HttpStatus.NOT_FOUND,
      );
    }

    if (user.otp !== otp) {
      console.log('Invalid OTP');
      throw new HttpException(
        {
          statusCode: HttpStatus.BAD_REQUEST,
          message: 'Invalid OTP',
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    if (new Date() > user.otpExpiry) {
      console.log('OTP expired');
      throw new HttpException(
        {
          statusCode: HttpStatus.BAD_REQUEST,
          message: 'OTP expired',
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    return {
      statusCode: HttpStatus.OK,
      message: 'OTP verified successfully',
      user,
    };
  }

  // async updateUser(
  //   id: number,
  //   updateUserDto: UpdateAdminDto,
  //   profileImageFilename?: string,
  // ): Promise<any> {
  //   const { mobile_number, password, ...otherUpdateData } = updateUserDto;

  //   const user = await this.userRepository.findOne({
  //     where: { id: id },
  //   });

  //   if (!user) {
  //     throw new Error('User not found');
  //   }

  //   if (password) {
  //     const saltRounds = 10;
  //     const hashedPassword = await bcrypt.hash(password, saltRounds);
  //     user.password = hashedPassword;
  //   }

  //   if (profileImageFilename) {
  //     user.profile_picture = profileImageFilename;
  //   }

  //   const updatedUser = await this.userRepository.save(user);

  //   return updatedUser;
  // }
  async updateUser(id: number, dto: UpdateAdminDto, profilePic?: string) {
    try {
      const user = await this.userRepository.findOneBy({ id });
      if (!user) throw new NotFoundException('User not found');

      // Handle password only if provided
      if (dto.password && dto.password.trim() !== '') {
        user.password = await bcrypt.hash(dto.password, 10);
      }

      // Merge other fields (except password)
      const { password, ...rest } = dto;
      Object.assign(user, rest);

      // Update profile picture if provided
      if (profilePic) {
        user.profile_picture = profilePic;
      }

      return await this.userRepository.save(user);
    } catch (error) {
      this.logger.error(`Failed to update admin user ${id}: ${error.message}`);
      
      // Handle duplicate entry errors
      if (error.code === 'ER_DUP_ENTRY') {
        if (error.sqlMessage.includes('email')) {
          throw new HttpException(
            'Email address is already registered',
            HttpStatus.BAD_REQUEST,
          );
        }
        if (error.sqlMessage.includes('mobile_number')) {
          throw new HttpException(
            'Mobile number is already registered',
            HttpStatus.BAD_REQUEST,
          );
        }
        throw new HttpException(
          'User with this information already exists',
          HttpStatus.BAD_REQUEST,
        );
      }
      
      throw error;
    }
  }

  async getUserDetails(id: number): Promise<any | null> {
    const user = await this.userRepository.findOne({
      where: { id: id },
    });

    if (!user) {
      return null;
    }

    const profilePictureUrl = user.profile_picture
      ? `${this.baseUrl}/uploads/adminusers/${user.profile_picture}`
      : '';

    return {
      ...user,
      profile_picture: profilePictureUrl,
    };
  }

  async deleteUser(id: number, reason?: string): Promise<{ message: string }> {
    const user = await this.userRepository.findOne({
      where: { id: id },
    });

    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    user.status = 'INACTIVE';

    await this.userRepository.save(user);

    return { message: 'User account marked as inactive' };
  }

  async getAllUsers(): Promise<any[]> {
    const users = await this.userRepository.find();

    return Promise.all(
      users.map(async (user) => {
        const profilePictureUrl = user.profile_picture
          ? `${this.baseUrl}/uploads/adminusers/${user.profile_picture}`
          : '';

        return {
          ...user,
          profile_picture: profilePictureUrl,
        };
      }),
    );
  }
}
