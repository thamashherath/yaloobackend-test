import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  Put,
  UploadedFile,
  Get,
  Param,
  Patch,
  ParseIntPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { MessagePattern } from '@nestjs/microservices';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { diskStorage } from 'multer';

@Controller('admin')
export class UserController {
  constructor(private readonly usersService: UserService) {}

  @Post('register')
  async register(@Body() dto: CreateAdminDto) {
    console.log('Registering admin user:', dto);
    return this.usersService.create(dto);
  }

  @Put('update-user/:id')
  @UseInterceptors(
    FileInterceptor('profile_picture', {
      storage: diskStorage({
        destination: './uploads/adminusers',
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueName + extname(file.originalname));
        },
      }),
    }),
  )
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() profilePic: Express.Multer.File,
    @Body() updateUserDto: UpdateAdminDto,
  ) {
    // return this.usersService.updateUser(
    //   id,
    //   updateUserDto,
    //   profilePic?.filename,
    // );
    return await this.usersService.updateUser(
      id,
      updateUserDto,
      profilePic?.filename,
    );
  }

  @Get('get-user/:id')
  async getUserDetails(@Param('id') id: number) {
    return this.usersService.getUserDetails(id);
  }

  @Patch('delete/:id')
  async deleteUser(@Param('id') id: number, @Body('reason') reason?: string) {
    return this.usersService.deleteUser(id, reason);
  }

  @Get('get-all')
  async getAllUsers() {
    // return [{ id: 1, name: 'Test User' }];
    return this.usersService.getAllUsers();
  }
}
// function diskStorage(arg0: {
//   destination: string;
//   filename: (req: any, file: any, cb: any) => void;
// }): any {
//   throw new Error('Function not implemented.');
// }
