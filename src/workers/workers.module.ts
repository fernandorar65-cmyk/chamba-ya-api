import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkerDistrict } from './infrastructure/persistence/worker-district.entity.js';
import { WorkerDistrictTypeOrmRepository } from './infrastructure/persistence/worker-district.typeorm.repository.js';
import { WorkerProfile } from './infrastructure/persistence/worker-profile.entity.js';
import { WorkerProfileTypeOrmRepository } from './infrastructure/persistence/worker-profile.typeorm.repository.js';
import { WorkerSpecialty } from './infrastructure/persistence/worker-specialty.entity.js';
import { WorkerSpecialtyTypeOrmRepository } from './infrastructure/persistence/worker-specialty.typeorm.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([WorkerProfile, WorkerSpecialty, WorkerDistrict])],
  providers: [
    WorkerProfileTypeOrmRepository,
    WorkerSpecialtyTypeOrmRepository,
    WorkerDistrictTypeOrmRepository,
  ],
})
export class WorkersModule {}
