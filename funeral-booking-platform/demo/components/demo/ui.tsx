"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

const cn = (...a: ClassValue[]) => twMerge(clsx(a));

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "soft";
  size?: "md" | "lg" | "sm";
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[8px] font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45",
        size === "lg" && "h-[54px] px-6 text-[16px]",
        size === "md" && "h-[46px] px-5 text-[15px]",
        size === "sm" && "h-[36px] px-3.5 text-[13px]",
        variant === "primary" && "bg-primary text-primary-fg hover:bg-primary-hover",
        variant === "outline" && "border border-line-strong bg-surface text-ink hover:bg-surface-soft",
        variant === "soft" && "bg-surface-soft text-ink hover:bg-line",
        variant === "ghost" && "text-ink-soft hover:bg-surface-soft",
        className
      )}
      {...props}
    />
  );
}

export function Card({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={cn("rounded-[12px] border border-line bg-surface", className)}>{children}</div>;
}

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: "ok" | "warn" | "off" | "neutral" | "accent";
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[4px] px-2 py-[3px] text-[12px] font-semibold whitespace-nowrap",
        tone === "ok" && "bg-ok-soft text-ok",
        tone === "warn" && "bg-warn-soft text-warn",
        tone === "off" && "bg-off-soft text-off",
        tone === "accent" && "bg-accent-soft text-accent",
        tone === "neutral" && "bg-surface-soft text-ink-soft",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h2 className="text-[20px] font-semibold text-ink">{children}</h2>
      {right}
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline gap-2">
        <span className="text-[14px] font-semibold text-ink">{label}</span>
        {hint && <span className="text-[12px] text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const controlCls =
  "w-full rounded-[8px] border border-line-strong bg-surface px-4 text-[15px] text-ink placeholder:text-muted/70 focus:border-primary";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(controlCls, "h-[50px]", className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(controlCls, "h-[50px] appearance-none bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10", className)}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'><path d='M1 1.5L6 6.5L11 1.5' fill='none' stroke='%23857f77' stroke-width='1.6' stroke-linecap='round'/></svg>\")",
      }}
      {...props}
    >
      {children}
    </select>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="flex gap-1 rounded-[8px] border border-line bg-surface-soft p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            "h-[38px] flex-1 rounded-[6px] text-[14px] font-semibold transition-colors duration-150",
            value === o.value ? "bg-surface text-ink shadow-[0_1px_2px_rgba(31,41,55,.10)]" : "text-muted hover:text-ink-soft"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Stepper({
  value,
  onChange,
  min = 1,
  max = 9,
  suffix,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  suffix?: string;
}) {
  return (
    <div className="inline-flex h-[40px] items-center rounded-[8px] border border-line-strong bg-surface">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="h-full w-10 text-[18px] text-ink-soft disabled:opacity-30"
        aria-label="수량 감소"
      >
        −
      </button>
      <span className="num w-14 text-center text-[14px] font-semibold">
        {value}
        {suffix}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="h-full w-10 text-[18px] text-ink-soft disabled:opacity-30"
        aria-label="수량 증가"
      >
        +
      </button>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-line", className)} />;
}
