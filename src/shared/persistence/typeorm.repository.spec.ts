import type { ObjectLiteral, Repository } from 'typeorm';
import { TypeOrmRepository } from './typeorm.repository.js';

interface ItemRecord extends ObjectLiteral {
  id: string;
  name: string;
}

describe('TypeOrmRepository', () => {
  const record: ItemRecord = { id: '1', name: 'Ada' };

  function repository() {
    const records = {
      findOne: vi.fn(),
      save: vi.fn(),
      delete: vi.fn(),
    };
    const store = new TypeOrmRepository<ItemRecord>(records as unknown as Repository<ItemRecord>);
    return { records, store };
  }

  it('finds by id through TypeORM', async () => {
    const { records, store } = repository();
    records.findOne.mockResolvedValue(record);

    await expect(store.findById('1')).resolves.toEqual(record);
    expect(records.findOne).toHaveBeenCalledWith({ where: { id: '1' } });
  });

  it('returns null when TypeORM finds nothing', async () => {
    const { records, store } = repository();
    records.findOne.mockResolvedValue(null);

    await expect(store.findById('1')).resolves.toBeNull();
  });

  it('saves the entity', async () => {
    const { records, store } = repository();
    records.save.mockResolvedValue(record);

    await store.save(record);

    expect(records.save).toHaveBeenCalledWith(record);
  });

  it('deletes by id', async () => {
    const { records, store } = repository();
    records.delete.mockResolvedValue({ affected: 1 });

    await store.delete('1');

    expect(records.delete).toHaveBeenCalledWith({ id: '1' });
  });
});
