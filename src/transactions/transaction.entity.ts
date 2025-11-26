export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  TRANSFER = 'TRANSFER',
  PAYMENT = 'PAYMENT',
  FEE = 'FEE',
  INTEREST = 'INTEREST',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

export class Transaction {
  id: number;
  accountId: number;
  transactionType: TransactionType;
  amount: number;
  currency: string;
  description: string;
  status: TransactionStatus;
  transactionDate: string;
  balanceAfter: number;
  category?: string;
  merchantName?: string;
  merchantLocation?: string;
  createdAt: string;

  constructor(partial: Partial<Transaction>) {
    Object.assign(this, partial);
  }
}
