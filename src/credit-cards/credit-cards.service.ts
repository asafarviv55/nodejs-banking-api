import { Injectable, NotFoundException } from '@nestjs/common';
import { CreditCard, CardType, CardStatus } from './credit-card.entity';
import { CreateCardDto } from './dto/create-card.dto';

@Injectable()
export class CreditCardsService {
  private cards: CreditCard[] = [
    new CreditCard({
      id: 1,
      userId: 1,
      cardNumber: '4532****1234',
      cardHolderName: 'JOHN DOE',
      cardType: CardType.VISA,
      expiryDate: '12/2026',
      cvv: '***',
      creditLimit: 5000.0,
      availableCredit: 3500.0,
      currentBalance: 1500.0,
      minimumPayment: 50.0,
      status: CardStatus.ACTIVE,
      issueDate: '2023-01-15',
      lastPaymentDate: '2024-01-01',
      annualFee: 95.0,
      interestRate: 18.9,
      rewardsPoints: 2500,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new CreditCard({
      id: 2,
      userId: 1,
      cardNumber: '5425****5678',
      cardHolderName: 'JOHN DOE',
      cardType: CardType.MASTERCARD,
      expiryDate: '06/2027',
      cvv: '***',
      creditLimit: 10000.0,
      availableCredit: 8000.0,
      currentBalance: 2000.0,
      minimumPayment: 75.0,
      status: CardStatus.ACTIVE,
      issueDate: '2023-06-20',
      lastPaymentDate: '2024-01-05',
      annualFee: 150.0,
      interestRate: 15.9,
      rewardsPoints: 5000,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new CreditCard({
      id: 3,
      userId: 2,
      cardNumber: '3782****9012',
      cardHolderName: 'JANE SMITH',
      cardType: CardType.AMEX,
      expiryDate: '09/2026',
      cvv: '****',
      creditLimit: 15000.0,
      availableCredit: 14000.0,
      currentBalance: 1000.0,
      minimumPayment: 35.0,
      status: CardStatus.ACTIVE,
      issueDate: '2023-09-10',
      annualFee: 250.0,
      interestRate: 21.9,
      rewardsPoints: 10000,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  ];
  private idCounter = 4;

  private generateCardNumber(cardType: CardType): string {
    const prefixes: Record<CardType, string> = {
      [CardType.VISA]: '4532',
      [CardType.MASTERCARD]: '5425',
      [CardType.AMEX]: '3782',
      [CardType.DISCOVER]: '6011',
    };
    const suffix = Math.floor(1000 + Math.random() * 9000);
    return `${prefixes[cardType]}****${suffix}`;
  }

  private getExpiryDate(): string {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 3);
    return `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
  }

  private getAnnualFee(cardType: CardType): number {
    const fees: Record<CardType, number> = {
      [CardType.VISA]: 95,
      [CardType.MASTERCARD]: 150,
      [CardType.AMEX]: 250,
      [CardType.DISCOVER]: 0,
    };
    return fees[cardType];
  }

  private getInterestRate(cardType: CardType): number {
    const rates: Record<CardType, number> = {
      [CardType.VISA]: 18.9,
      [CardType.MASTERCARD]: 15.9,
      [CardType.AMEX]: 21.9,
      [CardType.DISCOVER]: 16.9,
    };
    return rates[cardType];
  }

  findAll(): CreditCard[] {
    return this.cards;
  }

  findOne(id: number): CreditCard {
    const card = this.cards.find((c) => c.id === id);
    if (!card) throw new NotFoundException(`Credit card ${id} not found`);
    return card;
  }

  findByUserId(userId: number): CreditCard[] {
    return this.cards.filter((c) => c.userId === userId);
  }

  create(dto: CreateCardDto): CreditCard {
    const card = new CreditCard({
      id: this.idCounter++,
      userId: dto.userId,
      cardNumber: this.generateCardNumber(dto.cardType),
      cardHolderName: dto.cardHolderName.toUpperCase(),
      cardType: dto.cardType,
      expiryDate: this.getExpiryDate(),
      cvv: dto.cardType === CardType.AMEX ? '****' : '***',
      creditLimit: dto.creditLimit,
      availableCredit: dto.creditLimit,
      currentBalance: 0,
      minimumPayment: 0,
      status: CardStatus.ACTIVE,
      issueDate: new Date().toISOString().split('T')[0],
      annualFee: this.getAnnualFee(dto.cardType),
      interestRate: this.getInterestRate(dto.cardType),
      rewardsPoints: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    this.cards.push(card);
    return card;
  }

  blockCard(id: number): CreditCard {
    const card = this.findOne(id);
    card.status = CardStatus.BLOCKED;
    card.updatedAt = new Date().toISOString();
    return card;
  }

  activateCard(id: number): CreditCard {
    const card = this.findOne(id);
    card.status = CardStatus.ACTIVE;
    card.updatedAt = new Date().toISOString();
    return card;
  }

  makePayment(id: number, amount: number): CreditCard {
    const card = this.findOne(id);
    card.currentBalance = Math.max(0, card.currentBalance - amount);
    card.availableCredit = card.creditLimit - card.currentBalance;
    card.lastPaymentDate = new Date().toISOString().split('T')[0];
    card.minimumPayment = Math.max(0, card.currentBalance * 0.02);
    card.rewardsPoints += Math.floor(amount);
    card.updatedAt = new Date().toISOString();
    return card;
  }
}
