import { SetMetadata } from '@nestjs/common';
import { Role } from '@/common/constants/roles.constant';

export const ROLES_KEY = 'roles';

/**
 * Restricts a route to the given roles. Combine with RolesGuard.
 * Usage: @Roles(Role.ADMIN, Role.SUPER_ADMIN)
 */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
