import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { Review } from './review.entity.js';

@Injectable()
export class ReviewTypeOrmRepository extends TypeOrmRepository<Review> {
  constructor(@InjectRepository(Review) reviews: Repository<Review>) {
    super(reviews);
  }
}
