import { getSession } from "@/features/auth/services/get-session";
import { RolesPageClient } from "@/features/roles/components/roles-page-client";
import { requirePageAccess } from "@/lib/require-page-access";

export default async function RolesPage() {
  const user = await getSession();
  requirePageAccess(user, "/dashboard/roles");
  return <RolesPageClient />;
}
