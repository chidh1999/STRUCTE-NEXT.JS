"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { Spinner } from "@/components/ui/spinner";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { UserFormDialog } from "@/features/users/components/user-form-dialog";
import { UserList } from "@/features/users/components/user-list";
import { useDeleteUser } from "@/features/users/hooks/use-user-mutations";
import { useUsers } from "@/features/users/hooks/use-users";
import { ApiError } from "@/lib/api-error";
import type { User } from "@/types/api";

const DOMAIN = "users";

export function UsersPageClient() {
  const { canCreate, canUpdate, canDelete } = usePermissions();
  const usersCrud = {
    create: canCreate(DOMAIN),
    update: canUpdate(DOMAIN),
    delete: canDelete(DOMAIN),
  };

  const { data, isLoading, isError, error, refetch, isFetching } = useUsers();
  const deleteUser = useDeleteUser();

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [editingUser, setEditingUser] = useState<User | undefined>();

  function openCreate() {
    setFormMode("create");
    setEditingUser(undefined);
    setFormOpen(true);
  }

  function openEdit(user: User) {
    setFormMode("edit");
    setEditingUser(user);
    setFormOpen(true);
  }

  function handleDelete(user: User) {
    if (!window.confirm(`Delete ${user.name}? This cannot be undone.`)) return;
    deleteUser.mutate(user.id);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage team members, roles, and account status."
        action={
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => refetch()}
              loading={isFetching}
            >
              {isFetching ? "Refreshing..." : "Refresh"}
            </Button>
            {usersCrud.create ? (
              <Button onClick={openCreate}>Add user</Button>
            ) : null}
          </div>
        }
      />

      {deleteUser.isError ? (
        <Alert variant="error">
          {deleteUser.error instanceof ApiError
            ? deleteUser.error.message
            : "Failed to delete user"}
        </Alert>
      ) : null}

      <Card>
        <CardTitle>All users</CardTitle>
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : isError ? (
          <Alert variant="error">
            {error instanceof ApiError ? error.message : "Failed to load users"}
          </Alert>
        ) : (
          <UserList
            users={data ?? []}
            canUpdate={usersCrud.update}
            canDelete={usersCrud.delete}
            onEdit={openEdit}
            onDelete={handleDelete}
            deletingId={deleteUser.isPending ? deleteUser.variables : null}
          />
        )}
      </Card>

      {(usersCrud.create || usersCrud.update) && formOpen ? (
        <UserFormDialog
          open={formOpen}
          mode={formMode}
          user={editingUser}
          onClose={() => setFormOpen(false)}
        />
      ) : null}
    </div>
  );
}
