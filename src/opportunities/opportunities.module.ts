import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Application } from './infrastructure/persistence/application.entity.js';
import { ApplicationTypeOrmRepository } from './infrastructure/persistence/application.typeorm.repository.js';
import { Opportunity } from './infrastructure/persistence/opportunity.entity.js';
import { OpportunityTypeOrmRepository } from './infrastructure/persistence/opportunity.typeorm.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([Opportunity, Application])],
  providers: [OpportunityTypeOrmRepository, ApplicationTypeOrmRepository],
})
export class OpportunitiesModule {}
