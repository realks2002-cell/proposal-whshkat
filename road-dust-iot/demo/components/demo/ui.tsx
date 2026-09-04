"use client";

import { cn } from "@/lib/utils";

export function Panel({
  title,
  sub,
  icon,
  action,
  className,
  bodyClass,
  children,
}: {
  title: string;
  sub?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  bodyClass?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("card flex min-w-0 flex-col", className)}>
      <header className="flex items-center gap-2.5 border-b border-line px-4 py-3">
        {icon ? (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-primary-soft text-primary">
            {icon}
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[15px] font-semibold leading-tight text-ink">
            {title}
          </h2>
          {sub ? (
            <p className="truncate text-[11.5px] text-muted">{sub}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </header>
      <div className={cn("min-w-0 flex-1 p-4", bodyClass)}>{children}</div>
    </section>
  );
}

export function Stat({
  label,
  sub,
  value,
  unit,
  right,
  foot,
  gauge,
  gaugeClass,
  tone = "primary",
}: {
  label: string;
  sub: string;
  value: string;
  unit?: string;
  right?: React.ReactNode;
  foot?: React.ReactNode;
  gauge?: number;
  gaugeClass?: string;
  tone?: "primary" | "dark";
}) {
  return (
    <div className="card flex flex-col overflow-hidden">
      <div className="flex flex-1 flex-col gap-2 px-4 py-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-ink">{label}</p>
            <p className="truncate text-[10.5px] uppercase tracking-[0.06em] text-muted">
              {sub}
            </p>
          </div>
          {right}
        </div>
        <div className="flex items-baseline gap-1.5">
          <span
            className={cn(
              "tnum text-[30px] font-bold leading-none",
              tone === "dark" ? "text-dark" : "text-ink"
            )}
          >
            {value}
          </span>
          {unit ? (
            <span className="text-[11.5px] font-medium text-muted">{unit}</span>
          ) : null}
        </div>
        <div className="mt-auto min-h-[16px] text-[11.5px] text-muted">{foot}</div>
      </div>
      <div className="h-[3px] w-full bg-soft-2">
        <div
          className={cn("h-full", gaugeClass ?? "bg-primary")}
          style={{ width: `${Math.max(2, Math.min(100, gauge ?? 0))}%` }}
        />
      </div>
    </div>
  );
}

const PILL_TONE = {
  ok: "bg-primary-soft text-primary border-primary-line",
  good: "bg-success-soft text-success border-success/25",
  warn: "bg-warning-soft text-warning border-warning/30",
  bad: "bg-danger-soft text-danger border-danger/30",
  mute: "bg-soft text-muted border-line",
} as const;

export function Pill({
  tone = "mute",
  children,
  className,
}: {
  tone?: keyof typeof PILL_TONE;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[5px] border px-1.5 py-[2px] text-[11px] font-semibold leading-none",
        PILL_TONE[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Btn({
  variant = "ghost",
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "dark" | "primary" | "ghost" | "danger";
}) {
  const map = {
    dark: "bg-dark text-white hover:bg-dark-hover border-dark",
    primary: "bg-primary text-white hover:bg-primary-hover border-primary",
    ghost: "bg-surface text-ink hover:bg-soft border-line",
    danger: "bg-danger-soft text-danger hover:bg-danger/10 border-danger/25",
  } as const;
  return (
    <button
      {...rest}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[6px] border px-3 py-[7px] text-[12px] font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45",
        map[variant],
        className
      )}
    />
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
    <label className={cn("flex min-w-0 flex-col gap-1", className)}>
      <span className="text-[11px] font-semibold text-muted-strong">{label}</span>
      {children}
      {hint ? <span className="text-[10.5px] text-muted">{hint}</span> : null}
    </label>
  );
}

export const inputCls =
  "h-[34px] w-full rounded-[6px] border border-line bg-surface px-2.5 text-[12.5px] text-ink transition-colors duration-150 hover:border-line-strong";

export function Switch({
  checked,
  onChange,
  label,
  tone = "primary",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  tone?: "primary" | "dark";
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-[22px] w-[40px] shrink-0 rounded-full border transition-colors duration-200",
        checked
          ? tone === "dark"
            ? "border-dark bg-dark"
            : "border-primary bg-primary"
          : "border-line-strong bg-soft-2"
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] h-[16px] w-[16px] rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-[21px]" : "translate-x-[3px]"
        )}
        style={{ transitionTimingFunction: "cubic-bezier(.22,1,.36,1)" }}
      />
    </button>
  );
}

export function Th({
  children,
  align = "left",
  className,
}: {
  children: React.ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
}) {
  return (
    <th
      className={cn(
        "whitespace-nowrap border-b border-line px-2.5 py-2 text-[11px] font-bold uppercase tracking-[0.04em] text-muted",
        align === "right" && "text-right",
        align === "center" && "text-center",
        align === "left" && "text-left",
        className
      )}
    >
      {children}
    </th>
  );
}

export function Td({
  children,
  align = "left",
  className,
  colSpan,
}: {
  children: React.ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
  colSpan?: number;
}) {
  return (
    <td
      colSpan={colSpan}
      className={cn(
        "whitespace-nowrap border-b border-line/70 px-2.5 py-[7px] text-[12px] text-ink",
        align === "right" && "tnum text-right",
        align === "center" && "text-center",
        className
      )}
    >
      {children}
    </td>
  );
}

export function PageHead({
  title,
  right,
  children,
}: {
  title: string;
  right?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex min-w-0 items-end gap-3">
        <h1 className="text-[24px] font-bold leading-tight tracking-tight text-ink">
          {title}
        </h1>
        {children}
      </div>
      {right ? <div className="flex items-center gap-2">{right}</div> : null}
    </div>
  );
}
