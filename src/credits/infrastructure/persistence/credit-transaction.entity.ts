import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'credit_transactions' })
export class CreditTransaction {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint' })
  workerProfileId!: string;

  @Column({ type: 'int' })
  amount!: number;

  @Column({ type: 'timestamp' })
  createdAt!: Date;
}
