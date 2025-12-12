import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Merchant } from '../merchant/merchant.entity';
@Entity()
export class OffersEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ default: 'ACTIVE' })
  status: string;

  @Column()
  image: string;

  @Column({ nullable: true })
  expire_date: Date;

  @ManyToOne(() => Merchant, (merchant) => merchant.offers, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'merchant_id' })
  merchant: Merchant;
}
