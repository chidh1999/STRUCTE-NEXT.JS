"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { ROUTE_READ_PERMISSION } from "@/lib/permissions";

const navItems = [
  {
    href: "/dashboard",
    label: "Overview",
    readPermission: ROUTE_READ_PERMISSION["/dashboard"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden>
        <path
          d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/dashboard/users",
    label: "Users",
    readPermission: ROUTE_READ_PERMISSION["/dashboard/users"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden>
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
    ),
  },
  {
    href: "/dashboard/roles",
    label: "Roles",
    readPermission: ROUTE_READ_PERMISSION["/dashboard/roles"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden>
        <path
          d="M7 11a5 5 0 0 1 10 0v1h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h1v-1Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9 11h6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    href: "/dashboard/documents",
    label: "Documents",
    readPermission: ROUTE_READ_PERMISSION["/dashboard/documents"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden>
        <path
          d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/dashboard/user-permissions",
    label: "User permissions",
    readPermission: ROUTE_READ_PERMISSION["/dashboard/user-permissions"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden>
        <path
          d="M12 3 4 7v6c0 4.5 3.4 8.7 8 10 4.6-1.3 8-5.5 8-10V7l-8-4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9 12l2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname.startsWith(href);
}

export function SidebarNav({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const { has } = usePermissions();

  const visibleItems = navItems.filter(
    (item) => !item.readPermission || has(item.readPermission),
  );

  return (
    <nav className={compact ? "flex gap-2 overflow-x-auto" : "space-y-1 px-3"}>
      {visibleItems.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={
              compact
                ? `flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-light text-brand"
                      : "text-muted hover:bg-surface-muted hover:text-foreground"
                  }`
                : `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-light text-brand shadow-sm"
                      : "text-muted hover:bg-surface-muted hover:text-foreground"
                  }`
            }
          >
            {item.icon}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
