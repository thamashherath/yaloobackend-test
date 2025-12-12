export interface EmailOptions {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  from?: string;
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: {
    filename: string;
    content: Buffer | string;
    contentType?: string;
  }[];
}

export interface OtpEmailData {
  email: string;
  otp: string;
  expiresInMinutes?: number;
}

export interface PasswordResetEmailData {
  email: string;
  resetToken: string;
  resetLink?: string;
}

export interface WelcomeEmailData {
  email: string;
  name: string;
  loginUrl?: string;
}
