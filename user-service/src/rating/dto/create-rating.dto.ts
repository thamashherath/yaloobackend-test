import { IsInt, Min, Max, IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateRatingDto {
  @IsNotEmpty()
  @IsString()
  @Matches(/^\+\d{6,15}$/, {
  message:
    'Mobile number must start with a "+" and contain only digits (e.g., +94712345678)',
  })
  user_mobile: string;

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;
}
