import { redirect } from "next/navigation";
import type { AuthUser } from "@/types/contract/auth";
import { hasPermission, readPermissionForPath } from "@/lib/permissions";

/** Server-only: redirect to dashboard if user lacks read permission for the route. */
export function requirePageAccess(user: AuthUser, pathname: string): void {
  const required = readPermissionForPath(pathname);
  if (required && !hasPermission(user.permissions, required)) {
    redirect("/dashboard?forbidden=1");
  }
}
