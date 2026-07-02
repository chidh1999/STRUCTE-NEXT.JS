import type { InputHTMLAttributes } from "react";
import { Label } from "./label";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", id, ...props }: InputProps) {
  const inputId = id ?? props.name;
  return (
    <div className="space-y-1.5">
      {label && inputId ? <Label htmlFor={inputId}>{label}</Label> : null}
      <input
        id={inputId}
        className={`ui-input ${error ? "border-danger focus:border-danger focus:ring-danger-light" : ""} ${className}`}
        {...props}
      />
      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
