import { Column, Entity, PrimaryColumn, Unique } from 'typeorm';

@Entity({ name: 'user_roles' })
@Unique(['userId', 'role'])
export class UserRole {
  @PrimaryColumn({ type: 'bigint' })
  id!: string;

  @Column({ type: 'bigint' })
  userId!: string;

  @Column({ type: 'varchar', length: 20 })
  role!: string;
}
