import { requiredId, requiredText } from '../../shared/constraints.js';

export interface CreateWorkerSpecialtyProps {
  id: string;
  workerProfileId: string;
  categoryId: string;
  specialtyName: string;
}

export class WorkerSpecialty {
  private constructor(
    readonly id: string,
    readonly workerProfileId: string,
    readonly categoryId: string,
    readonly specialtyName: string,
  ) {}

  static create(props: CreateWorkerSpecialtyProps): WorkerSpecialty {
    return new WorkerSpecialty(
      requiredId(props.id, 'id'),
      requiredId(props.workerProfileId, 'workerProfileId'),
      requiredId(props.categoryId, 'categoryId'),
      requiredText(props.specialtyName, 'specialtyName', 100),
    );
  }
}
