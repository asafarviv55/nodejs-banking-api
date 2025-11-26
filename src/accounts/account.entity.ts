export enum AccountType {
  CHECKING = 'CHECKING',
  SAVINGS = 'SAVINGS',
  BUSINESS = 'BUSINESS',
  MONEY_MARKET = 'MONEY_MARKET',
}

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  FROZEN = 'FROZEN',
  CLOSED = 'CLOSED',
}

export class Account {
  id: number;
  userId: number;
  accountNumber: string;
  accountType: AccountType;
  balance: number;
  currency: string;
  status: AccountStatus;
  openedDate: string;
  closedDate?: string;
  interestRate?: number;
  overdraftLimit?: number;
  createdAt: string;
  updatedAt: string;

  constructor(partial: Partial<Account>) {
    Object.assign(this, partial);
  }
}
