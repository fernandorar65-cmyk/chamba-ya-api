import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { Verification } from './verification.entity.js';

@Injectable()
export class VerificationTypeOrmRepository extends TypeOrmRepository<Verification> {
  constructor(@InjectRepository(Verification) verifications: Repository<Verification>) {
    super(verifications);
  }
}
