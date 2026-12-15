import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { WorkerDistrict } from './worker-district.entity.js';

@Injectable()
export class WorkerDistrictTypeOrmRepository extends TypeOrmRepository<WorkerDistrict> {
  constructor(@InjectRepository(WorkerDistrict) districts: Repository<WorkerDistrict>) {
    super(districts);
  }
}
