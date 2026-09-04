"use client";

import { cn } from "@/lib/utils";
import { VehicleStatus } from "@/lib/demo-uce/data";
import { Car, ChevronLeft, type LucideIcon } from "lucide-react";

const STATUS_STYLE: Record<VehicleStatus, string> = {
  견적신청: "bg-slate-100 text-slate-700 border-slate-200",
  "1차 입찰중": "bg-blue-50 text-blue-700 border-blue-200",
  "현장 검수중": "bg-amber-50 text-amber-700 border-amber-200",
  "최종 입찰중": "bg-violet-50 text-violet-700 border-violet-200",
  "매입가 제시": "bg-teal-50 text-teal-700 border-teal-200",
  "매입 확정": "bg-emerald-600 text-white border-emerald-600",
};

export function StatusPill({ status, className }: { status: VehicleStatus; className?: string }) {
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

export function Card({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("min-w-0 rounded-[5px] border border-line bg-surface", className)}
      {...rest}
    >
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

export function Stat({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "primary" | "accent";
}) {
  return (
    <div className="rounded-[5px] border border-line bg-surface px-3 py-2.5">
      <div className="text-xs font-medium text-muted">{label}</div>
      <div
        className={cn(
          "mt-0.5 text-base font-bold tabular-nums",
          tone === "primary" && "text-primary",
          tone === "accent" && "text-accent",
          tone === "default" && "text-ink",
        )}
      >
        {value}
      </div>
    </div>
  );
}

export function PhotoTile({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex aspect-4/3 flex-col items-center justify-center gap-1 overflow-hidden rounded-[5px] border border-line",
        "bg-gradient-to-br from-slate-100 via-slate-50 to-teal-50",
        className,
      )}
    >
      <Car className="size-5 text-muted/50" strokeWidth={1.5} />
      <span className="text-[11px] font-medium text-muted">{label}</span>
    </div>
  );
}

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
      className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-muted transition-colors duration-150 hover:text-ink focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none lg:hidden"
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
