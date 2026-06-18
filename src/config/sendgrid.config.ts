import { registerAs } from '@nestjs/config';

export default registerAs('sendgrid', () => ({
  apiKey: process.env.SENDGRID_API_KEY,
  fromEmail: process.env.SENDGRID_FROM_EMAIL ?? 'no-reply@acwad.example.com',
  fromName: process.env.SENDGRID_FROM_NAME ?? 'Acwad Platform',
  templates: {
    verifyEmail: process.env.SENDGRID_TEMPLATE_VERIFY_EMAIL,
    resetPassword: process.env.SENDGRID_TEMPLATE_RESET_PASSWORD,
    enrollmentConfirm: process.env.SENDGRID_TEMPLATE_ENROLLMENT_CONFIRM,
    certificateReady: process.env.SENDGRID_TEMPLATE_CERTIFICATE_READY,
  },
}));
