import { Controller, Get, Post, Put, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { LoansService } from './loans.service';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanStatusDto } from './dto/update-loan-status.dto';
import { MakePaymentDto } from './dto/make-payment.dto';
import { ApiResponse } from '../common/api-response';
import { Loan } from './loan.entity';

@ApiTags('loans')
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get('list')
  @ApiOperation({ summary: 'Get all loans' })
  findAll(): ApiResponse<Loan[]> {
    return ApiResponse.success(this.loansService.findAll());
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get loans by user ID' })
  findByUserId(@Param('userId', ParseIntPipe) userId: number): ApiResponse<Loan[]> {
    return ApiResponse.success(this.loansService.findByUserId(userId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get loan by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): ApiResponse<Loan> {
    return ApiResponse.success(this.loansService.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Apply for a new loan' })
  create(@Body() dto: CreateLoanDto): ApiResponse<Loan> {
    return ApiResponse.success(this.loansService.create(dto));
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update loan status' })
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLoanStatusDto): ApiResponse<Loan> {
    return ApiResponse.success(this.loansService.updateStatus(id, dto.status));
  }

  @Post(':id/payment')
  @ApiOperation({ summary: 'Make a loan payment' })
  makePayment(@Param('id', ParseIntPipe) id: number, @Body() dto: MakePaymentDto): ApiResponse<Loan> {
    return ApiResponse.success(this.loansService.makePayment(id, dto.amount));
  }
}
