import { Type } from 'class-transformer';
import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsIn,
  IsNumber,
  Matches,
} from 'class-validator';

export class CreateMerchantDto {
  @IsString()
  @IsNotEmpty()
  // @Matches(/^\d{4}[A-Z]{2}\d{6}$/, {
  //   message: 'brc_number must be in format YYYYXXNNNNNN (e.g., 2023AB123456)',
  // })
  brc_number: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  tagline: string;

  @IsString()
  description: string;

  @IsString()
  @IsNotEmpty()
  branch: string;

  @IsString()
  @IsNotEmpty()
  contact_number: string;

  @IsString()
  @IsNotEmpty()
  acc_number: string;

  @IsString()
  @IsNotEmpty()
  acc_owner: string;

  @IsString()
  @IsNotEmpty()
  acc_type: string;

  @IsString()
  @IsNotEmpty()
  bank_name: string;

  @IsString()
  @IsNotEmpty()
  bank_branch: string;

  @IsString()
  @IsNotEmpty()
  status: string;

  @IsString()
  @IsNotEmpty({ each: true })
  categories: string;

  @IsIn(['days', 'months', 'years'])
  valid_period_type: 'days' | 'months' | 'years';

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  valid_period_value: number;
}
