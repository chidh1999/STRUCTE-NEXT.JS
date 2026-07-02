import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { User } from "@/types/api";

interface UserListProps {
  users: User[];
  canUpdate?: boolean;
  canDelete?: boolean;
  onEdit?: (user: User) => void;
  onDelete?: (user: User) => void;
  deletingId?: string | null;
}

function roleBadgeVariant(slug: string): "brand" | "accent" | "neutral" {
  if (slug === "admin") return "accent";
  if (slug === "user") return "brand";
  return "neutral";
}

export function UserList({
  users,
  canUpdate = false,
  canDelete = false,
  onEdit,
  onDelete,
  deletingId,
}: UserListProps) {
  if (users.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface-muted px-6 py-12 text-center">
        <p className="text-sm font-semibold text-foreground">No users yet</p>
        <p className="mt-1 text-sm text-muted">New registrations will appear here.</p>
      </div>
    );
  }

  const showActions = (canUpdate && onEdit) || (canDelete && onDelete);

  return (
    <ul className="divide-y divide-border-soft">
      {users.map((user) => (
        <li key={user.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
          <Avatar name={user.name} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-foreground">{user.name}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {(user.roles ?? []).map((slug) => (
                <Badge key={slug} variant={roleBadgeVariant(slug)}>
                  {slug}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {user.isActive === false ? (
              <Badge variant="warning">inactive</Badge>
            ) : null}
            {showActions ? (
              <div className="ml-1 flex items-center gap-1">
                {canUpdate && onEdit ? (
                  <Button variant="ghost" type="button" onClick={() => onEdit(user)}>
                    Edit
                  </Button>
                ) : null}
                {canDelete && onDelete ? (
                  <Button
                    variant="danger"
                    type="button"
                    loading={deletingId === user.id}
                    onClick={() => onDelete(user)}
                  >
                    Delete
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
