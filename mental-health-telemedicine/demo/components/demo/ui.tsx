"use client";

import { Star } from "lucide-react";
import { clsx } from "clsx";
import type { ReactNode } from "react";

export function Button({
  children, variant = "primary", size = "md", full, className, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "soft" | "outline" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  full?: boolean;
}) {
  const base =
    "press inline-flex items-center justify-center gap-2 rounded-[12px] font-semibold disabled:pointer-events-none disabled:opacity-40";
  const sizes = {
    sm: "h-8 px-3 text-[13px]",
    md: "h-10 px-4 text-[14px]",
    lg: "h-12 px-6 text-[16px]",
  }[size];
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    soft: "bg-primary-soft text-primary hover:bg-primary/15",
    outline: "border border-line bg-surface text-ink hover:border-primary hover:text-primary",
    ghost: "text-muted hover:bg-soft hover:text-ink",
    danger: "bg-danger-soft text-danger hover:bg-danger hover:text-white",
    success: "bg-success text-white hover:brightness-110",
  }[variant];
  return (
    <button className={clsx(base, sizes, variants, full && "w-full", className)} {...rest}>
      {children}
    </button>
  );
}

export function Badge({
  children, tone = "neutral", className,
}: { children: ReactNode; tone?: "neutral" | "primary" | "success" | "warning" | "danger"; className?: string }) {
  const tones = {
    neutral: "bg-soft text-muted",
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    danger: "bg-danger-soft text-danger",
  }[tone];
  return (
    <span className={clsx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold", tones, className)}>
      {children}
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx("rounded-[18px] border border-line bg-surface", className)}>{children}</div>;
}

export function Stars({ value, size = 14, className }: { value: number; size?: number; className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-0.5", className)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={i <= Math.round(value) ? "fill-warning text-warning" : "text-line"}
        />
      ))}
    </span>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={clsx(
        "press relative h-6 w-11 shrink-0 rounded-full border",
        on ? "border-primary bg-primary" : "border-line bg-soft",
      )}
    >
      <span
        className={clsx(
          "absolute left-[2px] top-[2px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-150",
          on ? "translate-x-[20px]" : "translate-x-0",
        )}
      />
    </button>
  );
}

export function Avatar({ initial, tone, size = 48 }: { initial: string; tone: string; size?: number }) {
  return (
    <span
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      className={clsx("inline-flex shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br font-bold text-white", tone)}
    >
      {initial}
    </span>
  );
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-muted">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[12px] text-muted">{hint}</span>}
    </label>
  );
}

export const inputCls =
  "w-full rounded-[12px] border border-line bg-surface px-3 py-2.5 text-[14px] text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-primary";

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-8 z-[100] flex justify-center px-4">
      <div className="rise rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white shadow-lg">
        {message}
      </div>
    </div>
  );
}
