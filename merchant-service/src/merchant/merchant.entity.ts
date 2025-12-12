import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { MerchantCategory } from '../merchant-category/merchant-category.entity';
import { OffersEntity } from '../offers/offers.entity';

@Entity()
export class Merchant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  brc_number: string;

  @Column()
  name: string;

  @Column()
  branch: string;

  @Column()
  contact_number: string;

  @Column({ nullable: true })
  image: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true })
  branch_code: string;

  @Column({ nullable: true })
  logo: string;

  @Column()
  valid_period: number;

  @Column()
  acc_number: string;

  @Column()
  acc_owner: string;

  @Column()
  acc_type: string;

  @Column()
  bank_name: string;

  @Column()
  bank_branch: string;

  @Column({ nullable: true })
  address_number: string;

  @Column({ nullable: true })
  street_name: string;

  @Column()
  city: string;

  @Column()
  district: string;

  @Column({ nullable: true })
  province: string;

  @Column()
  country: string;

  @Column()
  status: string;

  @Column()
  description: string;

  @Column()
  tagline: string;

  @OneToMany(() => MerchantCategory, (mc) => mc.merchant, { cascade: true })
  merchantCategories: MerchantCategory[];

  @OneToMany(() => OffersEntity, (offer) => offer.merchant)
  offers: OffersEntity[];
}
