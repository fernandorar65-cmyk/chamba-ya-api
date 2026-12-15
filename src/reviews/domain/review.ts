import { DomainError } from '../../shared/domain/domain-exception.js';
import { optionalLongText, requiredId } from '../../shared/constraints.js';

export interface CreateReviewProps {
  id: string;
  fromUserId: string;
  toUserId: string;
  opportunityId?: string | null;
  rating: number;
  comment?: string | null;
  createdAt?: Date;
}

export class Review {
  private constructor(
    readonly id: string,
    readonly fromUserId: string,
    readonly toUserId: string,
    readonly opportunityId: string | null,
    readonly rating: number,
    readonly comment: string | null,
    readonly createdAt: Date,
  ) {}

  static create(props: CreateReviewProps): Review {
    if (!Number.isInteger(props.rating) || props.rating < 1 || props.rating > 5) {
      throw new DomainError('rating must be an integer between 1 and 5');
    }
    return new Review(
      requiredId(props.id, 'id'),
      requiredId(props.fromUserId, 'fromUserId'),
      requiredId(props.toUserId, 'toUserId'),
      props.opportunityId == null ? null : requiredId(props.opportunityId, 'opportunityId'),
      props.rating,
      optionalLongText(props.comment),
      props.createdAt ?? new Date(),
    );
  }
}
