import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'worker_profiles' })
export class WorkerProfile {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint', unique: true })
  userId!: string;

  @Column({ type: 'text', nullable: true })
  bio!: string | null;

  @Column({ type: 'int', nullable: true })
  experienceYears!: number | null;

  @Column({ type: 'varchar', length: 20, default: 'available' })
  availability!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  priceReference!: string | null;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  ratingAverage!: string;

  @Column({ type: 'int', default: 0 })
  ratingCount!: number;

  @Column({ type: 'int', default: 0 })
  credits!: number;

  @Column({ type: 'boolean', default: false })
  isFeatured!: boolean;

  @Column({ type: 'timestamp' })
  createdAt!: Date;
}
