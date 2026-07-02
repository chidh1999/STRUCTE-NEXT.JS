/**
 * Re-export contract types — import from @/types or @/types/contract/*
 */
export type { ApiErrorBody, ApiResponse } from "./contract/api";
export type { DashboardOverview, DashboardStats } from "./contract/dashboard";
export type { AuthUser, LoginInput, RegisterInput } from "./contract/auth";
export type { HealthStatus } from "./contract/health";
export type { Permission } from "./contract/permissions";
export type { CreateUserInput, UpdateUserInput, User } from "./contract/user";
export type {
  AppRole,
  CreateRoleInput,
  UpdateRoleInput,
} from "./contract/roles";
export type {
  CreateDocumentInput,
  DocumentFile,
  DocumentFolder,
  UpdateDocumentInput,
} from "./contract/documents";
