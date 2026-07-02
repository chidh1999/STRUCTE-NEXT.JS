import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LogoutButton } from "@/features/auth/components/logout-button";
import type { AuthUser } from "@/types/api";
import { SidebarNav } from "./sidebar-nav";

export function DashboardShell({
  user,
  children,
}: {
  user: AuthUser;
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-canvas min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-[1440px] lg:grid-cols-[17rem_1fr]">
        {/* Sidebar — desktop only */}
        <aside
          className="hidden flex-col border-r border-border-soft bg-surface lg:flex"
          aria-label="Sidebar"
        >
          <div className="flex h-16 items-center gap-3 border-b border-border-soft px-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-accent text-sm font-bold text-white shadow-sm">
              S
            </div>
            <div>
              <p className="text-sm font-bold text-heading">STRUCTE</p>
              <p className="text-xs text-muted-foreground">Admin panel</p>
            </div>
          </div>

          <div className="flex-1 py-5">
            <SidebarNav />
          </div>

          <div className="border-t border-border-soft p-4">
            <div className="rounded-xl bg-surface-muted p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Signed in
              </p>
              <p className="mt-1 truncate text-sm font-medium text-foreground">
                {user.name || user.email}
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {(user.roles ?? []).map((slug) => (
                  <Badge key={slug} variant="brand">
                    {slug}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main column */}
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-10 border-b border-border-soft bg-surface/95 backdrop-blur-md">
            <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 lg:hidden">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-accent text-xs font-bold text-white">
                  S
                </div>
                <div>
                  <p className="text-sm font-bold text-heading">STRUCTE</p>
                  <p className="text-xs text-muted-foreground">Admin</p>
                </div>
              </div>

              <p className="hidden text-sm text-muted lg:block">
                Welcome back,{" "}
                <span className="font-semibold text-foreground">{user.name}</span>
              </p>

              <div className="flex items-center gap-2 sm:gap-3">
                <ThemeToggle />
                <div className="hidden items-center gap-3 sm:flex">
                  <Avatar name={user.name || user.email} />
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      {user.name || user.email}
                    </p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <LogoutButton />
              </div>
            </div>

            <div className="border-t border-border-soft px-4 py-2.5 lg:hidden">
              <SidebarNav compact />
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
