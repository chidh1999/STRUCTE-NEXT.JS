"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateRole,
  useUpdateRole,
} from "@/features/roles/hooks/use-role-mutations";
import { ApiError } from "@/lib/api-error";
import type { AppRole, Permission } from "@/types/api";

const ALL_PERMISSIONS: Permission[] = [
  "users:read",
  "users:create",
  "users:update",
  "users:delete",
  "roles:read",
  "roles:create",
  "roles:update",
  "roles:delete",
];

type RoleFormMode = "create" | "edit";

interface RoleFormDialogProps {
  open: boolean;
  mode: RoleFormMode;
  role?: AppRole;
  onClose: () => void;
}

export function RoleFormDialog({ open, mode, role, onClose }: RoleFormDialogProps) {
  const createRole = useCreateRole();
  const updateRole = useUpdateRole();

  const [slug, setSlug] = useState("");
  const [name, setName] = useState("");
  const [permissions, setPermissions] = useState<Permission[]>([]);

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && role) {
      setSlug(role.slug);
      setName(role.name);
      setPermissions([...role.permissions]);
    } else {
      setSlug("");
      setName("");
      setPermissions(["users:read"]);
    }
  }, [open, mode, role]);

  if (!open) return null;

  const isPending = createRole.isPending || updateRole.isPending;
  const mutationError = createRole.error ?? updateRole.error;
  const errorMessage =
    mutationError instanceof ApiError
      ? mutationError.message
      : mutationError
        ? "Request failed"
        : null;

  function togglePermission(p: Permission) {
    setPermissions((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (permissions.length === 0) return;
    if (mode === "create") {
      await createRole.mutateAsync({ slug, name, permissions });
    } else if (role) {
      await updateRole.mutateAsync({ id: role.id, body: { name, permissions } });
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-form-title"
    >
      <div className="ui-card max-h-[90vh] w-full max-w-lg overflow-y-auto p-6 shadow-xl">
        <h2 id="role-form-title" className="ui-card-title">
          {mode === "create" ? "Add role" : "Edit role"}
        </h2>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          {errorMessage ? <Alert variant="error">{errorMessage}</Alert> : null}

          {mode === "create" ? (
            <Input
              label="Slug"
              name="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value.toLowerCase())}
              placeholder="editor"
              required
              pattern="^[a-z][a-z0-9-]*$"
            />
          ) : (
            <div className="space-y-1.5">
              <Label>Slug</Label>
              <p className="rounded-xl border border-border-soft bg-surface-muted px-3 py-2.5 text-sm text-muted">
                {slug}
              </p>
            </div>
          )}

          <Input
            label="Name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div className="space-y-2">
            <Label>Permissions</Label>
            <ul className="grid gap-2 sm:grid-cols-2">
              {ALL_PERMISSIONS.map((p) => (
                <li key={p}>
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border-soft px-3 py-2 text-sm text-foreground hover:bg-surface-muted">
                    <input
                      type="checkbox"
                      checked={permissions.includes(p)}
                      onChange={() => togglePermission(p)}
                      className="h-4 w-4 rounded border-border accent-brand"
                    />
                    {p}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" loading={isPending} disabled={permissions.length === 0}>
              {mode === "create" ? "Create" : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
