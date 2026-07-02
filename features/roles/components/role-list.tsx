import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { AppRole } from "@/types/contract/roles";

interface RoleListProps {
  roles: AppRole[];
  canUpdate?: boolean;
  canDelete?: boolean;
  onEdit?: (role: AppRole) => void;
  onDelete?: (role: AppRole) => void;
  deletingId?: string | null;
}

export function RoleList({
  roles,
  canUpdate = false,
  canDelete = false,
  onEdit,
  onDelete,
  deletingId,
}: RoleListProps) {
  if (roles.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface-muted px-6 py-12 text-center">
        <p className="text-sm font-semibold text-foreground">No roles yet</p>
        <p className="mt-1 text-sm text-muted">Create a role and attach permissions.</p>
      </div>
    );
  }

  const showActions = (canUpdate && onEdit) || (canDelete && onDelete);

  return (
    <ul className="divide-y divide-border-soft">
      {roles.map((role) => (
        <li key={role.id} className="py-4 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-foreground">{role.name}</p>
                <Badge variant="neutral">{role.slug}</Badge>
                {role.isSystem ? <Badge variant="accent">system</Badge> : null}
              </div>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {role.permissions.map((p) => (
                  <li key={p}>
                    <Badge variant="brand">{p}</Badge>
                  </li>
                ))}
              </ul>
            </div>
            {showActions ? (
              <div className="flex shrink-0 gap-1">
                {canUpdate && onEdit ? (
                  <Button variant="ghost" type="button" onClick={() => onEdit(role)}>
                    Edit
                  </Button>
                ) : null}
                {canDelete && onDelete && !role.isSystem ? (
                  <Button
                    variant="danger"
                    type="button"
                    loading={deletingId === role.id}
                    onClick={() => onDelete(role)}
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
