import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import type { User } from "@/types/contract/user";

interface UserPermissionsUserListProps {
  users: User[];
  selectedId: string | null;
  onSelect: (user: User) => void;
}

function roleBadgeVariant(slug: string): "brand" | "accent" | "neutral" {
  if (slug === "admin") return "accent";
  if (slug === "user") return "brand";
  return "neutral";
}

export function UserPermissionsUserList({
  users,
  selectedId,
  onSelect,
}: UserPermissionsUserListProps) {
  if (users.length === 0) {
    return (
      <Card>
        <CardTitle>Users</CardTitle>
        <div className="mt-4 rounded-xl border border-dashed border-border bg-surface-muted px-6 py-12 text-center">
          <p className="text-sm font-semibold text-foreground">No users yet</p>
          <p className="mt-1 text-sm text-muted">Users will appear here when registered.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardTitle>Users</CardTitle>
      <ul className="mt-4 divide-y divide-border-soft">
        {users.map((user) => {
          const selected = user.id === selectedId;
          return (
            <li key={user.id}>
              <button
                type="button"
                onClick={() => onSelect(user)}
                className={`flex w-full items-center gap-4 rounded-xl px-2 py-4 text-left transition-colors first:pt-2 last:pb-2 ${
                  selected
                    ? "bg-brand-light ring-1 ring-brand/30"
                    : "hover:bg-surface-muted"
                }`}
              >
                <Avatar name={user.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-muted">{user.email}</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {(user.roles ?? []).map((slug) => (
                      <Badge key={slug} variant={roleBadgeVariant(slug)}>
                        {slug}
                      </Badge>
                    ))}
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
