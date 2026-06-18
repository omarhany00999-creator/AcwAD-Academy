import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '3000', 10),
  apiPrefix: process.env.API_PREFIX ?? 'api/v1',
  name: process.env.APP_NAME ?? 'Acwad',
  url: process.env.APP_URL ?? 'http://localhost:3000',
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:3001',
  corsOrigins: (process.env.CORS_ORIGINS ?? '').split(',').filter(Boolean),
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV === 'development',
  isTest: process.env.NODE_ENV === 'test',
  logLevel: process.env.LOG_LEVEL ?? 'info',
}));
