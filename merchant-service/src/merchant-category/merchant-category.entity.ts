import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Merchant } from '../merchant/merchant.entity';
import { Category } from '../category/category.entity';

@Entity()
@Unique(['merchant', 'category']) // Prevent duplicate merchant-category combinations
export class MerchantCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Merchant, (merchant) => merchant.merchantCategories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'merchant_id' })
  merchant: Merchant;

  @ManyToOne(() => Category, (category) => category.merchantCategories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'category_id' })
  category: Category;
}
