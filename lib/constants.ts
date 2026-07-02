/** Sync: backend/src/auth/constants/cookies.ts */
export const ACCESS_TOKEN_COOKIE = "access_token";
export const REFRESH_TOKEN_COOKIE = "refresh_token";

/** @deprecated use ACCESS_TOKEN_COOKIE */
export const AUTH_COOKIE_NAME = ACCESS_TOKEN_COOKIE;

export const PUBLIC_ROUTES = ["/login", "/register"] as const;
export const AUTH_ROUTES = ["/login", "/register"] as const;
export const PROTECTED_PREFIX = "/dashboard";

export const AUTH_REFRESH_PATH = "/auth/refresh";
