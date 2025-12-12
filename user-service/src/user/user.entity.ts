import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  first_name: string;

  @Column({ nullable: true })
  last_name: string;

  @Column()
  mobile_number: string;

  @Column({ nullable: true })
  dob: String;

  @Column({ nullable: true })
  profile_picture: string;

  @Column({ type: 'text', nullable: true})
  profile_qr: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true })
  otp: string; 

  @Column({ nullable: true })
  otpExpiry: Date; 

  @Column({ default: 0, nullable: true })
  otpVerified: number;

  @Column({ nullable: true })
  status: string;

  @Column({ default: 0 })
  isRegistered: number;

  @Column({ nullable: true })
  deleted_reason: string;

  @Column({ nullable: true })
  deleted_at: Date;

}
