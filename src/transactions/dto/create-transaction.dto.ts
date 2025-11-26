import { IsNumber, IsEnum, IsString, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TransactionType } from '../transaction.entity';

export class CreateTransactionDto {
  @ApiProperty()
  @IsNumber()
  accountId: number;

  @ApiProperty({ enum: TransactionType })
  @IsEnum(TransactionType)
  transactionType: TransactionType;

  @ApiProperty()
  @IsNumber()
  @Min(0.01)
  amount: number;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  merchantName?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  category?: string;
}
