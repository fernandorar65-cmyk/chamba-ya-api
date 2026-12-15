import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './infrastructure/persistence/review.entity.js';
import { ReviewTypeOrmRepository } from './infrastructure/persistence/review.typeorm.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([Review])],
  providers: [ReviewTypeOrmRepository],
})
export class ReviewsModule {}
