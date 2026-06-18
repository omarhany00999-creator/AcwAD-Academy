import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Extracts the refresh token from the httpOnly cookie set during login.
 * Cookie name is configured via REFRESH_TOKEN_COOKIE_NAME env var (see CookieService).
 */
export const RefreshTokenCookie = createParamDecorator(
  (cookieName: string, ctx: ExecutionContext): string | undefined => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[cookieName];
  },
);
