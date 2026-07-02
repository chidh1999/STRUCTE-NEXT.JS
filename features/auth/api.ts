import { api } from "@/lib/api-client";
import type { AuthUser, LoginInput, RegisterInput } from "@/types/contract/auth";

export type { LoginInput, RegisterInput };

export const authApi = {
  login: (body: LoginInput) => api.post<AuthUser>("/auth/login", body),
  register: (body: RegisterInput) => api.post<AuthUser>("/auth/register", body),
  refresh: () => api.post<AuthUser>("/auth/refresh"),
  logout: () => api.post<{ message: string }>("/auth/logout"),
  me: () => api.get<AuthUser>("/auth/me"),
};
