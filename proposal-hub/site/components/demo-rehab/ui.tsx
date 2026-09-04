"use client";

import { cn } from "@/lib/utils";
import { BookingStatus } from "@/lib/demo-rehab/data";
import { ChevronLeft, ImageIcon, Star, type LucideIcon } from "lucide-react";

const STATUS_STYLE: Record<BookingStatus, string> = {
  입금대기: "bg-amber-50 text-amber-700 border-amber-200",
  예약확정: "bg-blue-50 text-blue-700 border-blue-200",
  수업완료: "bg-emerald-600 text-white border-emerald-600",
};

export function StatusPill({ status, className }: { status: BookingStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-[5px] border px-2 py-0.5 text-xs font-semibold whitespace-nowrap",
        STATUS_STYLE[status],
        className,
      )}
    >
      {status}
    </span>
  );
}

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("min-w-0 rounded-[5px] border border-line bg-surface", className)} {...rest}>
      {children}
    </div>
  );
}

export function SectionTitle({
  icon: Icon,
  children,
  right,
}: {
  icon?: LucideIcon;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
        {Icon ? <Icon className="size-4 text-primary" strokeWidth={2} /> : null}
        {children}
      </h3>
      {right}
    </div>
  );
}

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "danger" | "accent";
  size?: "sm" | "md";
};

export function Button({ variant = "primary", size = "md", className, ...rest }: BtnProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-semibold transition-colors duration-150",
        "focus-visible:ring-primary/40 focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-45",
        size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm",
        variant === "primary" &&
          "bg-primary text-white hover:bg-primary-hover active:bg-primary-hover disabled:hover:bg-primary",
        variant === "accent" && "bg-accent text-white hover:bg-teal-800 active:bg-teal-800",
        variant === "outline" &&
          "border border-line bg-surface text-ink hover:border-primary hover:text-primary active:bg-soft",
        variant === "ghost" && "text-muted hover:bg-soft hover:text-ink",
        variant === "danger" &&
          "border border-red-200 bg-white text-red-600 hover:bg-red-50 active:bg-red-100",
        className,
      )}
      {...rest}
    />
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline gap-2 text-xs font-semibold text-muted">
        {label}
        {hint ? <span className="font-normal text-muted/70">{hint}</span> : null}
      </span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-[5px] border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/60 transition-colors duration-150 hover:border-muted/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-soft disabled:text-muted";

export function Empty({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[5px] border border-dashed border-line px-4 py-10 text-center text-sm text-muted">
      {children}
    </div>
  );
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-muted transition-colors duration-150 hover:text-ink focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
    >
      <ChevronLeft className="size-4" />
      목록
    </button>
  );
}

export function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <span className="text-xs text-muted">{label}</span>
      <span
        className={cn(
          "text-right text-sm tabular-nums",
          strong ? "font-bold text-ink" : "font-medium text-ink",
        )}
      >
        {value}
      </span>
    </div>
  );
}

export function Stars({
  value,
  size = 14,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`별점 ${value}점`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={i <= Math.round(value) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}
          strokeWidth={0}
        />
      ))}
    </span>
  );
}

export function StarInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          aria-label={`${i}점`}
          aria-pressed={value === i}
          className="rounded-[3px] transition-transform duration-150 hover:scale-110 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
        >
          <Star
            className={cn(
              "size-7",
              i <= value ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200",
            )}
            strokeWidth={0}
          />
        </button>
      ))}
    </span>
  );
}

export function PhotoTile({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex aspect-square flex-col items-center justify-center gap-1 overflow-hidden rounded-[5px] border border-line",
        "bg-gradient-to-br from-slate-100 via-blue-50 to-teal-50",
        className,
      )}
    >
      <ImageIcon className="size-5 text-muted/50" strokeWidth={1.5} />
      <span className="px-1 text-center text-[11px] font-medium text-muted">{label}</span>
    </div>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary",
        className,
      )}
    >
      {name.slice(0, 1)}
    </span>
  );
}
