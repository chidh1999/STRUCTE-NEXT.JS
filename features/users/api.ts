import { api } from "@/lib/api-client";
import type { CreateUserInput, UpdateUserInput, User } from "@/types/contract/user";

export const usersApi = {
  getList: () => api.get<User[]>("/users"),
  getById: (id: string) => api.get<User>(`/users/${id}`),
  create: (body: CreateUserInput) => api.post<User>("/users", body),
  update: (id: string, body: UpdateUserInput) => api.patch<User>(`/users/${id}`, body),
  delete: (id: string) => api.delete<{ deleted: boolean; id: string }>(`/users/${id}`),
};
