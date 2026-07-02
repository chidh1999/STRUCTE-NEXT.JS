import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview";
import { loadDashboardOverview } from "@/features/dashboard/services/load-dashboard-overview";
import { getSession } from "@/features/auth/services/get-session";
import { requirePageAccess } from "@/lib/require-page-access";

export default async function DashboardPage() {
  const user = await getSession();
  requirePageAccess(user, "/dashboard");
  const data = await loadDashboardOverview();
  return <DashboardOverview data={data} />;
}
