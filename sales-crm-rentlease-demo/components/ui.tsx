"use client";

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...a: Parameters<typeof clsx>) => twMerge(clsx(...a));
import type { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes } from "react";
import { useEffect } from "react";
import { X, Inbox } from "lucide-react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">{children}</div>;
}

export function PageHead({
  title,
  sub,
  right,
}: {
  title: string;
  sub?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h1 className="text-[24px] font-bold leading-tight tracking-tight text-ink">{title}</h1>
        {sub && <div className="mt-0.5 text-[12px] text-muted">{sub}</div>}
      </div>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  );
}

export function Panel({
  title,
  sub,
  icon,
  right,
  children,
  className,
  bodyClass,
}: {
  title?: string;
  sub?: string;
  icon?: ReactNode;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClass?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-lg border border-line bg-surface shadow-[0_1px_2px_rgba(11,28,48,0.04)]",
        className
      )}
    >
      {title && (
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            {icon && (
              <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-primary-soft text-primary">
                {icon}
              </span>
            )}
            <div>
              <h2 className="text-[15px] font-semibold leading-tight text-ink">{title}</h2>
              {sub && <div className="text-[11.5px] text-muted">{sub}</div>}
            </div>
          </div>
          {right && <div className="flex items-center gap-1.5">{right}</div>}
        </header>
      )}
      <div className={bodyClass ?? "p-4"}>{children}</div>
    </section>
  );
}

export function Stat({
  label,
  en,
  value,
  unit,
  icon,
  delta,
  hint,
  gauge = 0,
  tone = "primary",
}: {
  label: string;
  en: string;
  value: string;
  unit?: string;
  icon: ReactNode;
  delta?: { dir: "up" | "down"; text: string };
  hint?: string;
  gauge?: number;
  tone?: "primary" | "danger" | "warning" | "success";
}) {
  const toneBar = {
    primary: "bg-primary",
    danger: "bg-danger",
    warning: "bg-accent",
    success: "bg-success",
  }[tone];
  const toneChip = {
    primary: "bg-primary-soft text-primary",
    danger: "bg-danger-soft text-danger",
    warning: "bg-accent-soft text-accent",
    success: "bg-success-soft text-success",
  }[tone];
  return (
    <div className="rounded-lg border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[12.5px] font-semibold text-ink">{label}</div>
          <div className="text-[10.5px] text-muted">{en}</div>
        </div>
        <span className={cn("flex h-7 w-7 items-center justify-center rounded-[5px]", toneChip)}>{icon}</span>
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="tnum text-[30px] font-bold leading-none tracking-tight text-ink">{value}</span>
        {unit && <span className="text-[12px] font-medium text-muted">{unit}</span>}
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 text-[11.5px]">
        {delta && (
          <span className={cn("font-semibold", delta.dir === "up" ? "text-primary" : "text-danger")}>
            {delta.dir === "up" ? "▲" : "▼"} {delta.text}
          </span>
        )}
        {hint && <span className="text-muted">{hint}</span>}
      </div>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-soft-2">
        <div className={cn("h-full rounded-full transition-[width] duration-300", toneBar)} style={{ width: `${Math.min(100, Math.max(3, gauge))}%` }} />
      </div>
    </div>
  );
}

const pillMap: Record<string, string> = {
  신규: "bg-primary-soft text-primary border-primary-line",
  상담중: "bg-dark-soft text-dark border-[#C6D2E6]",
  부재: "bg-accent-soft text-accent border-[#F3D9B5]",
  견적발송: "bg-[#F1EDFE] text-[#5B3FD1] border-[#DCD2FA]",
  계약완료: "bg-success-soft text-success border-[#BFE6D4]",
  계약취소: "bg-danger-soft text-danger border-[#F2C9C9]",
  진행의사없음: "bg-soft text-muted border-line",
  "결번·중복": "bg-soft text-muted border-line",
  출고대기: "bg-accent-soft text-accent border-[#F3D9B5]",
  출고완료: "bg-success-soft text-success border-[#BFE6D4]",
  오픈DB: "bg-danger-soft text-danger border-[#F2C9C9]",
  미배정: "bg-soft-2 text-dark border-[#C6D2E6]",
};

export function Pill({ kind, children }: { kind: string; children?: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-[5px] border px-1.5 py-[1px] text-[11px] font-semibold",
        pillMap[kind] ?? "bg-soft text-muted-strong border-line"
      )}
    >
      {children ?? kind}
    </span>
  );
}

