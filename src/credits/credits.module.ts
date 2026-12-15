import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreditTransaction } from './infrastructure/persistence/credit-transaction.entity.js';
import { CreditTransactionTypeOrmRepository } from './infrastructure/persistence/credit-transaction.typeorm.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([CreditTransaction])],
  providers: [CreditTransactionTypeOrmRepository],
})
export class CreditsModule {}