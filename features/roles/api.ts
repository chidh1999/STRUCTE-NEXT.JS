import { api } from "@/lib/api-client";
import type {
  AppRole,
  CreateRoleInput,
  UpdateRoleInput,
} from "@/types/contract/roles";

export const rolesApi = {
  getList: () => api.get<AppRole[]>("/roles"),
  getById: (id: string) => api.get<AppRole>(`/roles/${id}`),
  create: (body: CreateRoleInput) => api.post<AppRole>("/roles", body),
  update: (id: string, body: UpdateRoleInput) =>
    api.patch<AppRole>(`/roles/${id}`, body),
  delete: (id: string) =>
    api.delete<{ deleted: boolean; id: string }>(`/roles/${id}`),
};
