import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Create account</h1>
        <p className="mt-1 text-sm text-muted">
          Join with email and password — default role: user
        </p>
      </div>
      <RegisterForm />
    </div>
  );
}
