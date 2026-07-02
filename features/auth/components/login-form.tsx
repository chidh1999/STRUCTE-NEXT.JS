"use client";

import Link from "next/link";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/features/auth/hooks/use-login";
import { ApiError } from "@/lib/api-error";

export function LoginForm() {
  const login = useLogin();
  const [email, setEmail] = useState("admin@structe.dev");
  const [password, setPassword] = useState("Admin123!");

  const errorMessage =
    login.error instanceof ApiError
      ? login.error.message
      : login.error
        ? "Login failed"
        : null;

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        login.mutate({ email, password });
      }}
    >
      {errorMessage ? <Alert variant="error">{errorMessage}</Alert> : null}
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <Button type="submit" className="w-full" loading={login.isPending}>
        Sign in
      </Button>
      <p className="text-center text-sm text-muted">
        No account?{" "}
        <Link href="/register" className="font-semibold text-brand hover:text-brand-hover">
          Register
        </Link>
      </p>
    </form>
  );
}
