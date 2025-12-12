import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Log {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  service: string;

  @Column()
  action: string;

  @Column()
  user_id: number;

  @Column('json', { nullable: true })
  details: any;

  @CreateDateColumn()
  createdAt: Date;
}
