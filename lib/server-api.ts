import { cookies } from "next/headers";
import { refreshSessionServer } from "@/lib/auth-refresh-server";
import { AUTH_REFRESH_PATH } from "@/lib/constants";
import { buildCookieHeader } from "@/lib/cookies";
import { getPublicApiUrl } from "@/lib/env";
import { parseApiResponse } from "@/lib/parse-api-response";

export type ServerRequestOptions = RequestInit & {
  _retry?: boolean;
};

async function fetchWithCookies(
  path: string,
  init: ServerRequestOptions,
): Promise<Response> {
  const cookieStore = await cookies();
  const header = buildCookieHeader((name) => cookieStore.get(name));
  const url = `${getPublicApiUrl()}${path.startsWith("/") ? path : `/${path}`}`;

  return fetch(url, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(header ? { Cookie: header } : {}),
      ...init.headers,
    },
    body:
      init.body && typeof init.body !== "string"
        ? JSON.stringify(init.body)
        : init.body,
  });
}

/** Server Components — forwards cookies; refreshes session on 401 once. */
export async function serverRequest<T>(
  path: string,
  init: ServerRequestOptions = {},
): Promise<T> {
  const { _retry, ...fetchInit } = init;
  const res = await fetchWithCookies(path, fetchInit);

  const isRefreshCall = path.includes(AUTH_REFRESH_PATH);
  if (res.status === 401 && !_retry && !isRefreshCall) {
    const refreshed = await refreshSessionServer();
    if (refreshed) {
      return serverRequest<T>(path, { ...init, _retry: true });
    }
  }

  const url = `${getPublicApiUrl()}${path}`;
  return parseApiResponse<T>(res, url);
}

export const serverApi = {
  get: <T>(path: string) => serverRequest<T>(path, { method: "GET" }),
  post: <T>(path: string, body?: unknown) =>
    serverRequest<T>(path, { method: "POST", body: JSON.stringify(body) }),
};
