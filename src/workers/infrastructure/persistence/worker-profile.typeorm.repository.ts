import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { WorkerProfile } from './worker-profile.entity.js';

@Injectable()
export class WorkerProfileTypeOrmRepository extends TypeOrmRepository<WorkerProfile> {
  constructor(@InjectRepository(WorkerProfile) profiles: Repository<WorkerProfile>) {
    super(profiles);
  }
}
