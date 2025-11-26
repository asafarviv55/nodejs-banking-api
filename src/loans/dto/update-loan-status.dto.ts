import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { LoanStatus } from '../loan.entity';

export class UpdateLoanStatusDto {
  @ApiProperty({ enum: LoanStatus })
  @IsEnum(LoanStatus)
  status: LoanStatus;
}