export function Tag({ children, tone = "soft" }: { children: ReactNode; tone?: "soft" | "primary" | "danger" | "accent" }) {
  const map = {
    soft: "bg-soft text-muted-strong border-line",
    primary: "bg-primary-soft text-primary border-primary-line",
    danger: "bg-danger-soft text-danger border-[#F2C9C9]",
    accent: "bg-accent-soft text-accent border-[#F3D9B5]",
  }[tone];
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] border px-1.5 text-[10.5px] font-bold", map)}>
      {children}
    </span>
  );
}

export function Bar({ value, max, tone = "primary" }: { value: number; max: number; tone?: "primary" | "dark" | "accent" | "success" | "danger" }) {
  const w = max > 0 ? Math.max(1.5, (value / max) * 100) : 0;
  const bg = { primary: "bg-primary", dark: "bg-dark", accent: "bg-accent", success: "bg-success", danger: "bg-danger" }[tone];
  return (
    <div className="h-[7px] w-full overflow-hidden rounded-full bg-soft-2">
      <div className={cn("h-full rounded-full transition-[width] duration-300", bg)} style={{ width: `${w}%` }} />
    </div>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "dark" | "outline" | "ghost" | "danger";
  size?: "sm" | "md";
};

export function Btn({ variant = "outline", size = "md", className, ...rest }: BtnProps) {
  const base =
    "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45";
  const sizes = { sm: "h-[28px] px-2.5 text-[12px]", md: "h-[34px] px-3.5 text-[13px]" }[size];
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover disabled:hover:bg-primary",
    dark: "bg-dark text-white hover:bg-dark-hover disabled:hover:bg-dark",
    outline: "border border-line bg-surface text-ink hover:bg-soft",
    ghost: "text-muted-strong hover:bg-soft",
    danger: "bg-danger text-white hover:bg-[#9A1414]",
  }[variant];
  return <button className={cn(base, sizes, variants, className)} {...rest} />;
}

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1 block text-[11.5px] font-semibold text-muted-strong">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-muted">{hint}</span>}
    </label>
  );
}

const control =
  "h-[34px] w-full rounded-[5px] border border-line bg-surface px-2.5 text-[13px] text-ink placeholder:text-[#9AA5B4] hover:border-line-strong focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-primary disabled:bg-soft disabled:text-muted";

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, className)} {...rest} />;
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(control, "cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%236B7684%22 stroke-width=%222%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[length:11px] bg-[right_9px_center] bg-no-repeat pr-7", className)} {...rest}>
      {children}
    </select>
  );
}

export function Th({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <th className={cn("whitespace-nowrap border-b border-line bg-soft px-2.5 py-2 text-left text-[11px] font-bold uppercase tracking-wide text-muted", className)}>
      {children}
    </th>
  );
}

export function Td({ children, className }: { children?: ReactNode; className?: string }) {
  return <td className={cn("whitespace-nowrap border-b border-line px-2.5 py-2 text-[12px] text-ink", className)}>{children}</td>;
}

export function EmptyState({ text, sub }: { text: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 px-4 py-14 text-center">
      <Inbox className="h-6 w-6 text-[#B9C7DC]" />
      <div className="text-[13px] font-semibold text-muted-strong">{text}</div>
      {sub && <div className="text-[11.5px] text-muted">{sub}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton rounded-[5px]", className)} />;
}

export function PageSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-52" />
      <div className="grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-[118px]" />
        ))}
      </div>
      <Skeleton className="h-[320px]" />
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  width = "max-w-xl",
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  width?: string;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0B1C30]/35 p-6 no-print">
      <div className={cn("anim-in my-auto w-full rounded-lg border border-line bg-surface shadow-2xl", width)}>
        <header className="flex items-center justify-between border-b border-line px-4 py-3">
          <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
          <button onClick={onClose} aria-label="닫기" className="rounded-[5px] p-1 text-muted transition-colors hover:bg-soft hover:text-ink">
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="p-4">{children}</div>
        {footer && <footer className="flex justify-end gap-2 border-t border-line px-4 py-3">{footer}</footer>}
      </div>
    </div>
  );
}

export function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return (
    <div className="anim-in fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-[6px] bg-dark px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-lg no-print">
      {msg}
    </div>
  );
}
