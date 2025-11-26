import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AccountsModule } from './accounts/accounts.module';
import { TransactionsModule } from './transactions/transactions.module';
import { LoansModule } from './loans/loans.module';
import { CreditCardsModule } from './credit-cards/credit-cards.module';
import { BranchesModule } from './branches/branches.module';

@Module({
  imports: [
    UsersModule,
    AccountsModule,
    TransactionsModule,
    LoansModule,
    CreditCardsModule,
    BranchesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
