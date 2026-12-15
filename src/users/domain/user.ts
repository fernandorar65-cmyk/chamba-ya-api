import { optionalText, requiredId, requiredText } from '../../shared/constraints.js';

export interface CreateUserProps {
  id: string;
  phone: string;
  name: string;
  email?: string | null;
  photoUrl?: string | null;
  district?: string | null;
  isVerified?: boolean;
  status?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User {
  private constructor(
    readonly id: string,
    readonly phone: string,
    readonly name: string,
    readonly email: string | null,
    readonly photoUrl: string | null,
    readonly district: string | null,
    readonly isVerified: boolean,
    readonly status: string,
    readonly createdAt: Date,
    readonly updatedAt: Date,
  ) {}

  static create(props: CreateUserProps): User {
    const createdAt = props.createdAt ?? new Date();
    return new User(
      requiredId(props.id, 'id'),
      requiredText(props.phone, 'phone', 15),
      requiredText(props.name, 'name', 150),
      optionalText(props.email, 'email', 255),
      optionalText(props.photoUrl, 'photoUrl', 500),
      optionalText(props.district, 'district', 100),
      props.isVerified ?? false,
      requiredText(props.status ?? 'active', 'status', 20),
      createdAt,
      props.updatedAt ?? createdAt,
    );
  }
}
