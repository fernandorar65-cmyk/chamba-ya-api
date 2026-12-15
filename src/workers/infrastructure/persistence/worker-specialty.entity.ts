import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'worker_specialties' })
export class WorkerSpecialty {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint' })
  workerProfileId!: string;

  @Column({ type: 'bigint' })
  categoryId!: string;

  @Column({ type: 'varchar', length: 100 })
  specialtyName!: string;
}
