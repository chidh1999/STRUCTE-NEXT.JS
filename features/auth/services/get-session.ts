import { redirect } from "next/navigation";
import { refreshSessionServer } from "@/lib/auth-refresh-server";
import { ApiError } from "@/lib/api-error";
import { serverApi } from "@/lib/server-api";
import type { AuthUser } from "@/types/contract/auth";

/** Server-only: /auth/me with refresh retry, then redirect login. */
export async function getSession(): Promise<AuthUser> {
  try {
    return await serverApi.get<AuthUser>("/auth/me");
  } catch (error) {
    if (error instanceof ApiError && error.body.code === "UNAUTHORIZED") {
      const refreshed = await refreshSessionServer();
      if (refreshed) {
        try {
          return await serverApi.get<AuthUser>("/auth/me");
        } catch {
          redirect("/login");
        }
      }
      redirect("/login");
    }
    throw error;
  }
}
