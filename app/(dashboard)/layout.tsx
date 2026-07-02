import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/features/auth/services/get-session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSession();
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
