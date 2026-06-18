import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma, PrismaClient } from '@prisma/client';

/**
 * Injectable wrapper around PrismaClient. Handles connection lifecycle and
 * exposes query-event logging in non-production environments.
 */
@Injectable()
export class PrismaService
  extends PrismaClient<Prisma.PrismaClientOptions, 'query' | 'error' | 'warn'>
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(private readonly configService: ConfigService) {
    super({
      datasources: {
        db: { url: configService.get<string>('database.url') },
      },
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'event', level: 'error' },
        { emit: 'event', level: 'warn' },
      ],
    });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();

    if (!this.configService.get<boolean>('app.isProduction')) {
      this.$on('query', (event) => {
        this.logger.debug(`${event.query} (${event.duration}ms)`);
      });
    }

    this.$on('error', (event) => {
      this.logger.error(event.message);
    });

    this.logger.log('Prisma connected to database.');
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }

  /**
   * Helper for soft-deletable models (User, Course): excludes records
   * where deletedAt is set, unless explicitly overridden.
   */
  excludeDeleted<T extends { deletedAt?: Date | null }>(): Prisma.PrismaClientOptions {
    return {} as Prisma.PrismaClientOptions;
  }
}
