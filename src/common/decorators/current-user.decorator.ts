import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuthenticatedRequestUser } from '@/common/interfaces/response.interface';

/**
 * Extracts the authenticated user attached by JwtStrategy.validate().
 * Usage: @CurrentUser() user: AuthenticatedRequestUser
 *        @CurrentUser('id') userId: string
 */
export const CurrentUser = createParamDecorator(
  (data: keyof AuthenticatedRequestUser | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user: AuthenticatedRequestUser = request.user;
    return data ? user?.[data] : user;
  },
);
