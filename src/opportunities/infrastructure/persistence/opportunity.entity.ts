import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'opportunities' })
export class Opportunity {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint' })
  clientId!: string;

  @Column({ type: 'varchar', length: 200 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ type: 'bigint', nullable: true })
  categoryId!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  specialty!: string | null;

  @Column({ type: 'int', default: 1 })
  workersNeeded!: number;

  @Column({ type: 'varchar', length: 100 })
  district!: string;

  @Column({ type: 'date', nullable: true })
  workDate!: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  workTime!: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  duration!: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  budgetReference!: string | null;

  @Column({ type: 'varchar', length: 20, default: 'open' })
  status!: string;

  @Column({ type: 'int', default: 0 })
  applicationsCount!: number;

  @Column({ type: 'timestamp' })
  createdAt!: Date;
}
