import { api } from "@/lib/api-client";
import type { HealthStatus } from "@/types/contract/health";

export const healthApi = {
  check: () => api.get<HealthStatus>("/health"),
};
