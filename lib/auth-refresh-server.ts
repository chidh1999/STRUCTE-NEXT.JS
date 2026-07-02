import "server-only";

import { cookies } from "next/headers";
import { AUTH_REFRESH_PATH, REFRESH_TOKEN_COOKIE } from "@/lib/constants";
import {
  buildCookieHeader,
  getSetCookieLines,
  parseSetCookieLine,
} from "@/lib/cookies";
import { getPublicApiUrl } from "@/lib/env";

/** Server: forward cookies, apply Set-Cookie to Next cookie store. */
export async function refreshSessionServer(): Promise<boolean> {
  const cookieStore = await cookies();
  const header = buildCookieHeader((name) => cookieStore.get(name));
  if (!header.includes(REFRESH_TOKEN_COOKIE)) return false;

  const res = await fetch(`${getPublicApiUrl()}${AUTH_REFRESH_PATH}`, {
    method: "POST",
    headers: { Cookie: header },
    cache: "no-store",
  });

  if (!res.ok) return false;

  for (const line of getSetCookieLines(res.headers)) {
    const parsed = parseSetCookieLine(line);
    if (!parsed?.name) continue;
    cookieStore.set(parsed.name, parsed.value, {
      httpOnly: parsed.httpOnly ?? true,
      secure: parsed.secure,
      sameSite: parsed.sameSite ?? "lax",
      path: parsed.path ?? "/",
      maxAge: parsed.maxAge,
    });
  }
  return true;
}
