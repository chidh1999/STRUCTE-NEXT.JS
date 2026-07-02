import type { HTMLAttributes } from "react";

type BadgeVariant = "brand" | "accent" | "neutral" | "success" | "warning" | "coral";

const variants: Record<BadgeVariant, string> = {
  brand: "bg-brand-light text-brand",
  accent: "bg-accent-light text-accent",
  neutral: "bg-surface-muted text-muted",
  success: "bg-success-light text-success",
  warning: "bg-warning-light text-warning",
  coral: "bg-coral-light text-coral",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
