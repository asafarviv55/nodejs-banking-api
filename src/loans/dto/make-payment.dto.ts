import { IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MakePaymentDto {
  @ApiProperty()
  @IsNumber()
  @Min(0.01)
  amount: number;
}
