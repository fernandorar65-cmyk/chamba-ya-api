import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { WorkerSpecialty } from './worker-specialty.entity.js';

@Injectable()
export class WorkerSpecialtyTypeOrmRepository extends TypeOrmRepository<WorkerSpecialty> {
  constructor(@InjectRepository(WorkerSpecialty) specialties: Repository<WorkerSpecialty>) {
    super(specialties);
  }
}
