import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { CategoryDesign } from '../category-design/category-design.entity';

@Entity('giftcard_category') 
export class GiftcardCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  category_name: string;

  @Column({ nullable: true })
  icon?: string;

  @Column()
  status: string;

  @OneToMany(() => CategoryDesign, (design) => design.category)
  category_designs: CategoryDesign[];
}
