import { plainToInstance } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Min, validateSync } from 'class-validator';

class EnvironmentVariables {
  @IsIn(['development', 'production', 'test', 'staging'])
  NODE_ENV!: string;

  @IsInt()
  PORT!: number;

  @IsString()
  API_PREFIX!: string;

  @IsString()
  DATABASE_URL!: string;

  @IsString()
  REDIS_HOST!: string;

  @IsInt()
  REDIS_PORT!: number;

  @IsString()
  JWT_ACCESS_SECRET!: string;

  @IsString()
  JWT_REFRESH_SECRET!: string;

  @IsString()
  STRIPE_SECRET_KEY!: string;

  @IsString()
  SENDGRID_API_KEY!: string;

  @IsString()
  AWS_S3_BUCKET_NAME!: string;

  @IsOptional()
  @IsBoolean()
  REDIS_TLS?: boolean;

  @IsOptional()
  @Min(1)
  @IsInt()
  THROTTLE_TTL?: number;

  @IsOptional()
  @Min(1)
  @IsInt()
  THROTTLE_LIMIT?: number;
}

export function validateEnv(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
    whitelist: false,
  });

  if (errors.length > 0) {
    const messages = errors
      .map((e) => Object.values(e.constraints ?? {}).join(', '))
      .join(' | ');
    throw new Error(`Environment validation failed: ${messages}`);
  }

  return validatedConfig;
}
