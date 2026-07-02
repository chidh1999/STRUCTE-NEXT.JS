import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
} from "@/lib/constants";

export type CookieGetter = (
  name: string,
) => { value: string } | undefined;

export function buildCookieHeader(get: CookieGetter): string {
  const parts: string[] = [];
  const access = get(ACCESS_TOKEN_COOKIE);
  const refresh = get(REFRESH_TOKEN_COOKIE);
  if (access?.value) parts.push(`${ACCESS_TOKEN_COOKIE}=${access.value}`);
  if (refresh?.value) parts.push(`${REFRESH_TOKEN_COOKIE}=${refresh.value}`);
  return parts.join("; ");
}

interface ParsedCookie {
  name: string;
  value: string;
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "lax" | "strict" | "none";
  path?: string;
  maxAge?: number;
}

/** Parse a single Set-Cookie header line. */
export function parseSetCookieLine(line: string): ParsedCookie | null {
  const segments = line.split(";").map((s) => s.trim());
  const [nv, ...attrs] = segments;
  const eq = nv.indexOf("=");
  if (eq < 0) return null;
  const name = nv.slice(0, eq);
  const value = nv.slice(eq + 1);
  const parsed: ParsedCookie = { name, value };
  for (const attr of attrs) {
    const lower = attr.toLowerCase();
    if (lower === "httponly") parsed.httpOnly = true;
    else if (lower === "secure") parsed.secure = true;
    else if (lower.startsWith("path=")) parsed.path = attr.slice(5);
    else if (lower.startsWith("samesite="))
      parsed.sameSite = attr.slice(9).toLowerCase() as ParsedCookie["sameSite"];
    else if (lower.startsWith("max-age="))
      parsed.maxAge = Number(attr.slice(8));
  }
  return parsed;
}

export function getSetCookieLines(headers: Headers): string[] {
  if (typeof headers.getSetCookie === "function") {
    return headers.getSetCookie();
  }
  const raw = headers.get("set-cookie");
  return raw ? [raw] : [];
}
