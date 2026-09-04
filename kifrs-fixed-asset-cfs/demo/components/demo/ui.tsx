"use client";

import { clsx } from "clsx";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect } from "react";

export function Button({
  children, variant = "primary", size = "md", full, className, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "soft" | "outline" | "ghost" | "danger" | "success";
  size?: "xs" | "sm" | "md";
  full?: boolean;
}) {
  const sizes = {
    xs: "h-6 px-2 text-[11px] gap-1 rounded-[5px]",
    sm: "h-7 px-2.5 text-[12px] gap-1.5 rounded-[5px]",
    md: "h-8 px-3 text-[13px] gap-1.5 rounded-[5px]",
  }[size];
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    soft: "bg-primary-soft text-primary border border-primary-line hover:bg-primary/10",
    outline: "border border-line bg-surface text-ink hover:border-primary hover:text-primary",
    ghost: "text-muted hover:bg-soft hover:text-ink",
    danger: "border border-danger/25 bg-danger-soft text-danger hover:bg-danger hover:text-white",
    success: "bg-success text-white hover:brightness-110",
  }[variant];
  return (
    <button
      className={clsx(
        "press inline-flex shrink-0 items-center justify-center font-semibold disabled:pointer-events-none disabled:opacity-40",
        sizes, variants, full && "w-full", className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Badge({
  children, tone = "neutral", dot, className,
}: { children: ReactNode; tone?: "neutral" | "primary" | "success" | "warning" | "danger"; dot?: boolean; className?: string }) {
  const tones = {
    neutral: "bg-soft text-muted border-line",
    primary: "bg-primary-soft text-primary border-primary-line",
    success: "bg-success-soft text-success border-success/20",
    warning: "bg-warning-soft text-warning border-warning/20",
    danger: "bg-danger-soft text-danger border-danger/20",
  }[tone];
  const dots = { neutral: "bg-muted", primary: "bg-primary", success: "bg-success", warning: "bg-warning", danger: "bg-danger" }[tone];
  return (
    <span className={clsx("inline-flex items-center gap-1 whitespace-nowrap rounded-[5px] border px-1.5 py-0.5 text-[11px] font-semibold leading-[1.4]", tones, className)}>
      {dot && <span className={clsx("h-1.5 w-1.5 rounded-full", dots)} />}
      {children}
    </span>
  );
}

export function Panel({
  title, desc, icon, right, children, className, bodyClass,
}: { title?: string; desc?: string; icon?: ReactNode; right?: ReactNode; children: ReactNode; className?: string; bodyClass?: string }) {
  return (
    <section className={clsx("rounded-[8px] border border-line bg-surface shadow-[0_1px_2px_rgba(11,28,48,0.04)]", className)}>
      {title && (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <div className="flex items-center gap-2.5">
            {icon && (
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] bg-primary-soft text-primary">{icon}</span>
            )}
            <div>
              <h2 className="text-[15px] font-bold tracking-tight">{title}</h2>
              {desc && <p className="mt-0.5 text-[11.5px] leading-snug text-muted">{desc}</p>}
            </div>
          </div>
          {right}
        </header>
      )}
      <div className={bodyClass}>{children}</div>
    </section>
  );
}

export function Stat({
  label, labelEn, icon, value, valueSub, delta, sub, progress = 0.6, tone = "primary",
}: {
  label: string;
  labelEn?: string;
  icon?: ReactNode;
  value: string;
  valueSub?: string;
  delta?: { text: string; dir?: "up" | "down" | "flat" };
  sub?: ReactNode;
  progress?: number;
  tone?: "primary" | "dark" | "success" | "warning" | "danger";
}) {
  const bar = { primary: "bg-primary", dark: "bg-dark", success: "bg-success", warning: "bg-warning", danger: "bg-danger" }[tone];
  const chip = {
    primary: "bg-primary-soft text-primary", dark: "bg-dark-soft text-dark",
    success: "bg-success-soft text-success", warning: "bg-warning-soft text-warning", danger: "bg-danger-soft text-danger",
  }[tone];
  const dirCls = delta?.dir === "down" ? "text-danger" : delta?.dir === "flat" ? "text-muted" : "text-primary";
  return (
    <div className="flex flex-col overflow-hidden rounded-[8px] border border-line bg-surface shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
      <div className="flex flex-1 flex-col px-4 pb-3 pt-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[12px] font-bold leading-tight text-ink">{label}</p>
            {labelEn && <p className="mt-0.5 truncate text-[10.5px] leading-tight text-muted">{labelEn}</p>}
          </div>
          {icon && <span className={clsx("grid h-7 w-7 shrink-0 place-items-center rounded-[6px]", chip)}>{icon}</span>}
        </div>
        <p className="mt-3 text-[26px] font-bold leading-none tracking-tight tabular-nums">{value}</p>
        {valueSub && <p className="mt-1.5 text-[10.5px] tabular-nums text-muted">{valueSub}</p>}
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
          {delta && (
            <span className={clsx("font-bold tabular-nums", dirCls)}>
              {delta.dir === "down" ? "▼" : delta.dir === "flat" ? "―" : "▲"} {delta.text}
            </span>
          )}
          {sub && <span className="text-muted">{sub}</span>}
        </div>
      </div>
      <div className="h-1 w-full bg-soft">
        <div className={clsx("bar-grow h-full", bar)} style={{ width: `${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%` }} />
      </div>
    </div>
  );
}

export const inputCls =
  "h-8 w-full rounded-[5px] border border-line bg-surface px-2.5 text-[13px] text-ink placeholder:text-muted/60 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-primary disabled:bg-soft disabled:text-muted";

export const selectCls = clsx(inputCls, "appearance-none bg-[length:14px] bg-[right_8px_center] bg-no-repeat pr-7");

export const SELECT_ARROW = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%236B7684' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
} as const;

export function Select({ className, children, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={clsx(selectCls, className)} style={SELECT_ARROW} {...rest}>
      {children}
    </select>
  );
}

export function Field({ label, children, hint, required }: { label: string; children: ReactNode; hint?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[12px] font-semibold text-muted">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-muted">{hint}</span>}
    </label>
  );
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[200] flex justify-center px-4">
      <div className="rise rounded-[5px] bg-ink px-4 py-2 text-[13px] font-semibold text-white shadow-lg">{message}</div>
    </div>
  );
}

