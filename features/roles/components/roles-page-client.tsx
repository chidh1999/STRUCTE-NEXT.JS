"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { Spinner } from "@/components/ui/spinner";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { RoleFormDialog } from "@/features/roles/components/role-form-dialog";
import { RoleList } from "@/features/roles/components/role-list";
import { useDeleteRole } from "@/features/roles/hooks/use-role-mutations";
import { useRoles } from "@/features/roles/hooks/use-roles";
import { ApiError } from "@/lib/api-error";
import type { AppRole } from "@/types/api";

const DOMAIN = "roles";

export function RolesPageClient() {
  const { canCreate, canUpdate, canDelete } = usePermissions();
  const rolesCrud = {
    create: canCreate(DOMAIN),
    update: canUpdate(DOMAIN),
    delete: canDelete(DOMAIN),
  };

  const { data, isLoading, isError, error, refetch, isFetching } = useRoles();
  const deleteRole = useDeleteRole();

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [editingRole, setEditingRole] = useState<AppRole | undefined>();

  function openCreate() {
    setFormMode("create");
    setEditingRole(undefined);
    setFormOpen(true);
  }

  function openEdit(role: AppRole) {
    setFormMode("edit");
    setEditingRole(role);
    setFormOpen(true);
  }

  function handleDelete(role: AppRole) {
    if (!window.confirm(`Delete role "${role.name}"?`)) return;
    deleteRole.mutate(role.id);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Roles"
        description="Define roles and attach CRUD permissions."
        action={
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => refetch()}
              loading={isFetching}
            >
              {isFetching ? "Refreshing..." : "Refresh"}
            </Button>
            {rolesCrud.create ? (
              <Button onClick={openCreate}>Add role</Button>
            ) : null}
          </div>
        }
      />

      {deleteRole.isError ? (
        <Alert variant="error">
          {deleteRole.error instanceof ApiError
            ? deleteRole.error.message
            : "Failed to delete role"}
        </Alert>
      ) : null}

      <Card>
        <CardTitle>All roles</CardTitle>
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : isError ? (
          <Alert variant="error">
            {error instanceof ApiError ? error.message : "Failed to load roles"}
          </Alert>
        ) : (
          <RoleList
            roles={data ?? []}
            canUpdate={rolesCrud.update}
            canDelete={rolesCrud.delete}
            onEdit={openEdit}
            onDelete={handleDelete}
            deletingId={deleteRole.isPending ? deleteRole.variables : null}
          />
        )}
      </Card>

      {(rolesCrud.create || rolesCrud.update) && formOpen ? (
        <RoleFormDialog
          open={formOpen}
          mode={formMode}
          role={editingRole}
          onClose={() => setFormOpen(false)}
        />
      ) : null}
    </div>
  );
}
