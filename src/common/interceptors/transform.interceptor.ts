import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiSuccessResponse } from '@/common/interfaces/response.interface';

/**
 * Wraps every successful controller response in the standardized envelope:
 * { success: true, data, meta? }
 * If the handler already returns { items, meta } (paginated result), meta is hoisted.
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ApiSuccessResponse<T>>
{
  intercept(
    _context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiSuccessResponse<T>> {
    return next.handle().pipe(
      map((result) => {
        if (result && typeof result === 'object' && 'items' in result && 'meta' in result) {
          return {
            success: true,
            data: (result as { items: T }).items,
            meta: (result as { meta: Record<string, unknown> }).meta,
          };
        }
        return { success: true, data: result };
      }),
    );
  }
}
