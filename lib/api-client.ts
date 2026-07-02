import { ApiError } from "@/lib/api-error";
import { refreshSessionClient } from "@/lib/auth-refresh-client";
import { AUTH_REFRESH_PATH } from "@/lib/constants";
import { getPublicApiUrl } from "@/lib/env";
import { parseApiResponse } from "@/lib/parse-api-response";

export type RequestOptions = RequestInit & {
  rawBody?: boolean;
  /** @internal */
  _retry?: boolean;
};

/**
 * Browser HTTP layer — credentials include httpOnly cookies.
 * On 401: auto POST /auth/refresh once, then retry.
 */
export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { rawBody, headers, _retry, ...init } = options;
  const url = `${getPublicApiUrl()}${path.startsWith("/") ? path : `/${path}`}`;

  const res = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      ...(rawBody ? {} : { "Content-Type": "application/json" }),
      ...headers,
    },
    body:
      init.body && !rawBody && typeof init.body !== "string"
        ? JSON.stringify(init.body)
        : init.body,
  });

  const isRefreshCall = path.includes(AUTH_REFRESH_PATH);
  if (res.status === 401 && !_retry && !isRefreshCall) {
    const refreshed = await refreshSessionClient();
    if (refreshed) {
      return request<T>(path, { ...options, _retry: true });
    }
  }

  return parseApiResponse<T>(res, url);
}

export const api = {
  get: <T>(path: string, init?: RequestOptions) =>
    request<T>(path, { ...init, method: "GET" }),
  post: <T>(path: string, body?: unknown, init?: RequestOptions) =>
    request<T>(path, {
      ...init,
      method: "POST",
      body: body as BodyInit,
    }),
  put: <T>(path: string, body?: unknown, init?: RequestOptions) =>
    request<T>(path, {
      ...init,
      method: "PUT",
      body: body as BodyInit,
    }),
  patch: <T>(path: string, body?: unknown, init?: RequestOptions) =>
    request<T>(path, {
      ...init,
      method: "PATCH",
      body: body as BodyInit,
    }),
  delete: <T>(path: string, init?: RequestOptions) =>
    request<T>(path, { ...init, method: "DELETE" }),
};

export function isUnauthorized(error: unknown): boolean {
  return error instanceof ApiError && error.body.code === "UNAUTHORIZED";
}
