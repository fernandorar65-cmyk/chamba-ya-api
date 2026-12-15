import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { Application } from './application.entity.js';

@Injectable()
export class ApplicationTypeOrmRepository extends TypeOrmRepository<Application> {
  constructor(@InjectRepository(Application) applications: Repository<Application>) {
    super(applications);
  }
}
