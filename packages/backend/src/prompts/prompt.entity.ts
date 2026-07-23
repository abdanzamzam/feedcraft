import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('prompts')
export class Prompt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  user: User;

  @Column()
  userId: string;

  @Column()
  mode: string;

  @Column('text')
  prompt: string;

  @Column('jsonb', { nullable: true })
  formState: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;
}
