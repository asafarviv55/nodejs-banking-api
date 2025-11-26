import { Controller, Get, Post, Put, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CreditCardsService } from './credit-cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { CardPaymentDto } from './dto/card-payment.dto';
import { ApiResponse } from '../common/api-response';
import { CreditCard } from './credit-card.entity';

@ApiTags('credit-cards')
@Controller('credit-cards')
export class CreditCardsController {
  constructor(private readonly creditCardsService: CreditCardsService) {}

  @Get('list')
  @ApiOperation({ summary: 'Get all credit cards' })
  findAll(): ApiResponse<CreditCard[]> {
    return ApiResponse.success(this.creditCardsService.findAll());
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get credit cards by user ID' })
  findByUserId(@Param('userId', ParseIntPipe) userId: number): ApiResponse<CreditCard[]> {
    return ApiResponse.success(this.creditCardsService.findByUserId(userId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get credit card by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): ApiResponse<CreditCard> {
    return ApiResponse.success(this.creditCardsService.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Apply for a new credit card' })
  create(@Body() dto: CreateCardDto): ApiResponse<CreditCard> {
    return ApiResponse.success(this.creditCardsService.create(dto));
  }

  @Put(':id/block')
  @ApiOperation({ summary: 'Block a credit card' })
  blockCard(@Param('id', ParseIntPipe) id: number): ApiResponse<CreditCard> {
    return ApiResponse.success(this.creditCardsService.blockCard(id));
  }

  @Put(':id/activate')
  @ApiOperation({ summary: 'Activate a credit card' })
  activateCard(@Param('id', ParseIntPipe) id: number): ApiResponse<CreditCard> {
    return ApiResponse.success(this.creditCardsService.activateCard(id));
  }

  @Post(':id/payment')
  @ApiOperation({ summary: 'Make a credit card payment' })
  makePayment(@Param('id', ParseIntPipe) id: number, @Body() dto: CardPaymentDto): ApiResponse<CreditCard> {
    return ApiResponse.success(this.creditCardsService.makePayment(id, dto.amount));
  }
}
