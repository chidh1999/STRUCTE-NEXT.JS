"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateUser,
  useUpdateUser,
} from "@/features/users/hooks/use-user-mutations";
import { ApiError } from "@/lib/api-error";
import type { User } from "@/types/api";

type UserFormMode = "create" | "edit";

interface UserFormDialogProps {
  open: boolean;
  mode: UserFormMode;
  user?: User;
  onClose: () => void;
}

export function UserFormDialog({ open, mode, user, onClose }: UserFormDialogProps) {
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && user) {
      setName(user.name);
      setEmail(user.email);
      setPassword("");
      setIsActive(user.isActive !== false);
    } else {
      setName("");
      setEmail("");
      setPassword("");
      setIsActive(true);
    }
  }, [open, mode, user]);

  if (!open) return null;

  const isPending = createUser.isPending || updateUser.isPending;
  const mutationError = createUser.error ?? updateUser.error;
  const errorMessage =
    mutationError instanceof ApiError
      ? mutationError.message
      : mutationError
        ? "Request failed"
        : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "create") {
      await createUser.mutateAsync({ name, email, password });
    } else if (user) {
      await updateUser.mutateAsync({
        id: user.id,
        body: { name, isActive },
      });
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-form-title"
    >
      <div className="ui-card w-full max-w-md p-6 shadow-xl">
        <h2 id="user-form-title" className="ui-card-title">
          {mode === "create" ? "Add user" : "Edit user"}
        </h2>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          {errorMessage ? <Alert variant="error">{errorMessage}</Alert> : null}

          <Input
            label="Name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {mode === "create" ? (
            <>
              <Input
                label="Email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
              <p className="text-xs text-muted">
                New users get the default &quot;user&quot; role. Assign more roles on
                User permissions.
              </p>
            </>
          ) : (
            <div className="space-y-1.5">
              <Label>Email</Label>
              <p className="rounded-xl border border-border-soft bg-surface-muted px-3 py-2.5 text-sm text-muted">
                {email}
              </p>
              {user?.roles?.length ? (
                <p className="text-xs text-muted">
                  Roles: {user.roles.join(", ")} — edit on User permissions.
                </p>
              ) : null}
            </div>
          )}

          {mode === "edit" ? (
            <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-brand"
              />
              Active account
            </label>
          ) : null}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" loading={isPending}>
              {mode === "create" ? "Create" : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
