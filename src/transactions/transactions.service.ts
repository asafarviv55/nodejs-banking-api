import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { Transaction, TransactionType, TransactionStatus } from './transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { AccountsService } from '../accounts/accounts.service';

@Injectable()
export class TransactionsService {
  private transactions: Transaction[] = [
    new Transaction({
      id: 1,
      accountId: 1,
      transactionType: TransactionType.DEPOSIT,
      amount: 1000.0,
      currency: 'USD',
      description: 'Initial deposit',
      status: TransactionStatus.COMPLETED,
      transactionDate: '2024-01-15T10:30:00Z',
      balanceAfter: 5000.0,
      category: 'Deposit',
      createdAt: new Date().toISOString(),
    }),
    new Transaction({
      id: 2,
      accountId: 1,
      transactionType: TransactionType.WITHDRAWAL,
      amount: 200.0,
      currency: 'USD',
      description: 'ATM withdrawal',
      status: TransactionStatus.COMPLETED,
      transactionDate: '2024-01-16T14:20:00Z',
      balanceAfter: 4800.0,
      category: 'ATM',
      merchantName: 'ATM Downtown',
      merchantLocation: 'New York, NY',
      createdAt: new Date().toISOString(),
    }),
    new Transaction({
      id: 3,
      accountId: 1,
      transactionType: TransactionType.PAYMENT,
      amount: 150.0,
      currency: 'USD',
      description: 'Grocery shopping',
      status: TransactionStatus.COMPLETED,
      transactionDate: '2024-01-17T09:45:00Z',
      balanceAfter: 4650.0,
      category: 'Shopping',
      merchantName: 'Whole Foods',
      merchantLocation: 'Manhattan, NY',
      createdAt: new Date().toISOString(),
    }),
  ];
  private idCounter = 4;

  constructor(
    @Inject(forwardRef(() => AccountsService))
    private readonly accountsService: AccountsService,
  ) {}

  findAll(): Transaction[] {
    return this.transactions;
  }

  findOne(id: number): Transaction {
    const transaction = this.transactions.find((t) => t.id === id);
    if (!transaction) throw new NotFoundException(`Transaction ${id} not found`);
    return transaction;
  }

  findByAccountId(accountId: number): Transaction[] {
    return this.transactions.filter((t) => t.accountId === accountId);
  }

  findByDateRange(accountId: number, startDate: string, endDate: string): Transaction[] {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return this.transactions.filter((t) => {
      const txDate = new Date(t.transactionDate);
      return t.accountId === accountId && txDate >= start && txDate <= end;
    });
  }

  create(dto: CreateTransactionDto): Transaction {
    const account = this.accountsService.findOne(dto.accountId);
    let balanceChange = dto.amount;

    if (dto.transactionType === TransactionType.WITHDRAWAL ||
        dto.transactionType === TransactionType.PAYMENT ||
        dto.transactionType === TransactionType.FEE) {
      balanceChange = -dto.amount;
    }

    const newBalance = account.balance + balanceChange;
    this.accountsService.updateBalance(dto.accountId, balanceChange);

    const transaction = new Transaction({
      id: this.idCounter++,
      accountId: dto.accountId,
      transactionType: dto.transactionType,
      amount: dto.amount,
      currency: account.currency,
      description: dto.description,
      status: TransactionStatus.COMPLETED,
      transactionDate: new Date().toISOString(),
      balanceAfter: newBalance,
      category: dto.category,
      merchantName: dto.merchantName,
      createdAt: new Date().toISOString(),
    });
    this.transactions.push(transaction);
    return transaction;
  }
}
