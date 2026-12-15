import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { Opportunity } from './opportunity.entity.js';

@Injectable()
export class OpportunityTypeOrmRepository extends TypeOrmRepository<Opportunity> {
  constructor(@InjectRepository(Opportunity) opportunities: Repository<Opportunity>) {
    super(opportunities);
  }
}
