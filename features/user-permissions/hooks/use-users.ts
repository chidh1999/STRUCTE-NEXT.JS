"use client";

import { useQuery } from "@tanstack/react-query";
import { userPermissionsApi } from "@/features/user-permissions/api";

export function useUsersForPermissions() {
  return useQuery({
    queryKey: ["users"],
    queryFn: () => userPermissionsApi.getUsers(),
  });
}
