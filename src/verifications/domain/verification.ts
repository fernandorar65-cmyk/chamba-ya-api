import { optionalText, requiredId, requiredText } from '../../shared/constraints.js';

export interface CreateVerificationProps {
  id: string;
  userId: string;
  documentType?: string;
  documentNumber?: string | null;
  documentPhotoUrl?: string | null;
  selfieUrl?: string | null;
  status?: string;
  reviewedAt?: Date | null;
  reviewedBy?: string | null;
}

export class Verification {
  private constructor(
    readonly id: string,
    readonly userId: string,
    readonly documentType: string,
    readonly documentNumber: string | null,
    readonly documentPhotoUrl: string | null,
    readonly selfieUrl: string | null,
    readonly status: string,
    readonly reviewedAt: Date | null,
    readonly reviewedBy: string | null,
  ) {}

  static create(props: CreateVerificationProps): Verification {
    return new Verification(
      requiredId(props.id, 'id'),
      requiredId(props.userId, 'userId'),
      requiredText(props.documentType ?? 'DNI', 'documentType', 20),
      optionalText(props.documentNumber, 'documentNumber', 20),
      optionalText(props.documentPhotoUrl, 'documentPhotoUrl', 500),
      optionalText(props.selfieUrl, 'selfieUrl', 500),
      requiredText(props.status ?? 'pending', 'status', 20),
      props.reviewedAt ?? null,
      props.reviewedBy == null ? null : requiredId(props.reviewedBy, 'reviewedBy'),
    );
  }
}
