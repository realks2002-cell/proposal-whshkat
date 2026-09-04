"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const TH = "px-3 py-2 text-[11px] font-semibold text-muted whitespace-nowrap";
export const TD = "px-3 py-2 text-[12px] text-ink whitespace-nowrap";
export const NUM = "text-right tabular-nums";

export function Card({
  title,
  right,
  className,
  bodyClassName,
  children,
}: {
  title?: string;
  right?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("rounded-[5px] border border-line bg-surface", className)}>
      {title ? (
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <h2 className="text-[13px] font-semibold tracking-tight text-ink">{title}</h2>
          {right}
        </header>
      ) : null}
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </section>
  );
}

export function PageHeader({
  title,
  right,
}: {
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <h1 className="text-[24px] font-bold leading-tight tracking-tight text-ink">{title}</h1>
      {right ? <div className="flex flex-wrap items-center gap-2">{right}</div> : null}
    </div>
  );
}

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "danger" | "soft";
  size?: "sm" | "md";
};

export function Btn({ variant = "outline", size = "md", className, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-medium transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-40",
        size === "sm" ? "h-7 px-2.5 text-[11px]" : "h-8 px-3 text-[12px]",
        variant === "primary" && "bg-primary text-white hover:bg-primary-hover active:bg-primary-hover",
        variant === "outline" && "border border-line bg-surface text-ink hover:bg-soft active:bg-soft",
        variant === "ghost" && "text-muted hover:bg-soft hover:text-ink",
        variant === "soft" && "bg-soft text-primary hover:bg-line",
        variant === "danger" && "border border-red-200 bg-surface text-red-600 hover:bg-red-50",
        className,
      )}
      {...rest}
    />
  );
}

const PILL: Record<string, string> = {
  neutral: "bg-soft text-muted",
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-600",
  muted: "bg-soft text-muted line-through",
};

export function StatusPill({
  tone = "neutral",
  children,
  className,
}: {
  tone?: keyof typeof PILL;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium leading-4",
        PILL[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-muted">
        {label}
        {hint ? <span className="font-normal text-muted/70">{hint}</span> : null}
      </span>
      {children}
    </label>
  );
}

const CONTROL =
  "h-8 w-full rounded-[5px] border border-line bg-surface px-2 text-[12px] text-ink transition-colors duration-150 " +
  "hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 " +
  "disabled:cursor-not-allowed disabled:bg-soft disabled:text-muted";

export function Select({ className, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(CONTROL, "pr-6", className)} {...rest} />;
}

export function Input({ className, ...rest }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(CONTROL, className)} {...rest} />;
}

export function Textarea({ className, ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(CONTROL, "h-auto min-h-16 py-1.5 leading-5", className)} {...rest} />;
}

export function Modal({
  open,
  title,
  onClose,
  children,
  footer,
  width = "max-w-lg",
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 sm:p-8">
      <div
        className={cn(
          "w-full rounded-[5px] border border-line bg-surface shadow-lg",
          width,
        )}
        role="dialog"
        aria-modal="true"
      >
        <header className="flex items-center justify-between border-b border-line px-4 py-3">
          <h3 className="text-[15px] font-semibold tracking-tight text-ink">{title}</h3>
          <Btn variant="ghost" size="sm" onClick={onClose} aria-label="닫기" className="px-1.5">
            <X className="size-4" />
          </Btn>
        </header>
        <div className="px-4 py-4">{children}</div>
        {footer ? (
          <footer className="flex items-center justify-end gap-2 border-t border-line bg-soft/50 px-4 py-3">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, text }: { icon?: React.ElementType; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
      {Icon ? <Icon className="size-6 text-muted/50" /> : null}
      <p className="text-[12px] text-muted">{text}</p>
    </div>
  );
}

export function Delta({ value, invert = false, suffix = "" }: { value: number; invert?: boolean; suffix?: string }) {
  const flat = Math.abs(value) < 0.05;
  const good = invert ? value < 0 : value > 0;
  return (
    <span
      className={cn(
        "text-[11px] font-semibold tabular-nums",
        flat ? "text-muted" : good ? "text-emerald-600" : "text-red-600",
      )}
    >
      {flat ? "±0" : `${value > 0 ? "▲" : "▼"} ${Math.abs(value).toLocaleString("ko-KR", { maximumFractionDigits: 2 })}`}
      {suffix}
    </span>
  );
}

export const fmt = (n: number, digits = 0) =>
  n.toLocaleString("ko-KR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
