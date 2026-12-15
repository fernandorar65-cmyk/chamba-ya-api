import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRole } from './infrastructure/persistence/user-role.entity.js';
import { UserRoleTypeOrmRepository } from './infrastructure/persistence/user-role.typeorm.repository.js';
import { User } from './infrastructure/persistence/user.entity.js';
import { UserTypeOrmRepository } from './infrastructure/persistence/user.typeorm.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([User, UserRole])],
  providers: [UserTypeOrmRepository, UserRoleTypeOrmRepository],
})
export class UsersModule {}
