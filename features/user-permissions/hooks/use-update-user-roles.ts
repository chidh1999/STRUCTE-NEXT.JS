"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userPermissionsApi } from "@/features/user-permissions/api";

export function useUpdateUserRoles() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, roles }: { id: string; roles: string[] }) =>
      userPermissionsApi.updateUserRoles(id, roles),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });
}
