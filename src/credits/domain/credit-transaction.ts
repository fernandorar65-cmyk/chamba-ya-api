import { DomainError } from '../../shared/domain/domain-exception.js';
import { requiredId } from '../../shared/constraints.js';

export interface CreateCreditTransactionProps {
  id: string;
  workerProfileId: string;
  amount: number;
  createdAt?: Date;
}

export class CreditTransaction {
  private constructor(
    readonly id: string,
    readonly workerProfileId: string,
    readonly amount: number,
    readonly createdAt: Date,
  ) {}

  static create(props: CreateCreditTransactionProps): CreditTransaction {
    if (!Number.isInteger(props.amount) || props.amount === 0) {
      throw new DomainError('amount must be a non-zero integer');
    }
    return new CreditTransaction(
      requiredId(props.id, 'id'),
      requiredId(props.workerProfileId, 'workerProfileId'),
      props.amount,
      props.createdAt ?? new Date(),
    );
  }
}
