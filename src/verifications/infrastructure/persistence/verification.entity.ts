import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'verifications' })
export class Verification {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint', unique: true })
  userId!: string;

  @Column({ type: 'varchar', length: 20, default: 'DNI' })
  documentType!: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  documentNumber!: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  documentPhotoUrl!: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  selfieUrl!: string | null;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status!: string;

  @Column({ type: 'timestamp', nullable: true })
  reviewedAt!: Date | null;

  @Column({ type: 'bigint', nullable: true })
  reviewedBy!: string | null;
}
