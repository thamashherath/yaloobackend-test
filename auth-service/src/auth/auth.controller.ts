import { Controller, Get, Headers, UnauthorizedException, Res } from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }

  @Get('verify')
  async verify(
    @Headers('authorization') authHeader: string,
    @Res() res: Response
  ) {
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header missing');
    }
    const result = await this.authService.verifyToken(authHeader);
    if (!result.isValid) {
      throw new UnauthorizedException('Invalid or expired token');
    }
    // Set headers that nginx expects
    res.setHeader('X-User-ID', result.userId || '');
    res.setHeader('X-User-Role', result.role || '');
    res.setHeader('X-User-Type', result.type || '');

    return res.status(200).json({
      success: true,
      role: result.role,
      userType: result.type,
      userId: result.userId
    });
  }
}