export function Modal({
  open, onClose, title, children, width = 560,
}: { open: boolean; onClose: () => void; title: string; children: ReactNode; width?: number }) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fade-in fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto bg-ink/40 p-4 py-10">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{ width }}
        className="rise max-w-full rounded-[5px] border border-line bg-surface shadow-xl"
      >
        <header className="flex items-center justify-between border-b border-line px-4 py-3">
          <h3 className="text-[15px] font-bold tracking-tight">{title}</h3>
          <button onClick={onClose} aria-label="닫기" className="press rounded-[5px] p-1 text-muted hover:bg-soft hover:text-ink">
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="px-4 py-4">{children}</div>
      </div>
    </div>
  );
}

export function Empty({ icon, title, desc, action }: { icon: ReactNode; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-[5px] bg-soft text-muted">{icon}</span>
      <p className="text-[13px] font-semibold">{title}</p>
      {desc && <p className="max-w-[380px] text-[12px] text-muted">{desc}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={clsx(
        "press flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border",
        checked ? "border-primary bg-primary text-white" : "border-line-strong bg-surface hover:border-primary",
      )}
    >
      {checked && (
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )}
    </button>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={clsx("press relative h-5 w-9 shrink-0 rounded-full border", on ? "border-primary bg-primary" : "border-line-strong bg-soft")}
    >
      <span
        className={clsx(
          "absolute left-[2px] top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow-sm transition-transform duration-150",
          on ? "translate-x-[16px]" : "translate-x-0",
        )}
      />
    </button>
  );
}

export function Bar({ value, max, color, label }: { value: number; max: number; color: string; label?: string }) {
  const w = max > 0 ? Math.max(1.5, (value / max) * 100) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-[5px] bg-soft" role="img" aria-label={label}>
      <div className="bar-grow h-full rounded-[5px]" style={{ width: `${w}%`, backgroundColor: color }} />
    </div>
  );
}

