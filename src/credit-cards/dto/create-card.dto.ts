import { IsNumber, IsEnum, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CardType } from '../credit-card.entity';

export class CreateCardDto {
  @ApiProperty()
  @IsNumber()
  userId: number;

  @ApiProperty({ enum: CardType })
  @IsEnum(CardType)
  cardType: CardType;

  @ApiProperty()
  @IsNumber()
  @Min(500)
  creditLimit: number;

  @ApiProperty()
  @IsString()
  cardHolderName: string;
}
