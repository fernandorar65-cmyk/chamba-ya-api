import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { UserRole } from './user-role.entity.js';

@Injectable()
export class UserRoleTypeOrmRepository extends TypeOrmRepository<UserRole> {
  constructor(@InjectRepository(UserRole) userRoles: Repository<UserRole>) {
    super(userRoles);
  }
}
