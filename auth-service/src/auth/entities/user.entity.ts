import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('user')
export class Client {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    email: string;
}