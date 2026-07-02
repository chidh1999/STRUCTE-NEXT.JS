"use client";

import { useTheme } from "@/providers/theme-provider";

function SunIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className="relative flex items-center rounded-full border border-border bg-surface-muted p-1"
      role="group"
      aria-label="Theme"
    >
      <span
        className={`absolute top-1 h-8 w-8 rounded-full bg-surface shadow-sm transition-transform duration-200 ${
          isDark ? "translate-x-8" : "translate-x-0"
        }`}
        aria-hidden
      />
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={!isDark}
        aria-label="Light mode"
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
          !isDark ? "text-brand" : "text-muted hover:text-foreground"
        }`}
      >
        <SunIcon className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={isDark}
        aria-label="Dark mode"
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
          isDark ? "text-accent" : "text-muted hover:text-foreground"
        }`}
      >
        <MoonIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
