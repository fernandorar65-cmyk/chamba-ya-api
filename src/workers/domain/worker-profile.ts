import {
  nonNegativeInt,
  optionalDecimal,
  optionalLongText,
  optionalNonNegativeInt,
  requiredId,
  requiredText,
} from '../../shared/constraints.js';

export interface CreateWorkerProfileProps {
  id: string;
  userId: string;
  bio?: string | null;
  experienceYears?: number | null;
  availability?: string;
  priceReference?: string | null;
  ratingAverage?: string;
  ratingCount?: number;
  credits?: number;
  isFeatured?: boolean;
  createdAt?: Date;
}

export class WorkerProfile {
  private constructor(
    readonly id: string,
    readonly userId: string,
    readonly bio: string | null,
    readonly experienceYears: number | null,
    readonly availability: string,
    readonly priceReference: string | null,
    readonly ratingAverage: string,
    readonly ratingCount: number,
    readonly credits: number,
    readonly isFeatured: boolean,
    readonly createdAt: Date,
  ) {}

  static create(props: CreateWorkerProfileProps): WorkerProfile {
    return new WorkerProfile(
      requiredId(props.id, 'id'),
      requiredId(props.userId, 'userId'),
      optionalLongText(props.bio),
      optionalNonNegativeInt(props.experienceYears, 'experienceYears'),
      requiredText(props.availability ?? 'available', 'availability', 20),
      optionalDecimal(props.priceReference, 'priceReference', 10),
      optionalDecimal(props.ratingAverage ?? '0.00', 'ratingAverage', 3) ?? '0.00',
      nonNegativeInt(props.ratingCount ?? 0, 'ratingCount'),
      nonNegativeInt(props.credits ?? 0, 'credits'),
      props.isFeatured ?? false,
      props.createdAt ?? new Date(),
    );
  }
}
