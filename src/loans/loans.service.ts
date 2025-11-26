import { Injectable, NotFoundException } from '@nestjs/common';
import { Loan, LoanType, LoanStatus } from './loan.entity';
import { CreateLoanDto } from './dto/create-loan.dto';

@Injectable()
export class LoansService {
  private loans: Loan[] = [
    new Loan({
      id: 1,
      userId: 1,
      loanType: LoanType.PERSONAL,
      amount: 10000.0,
      interestRate: 8.5,
      termMonths: 24,
      monthlyPayment: 456.78,
      status: LoanStatus.ACTIVE,
      applicationDate: '2023-06-01',
      approvalDate: '2023-06-05',
      disbursementDate: '2023-06-10',
      outstandingBalance: 7500.0,
      purpose: 'Home renovation',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Loan({
      id: 2,
      userId: 1,
      loanType: LoanType.AUTO,
      amount: 25000.0,
      interestRate: 5.9,
      termMonths: 60,
      monthlyPayment: 483.15,
      status: LoanStatus.ACTIVE,
      applicationDate: '2023-08-15',
      approvalDate: '2023-08-20',
      disbursementDate: '2023-08-25',
      outstandingBalance: 22000.0,
      purpose: 'Vehicle purchase',
      collateral: '2023 Honda Accord',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Loan({
      id: 3,
      userId: 2,
      loanType: LoanType.MORTGAGE,
      amount: 350000.0,
      interestRate: 4.5,
      termMonths: 360,
      monthlyPayment: 1773.40,
      status: LoanStatus.PENDING,
      applicationDate: '2024-01-10',
      outstandingBalance: 350000.0,
      purpose: 'Home purchase',
      collateral: '123 Main St, Property',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  ];
  private idCounter = 4;

  private calculateMonthlyPayment(principal: number, rate: number, months: number): number {
    const monthlyRate = rate / 100 / 12;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
           (Math.pow(1 + monthlyRate, months) - 1);
  }

  private getInterestRate(loanType: LoanType): number {
    const rates: Record<LoanType, number> = {
      [LoanType.PERSONAL]: 8.5,
      [LoanType.MORTGAGE]: 4.5,
      [LoanType.AUTO]: 5.9,
      [LoanType.BUSINESS]: 7.0,
      [LoanType.STUDENT]: 4.0,
    };
    return rates[loanType];
  }

  findAll(): Loan[] {
    return this.loans;
  }

  findOne(id: number): Loan {
    const loan = this.loans.find((l) => l.id === id);
    if (!loan) throw new NotFoundException(`Loan ${id} not found`);
    return loan;
  }

  findByUserId(userId: number): Loan[] {
    return this.loans.filter((l) => l.userId === userId);
  }

  create(dto: CreateLoanDto): Loan {
    const interestRate = this.getInterestRate(dto.loanType);
    const monthlyPayment = this.calculateMonthlyPayment(dto.amount, interestRate, dto.termMonths);

    const loan = new Loan({
      id: this.idCounter++,
      userId: dto.userId,
      loanType: dto.loanType,
      amount: dto.amount,
      interestRate,
      termMonths: dto.termMonths,
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      status: LoanStatus.PENDING,
      applicationDate: new Date().toISOString().split('T')[0],
      outstandingBalance: dto.amount,
      purpose: dto.purpose,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    this.loans.push(loan);
    return loan;
  }

  updateStatus(id: number, status: LoanStatus): Loan {
    const loan = this.findOne(id);
    loan.status = status;
    loan.updatedAt = new Date().toISOString();

    if (status === LoanStatus.APPROVED) {
      loan.approvalDate = new Date().toISOString().split('T')[0];
    } else if (status === LoanStatus.ACTIVE && !loan.disbursementDate) {
      loan.disbursementDate = new Date().toISOString().split('T')[0];
    }
    return loan;
  }

  makePayment(id: number, amount: number): Loan {
    const loan = this.findOne(id);
    loan.outstandingBalance = Math.max(0, loan.outstandingBalance - amount);
    loan.updatedAt = new Date().toISOString();

    if (loan.outstandingBalance === 0) {
      loan.status = LoanStatus.PAID_OFF;
    }
    return loan;
  }
}
