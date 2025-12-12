import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { MerchantCategory } from '../merchant-category/merchant-category.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => MerchantCategory, (mc) => mc.category, { cascade: true })
  merchantCategories: MerchantCategory[];
}
