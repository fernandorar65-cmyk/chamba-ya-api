import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { User } from './user.entity.js';

@Injectable()
export class UserTypeOrmRepository extends TypeOrmRepository<User> {
  constructor(@InjectRepository(User) users: Repository<User>) {
    super(users);
  }
}