export function Donut({ slices, size = 132, thickness = 18, center }: {
  slices: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
  center?: ReactNode;
}) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let acc = 0;
  const stops = slices.map((s) => {
    const from = (acc / total) * 360;
    acc += s.value;
    const to = (acc / total) * 360;
    return `${s.color} ${from}deg ${to}deg`;
  });
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div className="h-full w-full rounded-full" style={{ background: `conic-gradient(${stops.join(",")})` }} />
      <div
        className="absolute rounded-full bg-surface"
        style={{ inset: thickness, boxShadow: "inset 0 0 0 1px var(--line)" }}
      />
      {center && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">{center}</div>
      )}
    </div>
  );
}

export function Th({ children, align = "left", className, colSpan }: { children?: ReactNode; align?: "left" | "right" | "center"; className?: string; colSpan?: number }) {
  return (
    <th
      colSpan={colSpan}
      className={clsx(
        "whitespace-nowrap border-b border-line bg-soft/60 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-muted",
        align === "right" && "text-right", align === "center" && "text-center", align === "left" && "text-left",
        className,
      )}
    >
      {children}
    </th>
  );
}

export function Td({ children, align = "left", className, colSpan }: { children?: ReactNode; align?: "left" | "right" | "center"; className?: string; colSpan?: number }) {
  return (
    <td
      colSpan={colSpan}
      className={clsx(
        "border-b border-line px-3 py-2 text-[12px]",
        align === "right" && "text-right tabular-nums", align === "center" && "text-center",
        className,
      )}
    >
      {children}
    </td>
  );
}

export function Tabs<T extends string>({
  value, onChange, items,
}: { value: T; onChange: (v: T) => void; items: { key: T; label: string; count?: number; tone?: "danger" | "success" }[] }) {
  return (
    <div className="flex items-center gap-1 rounded-[6px] border border-line bg-soft p-0.5">
      {items.map((it) => {
        const on = it.key === value;
        return (
          <button
            key={it.key}
            onClick={() => onChange(it.key)}
            aria-pressed={on}
            className={clsx(
              "press rounded-[5px] px-2.5 py-1 text-[11.5px] font-semibold transition-colors",
              on ? "bg-surface text-ink shadow-[0_1px_2px_rgba(11,28,48,0.08)]" : "text-muted hover:text-ink",
            )}
          >
            {it.label}
            {it.count !== undefined && (
              <span className={clsx("ml-1 tabular-nums",
                it.tone === "danger" ? "text-danger" : it.tone === "success" ? "text-success" : on ? "text-muted" : "text-muted/70")}>
                ({it.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function StatusPill({ tone, children }: { tone: "closed" | "warn" | "wait"; children: ReactNode }) {
  const cls = {
    closed: "border-primary-line bg-primary-soft text-primary",
    warn: "border-danger/25 bg-danger-soft text-danger",
    wait: "border-accent/30 bg-accent-soft text-accent",
  }[tone];
  return (
    <span className={clsx("inline-flex items-center gap-1 whitespace-nowrap rounded-[5px] border px-1.5 py-[3px] text-[11px] font-bold leading-none", cls)}>
      {children}
    </span>
  );
}

export function Segment({ parts }: { parts: { label: string; value: number; color: string }[] }) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  return (
    <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-soft">
      {parts.map((p) => (
        <div key={p.label} title={`${p.label} ${((p.value / total) * 100).toFixed(1)}%`}
          className="bar-grow h-full first:rounded-l-full last:rounded-r-full"
          style={{ width: `${(p.value / total) * 100}%`, backgroundColor: p.color }} />
      ))}
    </div>
  );
}
