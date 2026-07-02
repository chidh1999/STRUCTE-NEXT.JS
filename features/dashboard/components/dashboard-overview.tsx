import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/ui/stat-card";
import type { DashboardOverview } from "@/types/contract/dashboard";

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
      <path
        d="M16 11a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M4 20a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ActiveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
      <path
        d="M12 3v18M3 12h18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

function AdminIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
      <path
        d="M12 2 14.5 8.5 21 9l-5 4.5L17.5 20 12 16.5 6.5 20 8 13.5 3 9l6.5-.5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HealthIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
      <path
        d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function roleBadgeVariant(role: string): "brand" | "accent" | "neutral" {
  if (role === "admin") return "accent";
  if (role === "user") return "brand";
  return "neutral";
}

export function DashboardOverview({ data }: { data: DashboardOverview }) {
  const healthOk = data.health.status === "ok";
  const inactiveCount = data.stats.totalUsers - data.stats.activeUsers;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Overview"
        description="Your workspace at a glance — stats, system health, and recent activity."
        action={
          <Link href="/dashboard/users" className="ui-btn-primary">
            Manage users
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={data.stats.totalUsers}
          hint="All registered accounts"
          icon={<UsersIcon />}
          tone="brand"
        />
        <StatCard
          label="Active users"
          value={data.stats.activeUsers}
          hint={inactiveCount > 0 ? `${inactiveCount} inactive` : "Everyone active"}
          icon={<ActiveIcon />}
          tone="accent"
        />
        <StatCard
          label="Admins"
          value={data.stats.adminCount}
          hint="With full permissions"
          icon={<AdminIcon />}
          tone="coral"
        />
        <StatCard
          label="API status"
          value={healthOk ? "Healthy" : "Issue"}
          hint={new Date(data.health.timestamp).toLocaleString()}
          icon={<HealthIcon />}
          tone={healthOk ? "brand" : "neutral"}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardTitle>Recent users</CardTitle>
          {data.recentUsers.length === 0 ? (
            <p className="text-sm text-muted">No users yet.</p>
          ) : (
            <ul className="divide-y divide-border-soft">
              {data.recentUsers.map((user) => (
                <li
                  key={user.id}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">{user.name}</p>
                    <p className="truncate text-sm text-muted">{user.email}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-1">
                    {(user.roles ?? []).map((slug) => (
                      <Badge key={slug} variant={roleBadgeVariant(slug)}>
                        {slug}
                      </Badge>
                    ))}
                    {!user.isActive ? (
                      <Badge variant="warning">inactive</Badge>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="xl:col-span-2">
          <CardTitle>Quick tips</CardTitle>
          <ul className="space-y-3 text-sm text-muted">
            <li className="rounded-xl bg-brand-soft p-3.5">
              <p className="font-semibold text-brand">Cookie auth</p>
              <p className="mt-1 leading-relaxed">
                Sessions use httpOnly cookies — no JWT in localStorage.
              </p>
            </li>
            <li className="rounded-xl bg-accent-soft p-3.5">
              <p className="font-semibold text-accent">Permissions</p>
              <p className="mt-1 leading-relaxed">
                UI actions match backend{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 text-xs font-mono">
                  @RequirePermissions
                </code>
                .
              </p>
            </li>
            <li className="rounded-xl bg-surface-muted p-3.5">
              <p className="font-semibold text-foreground">New features</p>
              <p className="mt-1 leading-relaxed">
                Follow{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 text-xs font-mono">
                  docs/ui-design-system.md
                </code>{" "}
                for consistent UI.
              </p>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
