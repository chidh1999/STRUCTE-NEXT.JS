import { getSession } from "@/features/auth/services/get-session";
import { UserPermissionsPageClient } from "@/features/user-permissions/components/user-permissions-page-client";
import { requirePageAccess } from "@/lib/require-page-access";

export default async function UserPermissionsPage() {
  const user = await getSession();
  requirePageAccess(user, "/dashboard/user-permissions");
  return <UserPermissionsPageClient />;
}
