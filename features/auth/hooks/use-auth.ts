"use client";

import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/features/auth/api";

export function useAuth() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: () => authApi.me(),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
