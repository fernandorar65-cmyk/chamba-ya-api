import {
  nonNegativeInt,
  optionalDecimal,
  optionalLongText,
  optionalText,
  positiveInt,
  requiredId,
  requiredText,
} from '../../shared/constraints.js';

export interface CreateOpportunityProps {
  id: string;
  clientId: string;
  title: string;
  description?: string | null;
  categoryId?: string | null;
  specialty?: string | null;
  workersNeeded?: number;
  district: string;
  workDate?: Date | null;
  workTime?: string | null;
  duration?: string | null;
  budgetReference?: string | null;
  status?: string;
  applicationsCount?: number;
  createdAt?: Date;
}

export class Opportunity {
  private constructor(
    readonly id: string,
    readonly clientId: string,
    readonly title: string,
    readonly description: string | null,
    readonly categoryId: string | null,
    readonly specialty: string | null,
    readonly workersNeeded: number,
    readonly district: string,
    readonly workDate: Date | null,
    readonly workTime: string | null,
    readonly duration: string | null,
    readonly budgetReference: string | null,
    readonly status: string,
    readonly applicationsCount: number,
    readonly createdAt: Date,
  ) {}

  static create(props: CreateOpportunityProps): Opportunity {
    return new Opportunity(
      requiredId(props.id, 'id'),
      requiredId(props.clientId, 'clientId'),
      requiredText(props.title, 'title', 200),
      optionalLongText(props.description),
      props.categoryId == null ? null : requiredId(props.categoryId, 'categoryId'),
      optionalText(props.specialty, 'specialty', 100),
      positiveInt(props.workersNeeded ?? 1, 'workersNeeded'),
      requiredText(props.district, 'district', 100),
      props.workDate ?? null,
      optionalText(props.workTime, 'workTime', 50),
      optionalText(props.duration, 'duration', 50),
      optionalDecimal(props.budgetReference, 'budgetReference', 10),
      requiredText(props.status ?? 'open', 'status', 20),
      nonNegativeInt(props.applicationsCount ?? 0, 'applicationsCount'),
      props.createdAt ?? new Date(),
    );
  }
}
