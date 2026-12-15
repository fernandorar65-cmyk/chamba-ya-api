import { DomainError } from '../../shared/domain/domain-exception.js';
import { requiredId } from '../../shared/constraints.js';

export const userRoleNames = ['client', 'worker'] as const;
export type UserRoleName = (typeof userRoleNames)[number];

export interface CreateUserRoleProps {
  id: string;
  userId: string;
  role: string;
}

export class UserRole {
  private constructor(
    readonly id: string,
    readonly userId: string,
    readonly role: UserRoleName,
  ) {}

  static create(props: CreateUserRoleProps): UserRole {
    if (props.role !== 'client' && props.role !== 'worker') {
      throw new DomainError('role must be client or worker');
    }
    return new UserRole(requiredId(props.id, 'id'), requiredId(props.userId, 'userId'), props.role);
  }
}
