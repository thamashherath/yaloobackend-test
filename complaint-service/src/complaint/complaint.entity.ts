import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('complaint') 
export class Complaint {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    user_mobile: string;

    @Column()
    type: string;

    @Column('text')
    description: string;

    @Column({ nullable: true })
    attachmentUrl?: string;

    @CreateDateColumn()
    createdAt: Date;

    @Column()
    status: string;
}
