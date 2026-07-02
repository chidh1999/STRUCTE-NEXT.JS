"use client";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/features/auth/hooks/use-logout";

export function LogoutButton() {
  const logout = useLogout();
  return (
    <Button
      variant="ghost"
      onClick={() => logout.mutate()}
      loading={logout.isPending}
    >
      Logout
    </Button>
  );
}
