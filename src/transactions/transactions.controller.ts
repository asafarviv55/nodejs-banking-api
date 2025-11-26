import { Controller, Get, Post, Body, Param, Query, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { ApiResponse } from '../common/api-response';
import { Transaction } from './transaction.entity';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get('list')
  @ApiOperation({ summary: 'Get all transactions' })
  findAll(): ApiResponse<Transaction[]> {
    return ApiResponse.success(this.transactionsService.findAll());
  }

  @Get('account/:accountId')
  @ApiOperation({ summary: 'Get transactions by account ID' })
  findByAccountId(@Param('accountId', ParseIntPipe) accountId: number): ApiResponse<Transaction[]> {
    return ApiResponse.success(this.transactionsService.findByAccountId(accountId));
  }

  @Get('account/:accountId/range')
  @ApiOperation({ summary: 'Get transactions by date range' })
  @ApiQuery({ name: 'startDate', required: true })
  @ApiQuery({ name: 'endDate', required: true })
  findByDateRange(
    @Param('accountId', ParseIntPipe) accountId: number,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ): ApiResponse<Transaction[]> {
    return ApiResponse.success(this.transactionsService.findByDateRange(accountId, startDate, endDate));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get transaction by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): ApiResponse<Transaction> {
    return ApiResponse.success(this.transactionsService.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create a new transaction' })
  create(@Body() dto: CreateTransactionDto): ApiResponse<Transaction> {
    return ApiResponse.success(this.transactionsService.create(dto));
  }
}
