import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateUserMobileDto {
  @IsNotEmpty()
  @IsString()
  @Matches(/^\+\d{6,15}$/, {
    message:
      'Mobile number must start with a "+" and contain only digits (e.g., +94712345678)',
  })
  mobile_number: string;
}
