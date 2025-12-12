import { IsOptional, IsString, IsEmail, Matches } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  mobile_number: string;

  @IsOptional()
  @IsString()
  first_name?: string;

  @IsOptional()
  @IsString()
  last_name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{2}-\d{2}$/, {
    message: 'DOB must be in MM-DD format',
  })
  dob?: string;

  @IsOptional()
  @IsString()
  // @Matches(
  //   /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[!@#\$&*~]).{8,}$/,
  //   {
  //     message:
  //       'Password must be at least 8 characters, include uppercase, lowercase, number and special character.',
  //   },
  // )
  @Matches(/^\d{4}$/, {
    message: 'PIN must be exactly 4 digits.',
  })
  password?: string;
}
