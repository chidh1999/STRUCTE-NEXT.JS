import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: ReactNode;
  tone?: "brand" | "accent" | "coral" | "neutral";
}

const toneStyles = {
  brand: { icon: "bg-brand-light text-brand ring-brand-light/60" },
  accent: { icon: "bg-accent-light text-accent ring-accent-light/60" },
  coral: { icon: "bg-coral-light text-coral ring-coral-light/60" },
  neutral: { icon: "bg-surface-muted text-muted ring-border-soft" },
};

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "brand",
}: StatCardProps) {
  const styles = toneStyles[tone];

  return (
    <div className="rounded-2xl border border-border-soft bg-surface p-5 shadow-sm transition-transform hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-heading">
            {value}
          </p>
          {hint ? (
            <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
          ) : null}
        </div>
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-4 ${styles.icon}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
