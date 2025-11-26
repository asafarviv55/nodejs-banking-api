import { Injectable, NotFoundException } from '@nestjs/common';
import { Account, AccountType, AccountStatus } from './account.entity';
import { CreateAccountDto } from './dto/create-account.dto';

@Injectable()
export class AccountsService {
  private accounts: Account[] = [
    new Account({
      id: 1,
      userId: 1,
      accountNumber: 'ACC-100001',
      accountType: AccountType.CHECKING,
      balance: 5000.0,
      currency: 'USD',
      status: AccountStatus.ACTIVE,
      openedDate: '2023-01-15',
      interestRate: 0.5,
      overdraftLimit: 500,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Account({
      id: 2,
      userId: 1,
      accountNumber: 'ACC-100002',
      accountType: AccountType.SAVINGS,
      balance: 15000.0,
      currency: 'USD',
      status: AccountStatus.ACTIVE,
      openedDate: '2023-02-20',
      interestRate: 2.5,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Account({
      id: 3,
      userId: 2,
      accountNumber: 'ACC-100003',
      accountType: AccountType.BUSINESS,
      balance: 50000.0,
      currency: 'USD',
      status: AccountStatus.ACTIVE,
      openedDate: '2023-03-10',
      interestRate: 1.0,
      overdraftLimit: 5000,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  ];
  private idCounter = 4;

  private generateAccountNumber(): string {
    return `ACC-${100000 + this.idCounter}`;
  }

  findAll(): Account[] {
    return this.accounts;
  }

  findOne(id: number): Account {
    const account = this.accounts.find((a) => a.id === id);
    if (!account) throw new NotFoundException(`Account ${id} not found`);
    return account;
  }

  findByUserId(userId: number): Account[] {
    return this.accounts.filter((a) => a.userId === userId);
  }

  create(dto: CreateAccountDto): Account {
    const account = new Account({
      id: this.idCounter++,
      userId: dto.userId,
      accountNumber: this.generateAccountNumber(),
      accountType: dto.accountType,
      balance: dto.initialDeposit,
      currency: dto.currency,
      status: AccountStatus.ACTIVE,
      openedDate: new Date().toISOString().split('T')[0],
      interestRate: dto.accountType === AccountType.SAVINGS ? 2.5 : 0.5,
      overdraftLimit: dto.accountType === AccountType.CHECKING ? 500 : 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    this.accounts.push(account);
    return account;
  }

  updateStatus(id: number, status: AccountStatus): Account {
    const account = this.findOne(id);
    account.status = status;
    account.updatedAt = new Date().toISOString();
    if (status === AccountStatus.CLOSED) {
      account.closedDate = new Date().toISOString().split('T')[0];
    }
    return account;
  }

  remove(id: number): void {
    const index = this.accounts.findIndex((a) => a.id === id);
    if (index === -1) throw new NotFoundException(`Account ${id} not found`);
    this.accounts.splice(index, 1);
  }

  updateBalance(id: number, amount: number): Account {
    const account = this.findOne(id);
    account.balance += amount;
    account.updatedAt = new Date().toISOString();
    return account;
  }
}
