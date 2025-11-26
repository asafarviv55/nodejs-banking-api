import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { ApiResponse } from '../common/api-response';
import { Account } from './account.entity';

@ApiTags('accounts')
@Controller('accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get('list')
  @ApiOperation({ summary: 'Get all accounts' })
  findAll(): ApiResponse<Account[]> {
    return ApiResponse.success(this.accountsService.findAll());
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get accounts by user ID' })
  findByUserId(@Param('userId', ParseIntPipe) userId: number): ApiResponse<Account[]> {
    return ApiResponse.success(this.accountsService.findByUserId(userId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get account by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): ApiResponse<Account> {
    return ApiResponse.success(this.accountsService.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create a new account' })
  create(@Body() dto: CreateAccountDto): ApiResponse<Account> {
    return ApiResponse.success(this.accountsService.create(dto));
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update account status' })
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateStatusDto): ApiResponse<Account> {
    return ApiResponse.success(this.accountsService.updateStatus(id, dto.status));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an account' })
  remove(@Param('id', ParseIntPipe) id: number): { success: boolean; message: string } {
    this.accountsService.remove(id);
    return { success: true, message: 'Account deleted successfully' };
  }
}
