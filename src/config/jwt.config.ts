import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  accessSecret: process.env.JWT_ACCESS_SECRET,
  accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? '15m',
  refreshSecret: process.env.JWT_REFRESH_SECRET,
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
  emailVerificationSecret: process.env.JWT_EMAIL_VERIFICATION_SECRET,
  emailVerificationExpiresIn: process.env.JWT_EMAIL_VERIFICATION_EXPIRES_IN ?? '24h',
  passwordResetSecret: process.env.JWT_PASSWORD_RESET_SECRET,
  passwordResetExpiresIn: process.env.JWT_PASSWORD_RESET_EXPIRES_IN ?? '1h',
  refreshTokenCookieName: process.env.REFRESH_TOKEN_COOKIE_NAME ?? 'acwad_refresh_token',
  bcryptSaltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '12', 10),
}));
