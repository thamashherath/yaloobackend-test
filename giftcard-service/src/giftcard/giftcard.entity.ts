import { CategoryDesign } from '../category-design/category-design.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity('giftcard')
export class Giftcard {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  sender_mobile: string;

  @Column({ nullable: true })
  receiver_mobile: string;

  @Column({ nullable: true })
  merchant_id: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  amount: number;

  @Column({ nullable: true })
  category_design_id: number;

  @Column({ type: 'text', nullable: true })
  message: string;

  @Column({ nullable: true, unique: true })
  qr_code: string;

  @Column()
  status: string;

  @Column({ nullable: true })
  purchased_date: Date;

  @Column({ nullable: true })
  sent_date: Date;

  @Column({ nullable: true })
  expire_date: Date;

  @Column({ default: 0 })
  is_redeemed: number;

  @Column({ nullable: true })
  transaction_id: number;

  @ManyToOne(() => CategoryDesign, (design) => design.giftcards)
  @JoinColumn({ name: 'category_design_id' })
  category_design: CategoryDesign;
}
