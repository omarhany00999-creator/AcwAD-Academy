import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ErrorBody {
  code: string;
  message: string;
  details?: unknown;
}

/**
 * Catches every unhandled exception and normalizes the response to the
 * standardized error envelope defined in SRS §3.2:
 * { error: { code, message, details } }
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('ExceptionFilter');

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let error: ErrorBody = {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred.',
    };

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const response_ = exception.getResponse();

      if (typeof response_ === 'string') {
        error = { code: this.statusToCode(status), message: response_ };
      } else if (typeof response_ === 'object' && response_ !== null) {
        const body = response_ as Record<string, unknown>;
        error = {
          code: (body.code as string) ?? this.statusToCode(status),
          message: Array.isArray(body.message)
            ? (body.message as string[]).join('; ')
            : ((body.message as string) ?? exception.message),
          details: body.details ?? (Array.isArray(body.message) ? body.message : undefined),
        };
      }
    } else if (exception instanceof Error) {
      this.logger.error(exception.message, exception.stack);
      error.message = exception.message;
    } else {
      this.logger.error('Unknown exception type thrown', JSON.stringify(exception));
    }

    if (status >= 500) {
      this.logger.error(
        `${request.method} ${request.url} -> ${status} :: ${error.message}`,
        exception instanceof Error ? exception.stack : undefined,
      );
    }

    response.status(status).json({
      success: false,
      error,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }

  private statusToCode(status: number): string {
    const map: Record<number, string> = {
      400: 'BAD_REQUEST',
      401: 'UNAUTHORIZED',
      403: 'FORBIDDEN',
      404: 'NOT_FOUND',
      409: 'CONFLICT',
      422: 'UNPROCESSABLE_ENTITY',
      429: 'TOO_MANY_REQUESTS',
      500: 'INTERNAL_SERVER_ERROR',
    };
    return map[status] ?? 'ERROR';
  }
}
