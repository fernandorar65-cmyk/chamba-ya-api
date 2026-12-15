import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Verification } from './infrastructure/persistence/verification.entity.js';
import { VerificationTypeOrmRepository } from './infrastructure/persistence/verification.typeorm.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([Verification])],
  providers: [VerificationTypeOrmRepository],
})
export class VerificationsModule {}
