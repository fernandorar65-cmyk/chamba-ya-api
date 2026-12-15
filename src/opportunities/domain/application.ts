import {
  nonNegativeInt,
  optionalDecimal,
  optionalLongText,
  requiredId,
  requiredText,
} from '../../shared/constraints.js';

export interface CreateApplicationProps {
  id: string;
  opportunityId: string;
  workerId: string;
  clientId: string;
  message?: string | null;
  proposedPrice?: string | null;
  status?: string;
  creditsUsed?: number;
  createdAt?: Date;
}

export class Application {
  private constructor(
    readonly id: string,
    readonly opportunityId: string,
    readonly workerId: string,
    readonly clientId: string,
    readonly message: string | null,
    readonly proposedPrice: string | null,
    readonly status: string,
    readonly creditsUsed: number,
    readonly createdAt: Date,
  ) {}

  static create(props: CreateApplicationProps): Application {
    return new Application(
      requiredId(props.id, 'id'),
      requiredId(props.opportunityId, 'opportunityId'),
      requiredId(props.workerId, 'workerId'),
      requiredId(props.clientId, 'clientId'),
      optionalLongText(props.message),
      optionalDecimal(props.proposedPrice, 'proposedPrice', 10),
      requiredText(props.status ?? 'pending', 'status', 20),
      nonNegativeInt(props.creditsUsed ?? 0, 'creditsUsed'),
      props.createdAt ?? new Date(),
    );
  }
}
