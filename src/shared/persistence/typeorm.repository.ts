import { type FindOptionsWhere, type ObjectLiteral, type Repository } from 'typeorm';

export class TypeOrmRepository<T extends ObjectLiteral & { id: string }> {
  constructor(private readonly records: Repository<T>) {}

  async findById(id: string): Promise<T | null> {
    return this.records.findOne({ where: { id } as FindOptionsWhere<T> });
  }

  async save(entity: T): Promise<void> {
    await this.records.save(entity);
  }

  async delete(id: string): Promise<void> {
    await this.records.delete(({ id }) as FindOptionsWhere<T>);
  }
}
