import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './infrastructure/persistence/category.entity.js';
import { CategoryTypeOrmRepository } from './infrastructure/persistence/category.typeorm.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  providers: [CategoryTypeOrmRepository],
})
export class CategoriesModule {}
