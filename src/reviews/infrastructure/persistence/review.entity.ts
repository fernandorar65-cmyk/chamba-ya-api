import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'reviews' })
export class Review {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint' })
  fromUserId!: string;

  @Column({ type: 'bigint' })
  toUserId!: string;

  @Column({ type: 'bigint', nullable: true })
  opportunityId!: string | null;

  @Column({ type: 'int' })
  rating!: number;

  @Column({ type: 'text', nullable: true })
  comment!: string | null;

  @Column({ type: 'timestamp' })
  createdAt!: Date;
}
