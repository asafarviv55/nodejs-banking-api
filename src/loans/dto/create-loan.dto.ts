import { IsNumber, IsEnum, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { LoanType } from '../loan.entity';

export class CreateLoanDto {
  @ApiProperty()
  @IsNumber()
  userId: number;

  @ApiProperty({ enum: LoanType })
  @IsEnum(LoanType)
  loanType: LoanType;

  @ApiProperty()
  @IsNumber()
  @Min(1000)
  amount: number;

  @ApiProperty()
  @IsNumber()
  @Min(6)
  termMonths: number;

  @ApiProperty()
  @IsString()
  purpose: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  annualIncome: number;

  @ApiProperty()
  @IsString()
  employmentStatus: string;
}
