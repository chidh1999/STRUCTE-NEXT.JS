import { QueryClient } from "@tanstack/react-query";
import { refreshSessionClient } from "@/lib/auth-refresh-client";
import { isUnauthorized } from "@/lib/api-client";

function redirectToLogin() {
  if (typeof window === "undefined") return;
  const from = window.location.pathname;
  window.location.href = `/login?from=${encodeURIComponent(from)}`;
}

function handleUnauthorized() {
  void refreshSessionClient().then((ok) => {
    if (!ok) redirectToLogin();
  });
}

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: (count, error) => {
          if (isUnauthorized(error)) {
            handleUnauthorized();
            return false;
          }
          return count < 1;
        },
      },
      mutations: {
        onError: (error) => {
          if (isUnauthorized(error)) {
            handleUnauthorized();
          }
        },
      },
    },
  });
}
