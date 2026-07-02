import { UsersPageClient } from "@/features/users/components/users-page-client";
import { getSession } from "@/features/auth/services/get-session";
import { requirePageAccess } from "@/lib/require-page-access";

export default async function UsersPage() {
  const user = await getSession();
  requirePageAccess(user, "/dashboard/users");
  return <UsersPageClient />;
}
