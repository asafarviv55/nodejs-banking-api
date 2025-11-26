import { IsNumber, IsEnum, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AccountType } from '../account.entity';

export class CreateAccountDto {
  @ApiProperty()
  @IsNumber()
  userId: number;

  @ApiProperty({ enum: AccountType })
  @IsEnum(AccountType)
  accountType: AccountType;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  initialDeposit: number;

  @ApiProperty()
  @IsString()
  currency: string;
}
