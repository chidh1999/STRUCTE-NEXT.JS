import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Sign in</h1>
        <p className="mt-1 text-sm text-muted">
          Session stored in httpOnly cookies — secure by default.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
