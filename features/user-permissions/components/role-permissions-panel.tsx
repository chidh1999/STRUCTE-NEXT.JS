import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import type { AppRole } from "@/types/contract/roles";

interface RolePermissionsPanelProps {
  selectedRoleSlugs: string[];
  roles: AppRole[] | undefined;
}

export function RolePermissionsPanel({
  selectedRoleSlugs,
  roles,
}: RolePermissionsPanelProps) {
  const entries = roles?.filter((r) => selectedRoleSlugs.includes(r.slug)) ?? [];
  const union = [...new Set(entries.flatMap((r) => r.permissions))];

  return (
    <Card className="h-full">
      <CardTitle>Effective permissions</CardTitle>
      {selectedRoleSlugs.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Select a user to view permissions.</p>
      ) : (
        <>
          <p className="mt-2 text-sm text-muted">
            Union of permissions from {selectedRoleSlugs.length} role(s):{" "}
            {selectedRoleSlugs.join(", ")}
          </p>
          {union.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {union.map((permission) => (
                <li key={permission}>
                  <Badge variant="neutral">{permission}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">No permissions for selected roles.</p>
          )}
        </>
      )}
    </Card>
  );
}
