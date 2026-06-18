/**
 * Mirrors the Prisma `UserRole` enum.
 * Kept as a standalone constant (not imported from @prisma/client in decorators)
 * so that decorators/guards can be unit-tested without a Prisma client instance.
 */
export enum Role {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  INSTRUCTOR = 'INSTRUCTOR',
  STUDENT = 'STUDENT',
  VIEW_ONLY = 'VIEW_ONLY',
}

/**
 * Role hierarchy — higher tiers inherit all capabilities of lower tiers,
 * per SRS section 8.1. Lower index = higher privilege.
 */
export const ROLE_HIERARCHY: Role[] = [
  Role.SUPER_ADMIN,
  Role.ADMIN,
  Role.INSTRUCTOR,
  Role.STUDENT,
  Role.VIEW_ONLY,
];

export function roleAtLeast(userRole: Role, minimumRole: Role): boolean {
  return ROLE_HIERARCHY.indexOf(userRole) <= ROLE_HIERARCHY.indexOf(minimumRole);
}
