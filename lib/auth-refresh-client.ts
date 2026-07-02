import { AUTH_REFRESH_PATH } from "@/lib/constants";
import { getPublicApiUrl } from "@/lib/env";

let clientRefreshPromise: Promise<boolean> | null = null;

/** Browser: POST /auth/refresh with credentials (deduped). */
export async function refreshSessionClient(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (!clientRefreshPromise) {
    clientRefreshPromise = (async () => {
      try {
        const res = await fetch(`${getPublicApiUrl()}${AUTH_REFRESH_PATH}`, {
          method: "POST",
          credentials: "include",
        });
        return res.ok;
      } catch {
        return false;
      } finally {
        clientRefreshPromise = null;
      }
    })();
  }
  return clientRefreshPromise;
}
