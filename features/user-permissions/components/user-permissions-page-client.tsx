"use client";

import { useEffect, useMemo, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/layout/page-header";
import { Spinner } from "@/components/ui/spinner";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { RolePermissionsPanel } from "@/features/user-permissions/components/role-permissions-panel";
import { UserPermissionsUserList } from "@/features/user-permissions/components/user-permissions-user-list";
import { useRoles } from "@/features/user-permissions/hooks/use-roles";
import { useUpdateUserRoles } from "@/features/user-permissions/hooks/use-update-user-roles";
import { useUsersForPermissions } from "@/features/user-permissions/hooks/use-users";
import { ApiError } from "@/lib/api-error";
import type { User } from "@/types/api";

const USERS_DOMAIN = "users";

function sameRoles(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((v, i) => v === sortedB[i]);
}

export function UserPermissionsPageClient() {
  const { canUpdate } = usePermissions();
  const canAssignRoles = canUpdate(USERS_DOMAIN);

  const {
    data: users,
    isLoading: usersLoading,
    isError: usersError,
    error: usersFetchError,
    refetch: refetchUsers,
    isFetching,
  } = useUsersForPermissions();
  const {
    data: roles,
    isError: rolesError,
    error: rolesFetchError,
  } = useRoles();
  const updateRoles = useUpdateUserRoles();

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [pendingRoles, setPendingRoles] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const allRoleSlugs = useMemo(
    () => (roles ?? []).map((r) => r.slug),
    [roles],
  );

  useEffect(() => {
    if (!users?.length) {
      setSelectedUser(null);
      return;
    }
    if (!selectedUser || !users.some((u) => u.id === selectedUser.id)) {
      setSelectedUser(users[0]);
    }
  }, [users, selectedUser]);

  useEffect(() => {
    if (selectedUser) {
      setPendingRoles([...(selectedUser.roles ?? [])]);
    }
  }, [selectedUser?.id, selectedUser?.roles]);

  const rolesChanged =
    selectedUser != null &&
    !sameRoles(pendingRoles, selectedUser.roles ?? []);

  function handleSelectUser(user: User) {
    setSelectedUser(user);
    setSuccessMessage(null);
  }

  function toggleRole(slug: string) {
    setPendingRoles((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
    setSuccessMessage(null);
  }

  async function handleSaveRoles() {
    if (!selectedUser || !rolesChanged || pendingRoles.length === 0) return;
    setSuccessMessage(null);
    await updateRoles.mutateAsync({ id: selectedUser.id, roles: pendingRoles });
    setSelectedUser({ ...selectedUser, roles: [...pendingRoles] });
    setSuccessMessage(
      `Roles updated for ${selectedUser.email}: ${pendingRoles.join(", ")}.`,
    );
  }

  const fetchError =
    usersError || rolesError
      ? (usersFetchError ?? rolesFetchError) instanceof ApiError
        ? (usersFetchError ?? rolesFetchError)?.message
        : "Failed to load data"
      : null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="User permissions"
        description="Assign one or more roles per user. Permissions are the union of all assigned roles."
        action={
          <Button
            variant="secondary"
            onClick={() => refetchUsers()}
            loading={isFetching}
          >
            {isFetching ? "Refreshing..." : "Refresh"}
          </Button>
        }
      />

      {successMessage ? <Alert variant="success">{successMessage}</Alert> : null}

      {updateRoles.isError ? (
        <Alert variant="error">
          {updateRoles.error instanceof ApiError
            ? updateRoles.error.message
            : "Failed to update roles"}
        </Alert>
      ) : null}

      {fetchError ? <Alert variant="error">{fetchError}</Alert> : null}

      {usersLoading ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <UserPermissionsUserList
            users={users ?? []}
            selectedId={selectedUser?.id ?? null}
            onSelect={handleSelectUser}
          />

          <div className="space-y-6">
            <RolePermissionsPanel
              selectedRoleSlugs={pendingRoles}
              roles={roles}
            />

            {selectedUser && canAssignRoles ? (
              <div className="ui-card space-y-4 p-6">
                <h3 className="ui-card-title">Assign roles</h3>
                <p className="text-sm text-muted">
                  Select roles for{" "}
                  <span className="font-medium text-foreground">
                    {selectedUser.email}
                  </span>
                </p>
                <div className="space-y-2">
                  <Label>Roles</Label>
                  <ul className="space-y-2">
                    {allRoleSlugs.map((slug) => {
                      const roleMeta = roles?.find((r) => r.slug === slug);
                      return (
                        <li key={slug}>
                          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border-soft px-3 py-2.5 hover:bg-surface-muted">
                            <input
                              type="checkbox"
                              checked={pendingRoles.includes(slug)}
                              onChange={() => toggleRole(slug)}
                              className="h-4 w-4 rounded border-border accent-brand"
                            />
                            <span className="text-sm font-medium text-foreground">
                              {roleMeta?.name ?? slug}
                            </span>
                            <span className="text-xs text-muted">{slug}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <Button
                  onClick={() => void handleSaveRoles()}
                  loading={updateRoles.isPending}
                  disabled={!rolesChanged || pendingRoles.length === 0}
                >
                  Save roles
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
