import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmRepository } from '../../../shared/persistence/typeorm.repository.js';
import { Category } from './category.entity.js';

@Injectable()
export class CategoryTypeOrmRepository extends TypeOrmRepository<Category> {
  constructor(@InjectRepository(Category) categories: Repository<Category>) {
    super(categories);
  }
}
