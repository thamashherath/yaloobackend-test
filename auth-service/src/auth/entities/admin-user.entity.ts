import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class AdminUser {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    first_name: string;

    @Column()
    last_name: string;

    @Column({ unique: true })
    mobile_number: string;

    @Column({ nullable: true })
    profile_picture: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column()
    role: string;

    @Column({ nullable: true })
    otp: string;

    @Column({ nullable: true })
    otpExpiry: Date;

    @Column({ default: 'ACTIVE' })
    status: string;

    @Column({ type: 'text' })
    permissions: string;
}
