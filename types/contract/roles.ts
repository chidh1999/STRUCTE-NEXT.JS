/**
 * Sync: backend/src/roles/schemas/role.schema.ts (toJSON)
 */
import type { Permission } from "./permissions";

export interface AppRole {
  id: string;
  slug: string;
  name: string;
  permissions: Permission[];
  isSystem: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateRoleInput {
  slug: string;
  name: string;
  permissions: Permission[];
}

export interface UpdateRoleInput {
  name?: string;
  permissions?: Permission[];
}
