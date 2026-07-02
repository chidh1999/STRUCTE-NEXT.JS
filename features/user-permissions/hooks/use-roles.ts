"use client";

import { useQuery } from "@tanstack/react-query";
import { userPermissionsApi } from "@/features/user-permissions/api";

export function useRoles() {
  return useQuery({
    queryKey: ["roles"],
    queryFn: () => userPermissionsApi.getRoles(),
  });
}
