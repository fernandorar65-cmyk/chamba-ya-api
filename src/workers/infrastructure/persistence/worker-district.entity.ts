import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'worker_districts' })
export class WorkerDistrict {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint' })
  workerProfileId!: string;

  @Column({ type: 'varchar', length: 100 })
  district!: string;
}
