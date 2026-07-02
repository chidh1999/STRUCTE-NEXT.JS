import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
} from "@/lib/constants";

export default async function RootPage() {
  const cookieStore = await cookies();
  const hasSession =
    cookieStore.has(ACCESS_TOKEN_COOKIE) ||
    cookieStore.has(REFRESH_TOKEN_COOKIE);
  redirect(hasSession ? "/dashboard" : "/login");
}
