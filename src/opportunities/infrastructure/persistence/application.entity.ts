import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'applications' })
export class Application {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint' })
  opportunityId!: string;

  @Column({ type: 'bigint' })
  workerId!: string;

  @Column({ type: 'bigint' })
  clientId!: string;

  @Column({ type: 'text', nullable: true })
  message!: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  proposedPrice!: string | null;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status!: string;

  @Column({ type: 'int', default: 0 })
  creditsUsed!: number;

  @Column({ type: 'timestamp' })
  createdAt!: Date;
}
