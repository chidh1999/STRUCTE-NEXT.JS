import { api } from "@/lib/api-client";
import type { AppRole } from "@/types/contract/roles";
import type { User } from "@/types/contract/user";

export const userPermissionsApi = {
  getRoles: () => api.get<AppRole[]>("/roles"),
  getUsers: () => api.get<User[]>("/users"),
  updateUserRoles: (id: string, roles: string[]) =>
    api.patch<User>(`/users/${id}`, { roles }),
};
