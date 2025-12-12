import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  sender_mobile: string;

  @Column({ nullable: true })
  transactionId: string;

  @Column()
  merchant_id: number;

  @Column('decimal')
  amount: number;

  @CreateDateColumn()
  transaction_time: Date;

  @Column({ default: 'PENDING' })
  status: string;
}
