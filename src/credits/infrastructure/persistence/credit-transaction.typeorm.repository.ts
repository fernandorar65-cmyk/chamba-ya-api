import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { CreditTransaction } from './credit-transaction.entity.js';

@Injectable()
export class CreditTransactionTypeOrmRepository extends TypeOrmRepository<CreditTransaction> {
  constructor(@InjectRepository(CreditTransaction) transactions: Repository<CreditTransaction>) {
    super(transactions);
  }
}
