import { serverApi } from "@/lib/server-api";
import type { DashboardOverview } from "@/types/contract/dashboard";

/** Server-only: dashboard overview for admin panel SSR. */
export async function loadDashboardOverview(): Promise<DashboardOverview> {
  return serverApi.get<DashboardOverview>("/dashboard/overview");
}
