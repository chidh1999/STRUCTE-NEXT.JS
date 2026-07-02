import type { Permission } from "@/types/contract/permissions";

/** Check if user has a specific permission string. */
export function hasPermission(
  permissions: string[] | undefined,
  required: Permission | string,
): boolean {
  return permissions?.includes(required) ?? false;
}

export type CrudAction = "read" | "create" | "update" | "delete";

/** Build permission string for a domain, e.g. crudPermission("users", "read") → "users:read". */
export function crudPermission(domain: string, action: CrudAction): string {
  return `${domain}:${action}`;
}

export function canRead(permissions: string[] | undefined, domain: string): boolean {
  return hasPermission(permissions, crudPermission(domain, "read"));
}

export function canCreate(permissions: string[] | undefined, domain: string): boolean {
  return hasPermission(permissions, crudPermission(domain, "create"));
}

export function canUpdate(permissions: string[] | undefined, domain: string): boolean {
  return hasPermission(permissions, crudPermission(domain, "update"));
}

export function canDelete(permissions: string[] | undefined, domain: string): boolean {
  return hasPermission(permissions, crudPermission(domain, "delete"));
}

/**
 * Map dashboard routes → read permission required to enter the page.
 * Add an entry when creating a new dashboard page.
 */
export const ROUTE_READ_PERMISSION: Record<string, Permission | string> = {
  "/dashboard": "users:read",
  "/dashboard/users": "users:read",
  "/dashboard/user-permissions": "users:read",
  "/dashboard/roles": "roles:read",
  "/dashboard/documents": "documents:read",
};

/** Resolve read permission for a pathname (exact or prefix match). */
export function readPermissionForPath(pathname: string): string | undefined {
  if (ROUTE_READ_PERMISSION[pathname]) {
    return ROUTE_READ_PERMISSION[pathname];
  }

  const sorted = Object.entries(ROUTE_READ_PERMISSION).sort(
    (a, b) => b[0].length - a[0].length,
  );

  for (const [route, permission] of sorted) {
    if (pathname === route || pathname.startsWith(`${route}/`)) {
      return permission;
    }
  }

  return undefined;
}
