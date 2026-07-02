"use client";

import {
  canCreate,
  canDelete,
  canRead,
  canUpdate,
  crudPermission,
  hasPermission,
} from "@/lib/permissions";
import { useAuth } from "@/features/auth/hooks/use-auth";

export function usePermissions() {
  const { data: user, ...rest } = useAuth();
  const permissions = user?.permissions;

  return {
    user,
    ...rest,
    has: (required: string) => hasPermission(permissions, required),
    canRead: (domain: string) => canRead(permissions, domain),
    canCreate: (domain: string) => canCreate(permissions, domain),
    canUpdate: (domain: string) => canUpdate(permissions, domain),
    canDelete: (domain: string) => canDelete(permissions, domain),
    crud: (domain: string) => ({
      read: canRead(permissions, domain),
      create: canCreate(permissions, domain),
      update: canUpdate(permissions, domain),
      delete: canDelete(permissions, domain),
    }),
    permission: (domain: string, action: "read" | "create" | "update" | "delete") =>
      crudPermission(domain, action),
  };
}
