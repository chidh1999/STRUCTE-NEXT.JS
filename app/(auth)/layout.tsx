import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-canvas relative flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-[420px]">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-accent text-xl font-bold text-white shadow-lg">
            S
          </div>
          <p className="text-base font-semibold text-heading">STRUCTE</p>
          <p className="mt-0.5 text-sm text-muted">Workspace admin</p>
        </div>
        <div className="rounded-2xl border border-border-soft bg-surface p-6 shadow-lg sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
