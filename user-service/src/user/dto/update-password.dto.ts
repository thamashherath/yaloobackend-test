import { IsOptional, IsString, Matches } from 'class-validator';

// export class UpdatePasswordDto {
//     mobile_number: string;
//     old_password: string;

//     @IsOptional()
//     @IsString()
//     @Matches(
//       /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[!@#\$&*~]).{8,}$/,
//       {
//         message:
//           'Password must be at least 8 characters, include uppercase, lowercase, number and special character.',
//       },
//     )
//     new_password: string;
// }
export class UpdatePasswordDto {
  mobile_number: string;
  old_password: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}$/, {
    message: 'PIN must be exactly 4 digits.',
  })
  new_password: string;
}
