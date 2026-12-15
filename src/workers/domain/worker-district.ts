import { requiredId, requiredText } from '../../shared/constraints.js';

export interface CreateWorkerDistrictProps {
  id: string;
  workerProfileId: string;
  district: string;
}

export class WorkerDistrict {
  private constructor(
    readonly id: string,
    readonly workerProfileId: string,
    readonly district: string,
  ) {}

  static create(props: CreateWorkerDistrictProps): WorkerDistrict {
    return new WorkerDistrict(
      requiredId(props.id, 'id'),
      requiredId(props.workerProfileId, 'workerProfileId'),
      requiredText(props.district, 'district', 100),
    );
  }
}
