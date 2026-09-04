"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  CHART_PRIMARY,
  FEEDBACK_META,
  type FeedbackType,
} from "@/lib/demo-coaching/data";

// ─────────────────────────────────────────────────────────
// 폼 프리미티브
// ─────────────────────────────────────────────────────────
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "soft";
  size?: "sm" | "md" | "lg";
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[10px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" && "h-8 px-3 text-sm",
        size === "md" && "h-10 px-4 text-sm",
        size === "lg" && "h-12 px-5 text-base",
        variant === "primary" &&
          "bg-primary text-white hover:bg-primary-hover active:scale-[0.99] shadow-sm",
        variant === "outline" &&
          "border border-line bg-surface text-ink hover:bg-soft active:scale-[0.99]",
        variant === "ghost" && "text-muted hover:bg-soft hover:text-ink",
        variant === "soft" &&
          "bg-soft text-primary hover:bg-primary/10 active:scale-[0.99]",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-center gap-1 text-sm font-medium text-ink">
        {label}
        {required && <span className="text-primary">*</span>}
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const inputBase =
  "w-full rounded-[10px] border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted transition-colors focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputBase, props.className)} />;
}

export function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  return (
    <textarea
      {...props}
      className={cn(inputBase, "resize-none leading-relaxed", props.className)}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        inputBase,
        "appearance-none bg-[right_0.75rem_center] bg-no-repeat pr-9",
        props.className,
      )}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        ...props.style,
      }}
    />
  );
}

// ─────────────────────────────────────────────────────────
// 배지 / 칩
// ─────────────────────────────────────────────────────────
export function Badge({
  children,
  color,
  bg,
  className,
}: {
  children: React.ReactNode;
  color?: string;
  bg?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        !color && "bg-soft text-primary",
        className,
      )}
      style={color ? { color, backgroundColor: bg ?? `${color}14` } : undefined}
    >
      {children}
    </span>
  );
}

export function FeedbackBadge({ type }: { type: FeedbackType }) {
  const m = FEEDBACK_META[type];
  return (
    <Badge color={m.color} bg={m.bg}>
      {type}
    </Badge>
  );
}

export function StatusBadge({
  tone,
  children,
}: {
  tone: "done" | "pending" | "need";
  children: React.ReactNode;
}) {
  const map = {
    done: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    need: "bg-rose-50 text-rose-600",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        map[tone],
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "done" && "bg-emerald-500",
          tone === "pending" && "bg-amber-500",
          tone === "need" && "bg-rose-500",
        )}
      />
      {children}
    </span>
  );
}

export function Avatar({
  name,
  color,
  size = 36,
}: {
  name: string;
  color: string;
  size?: number;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        fontSize: size * 0.4,
      }}
    >
      {name.slice(0, 1)}
    </span>
  );
}

// ─────────────────────────────────────────────────────────
// 진행바
// ─────────────────────────────────────────────────────────
export function ProgressBar({
  value,
  className,
  color = CHART_PRIMARY,
  track = "#E2E8F5",
  height = 8,
}: {
  value: number;
  className?: string;
  color?: string;
  track?: string;
  height?: number;
}) {
  return (
    <div
      className={cn("w-full overflow-hidden rounded-full", className)}
      style={{ backgroundColor: track, height }}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500"
        style={{
          width: `${Math.max(0, Math.min(100, value))}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 도넛 차트 (SVG)
// ─────────────────────────────────────────────────────────
export function Donut({
  value,
  size = 96,
  stroke = 10,
  color = CHART_PRIMARY,
  track = "#E2E8F5",
  label,
  sub,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  label?: string;
  sub?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const dash = (pct / 100) * c;
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c - dash}`}
          style={{ transition: "stroke-dasharray 0.6s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-bold text-ink" style={{ fontSize: size * 0.24 }}>
          {label ?? `${pct}%`}
        </span>
        {sub && <span className="mt-0.5 text-[10px] text-muted">{sub}</span>}
      </div>
    </div>
  );
}

// 여러 세그먼트 도넛 (역량 분류별 비중)
export function SegmentDonut({
  segments,
  size = 168,
  stroke = 26,
  centerTop,
  centerBottom,
}: {
  segments: { value: number; color: string; label: string }[];
  size?: number;
  stroke?: number;
  centerTop?: string;
  centerBottom?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let offset = 0;
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F5" strokeWidth={stroke} />
        {segments.map((seg, i) => {
          const frac = seg.value / total;
          const dash = frac * c;
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${c - dash}`}
              strokeDashoffset={-offset}
              style={{ transition: "stroke-dasharray 0.6s ease" }}
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
        {centerTop && <span className="text-[11px] text-muted">{centerTop}</span>}
        {centerBottom && (
          <span className="text-lg font-bold text-ink">{centerBottom}</span>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 가로 막대 랭킹 (Top N)
// ─────────────────────────────────────────────────────────
export function HBarList({
  data,
  unit = "개",
  color = CHART_PRIMARY,
}: {
  data: { name: string; count: number }[];
  unit?: string;
  color?: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.count));
  const totalAll = data.reduce((s, d) => s + d.count, 0) || 1;
  return (
    <div className="space-y-2.5">
      {data.map((d) => {
        const pct = Math.round((d.count / totalAll) * 100);
        return (
          <div key={d.name} className="flex items-center gap-3">
            <span className="w-24 shrink-0 truncate text-right text-xs text-muted">
              {d.name}
            </span>
            <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-soft">
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{ width: `${(d.count / max) * 100}%`, backgroundColor: color }}
              />
            </div>
            <span className="w-20 shrink-0 text-right text-xs tabular-nums text-ink">
              <span className="font-semibold">{d.count}</span>
              <span className="ml-1 text-muted">
                {unit} ({pct}%)
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 라인 차트 (SVG · 2선)
// ─────────────────────────────────────────────────────────
export function LineChart({
  points,
  lines,
  height = 190,
}: {
  points: { label: string }[];
  lines: { key: string; color: string; values: number[]; name: string }[];
  height?: number;
}) {
  const W = 620;
  const H = height;
  const padX = 34;
  const padTop = 18;
  const padBottom = 26;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;
  const n = points.length;
  const x = (i: number) => padX + (innerW * i) / Math.max(1, n - 1);
  const y = (v: number) => padTop + innerH - (innerH * v) / 100;

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center gap-4">
        {lines.map((l) => (
          <span key={l.key} className="flex items-center gap-1.5 text-xs text-muted">
            <span className="h-2 w-4 rounded-full" style={{ backgroundColor: l.color }} />
            {l.name}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }}>
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={padX} y1={y(g)} x2={W - padX} y2={y(g)} stroke="#E2E8F5" strokeWidth={1} />
            <text x={padX - 8} y={y(g) + 3} textAnchor="end" fontSize={10} fill="#64748B">
              {g}
            </text>
          </g>
        ))}
        {points.map((p, i) => (
          <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize={9} fill="#64748B">
            {p.label}
          </text>
        ))}
        {lines.map((l) => {
          const d = l.values
            .map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(v)}`)
            .join(" ");
          return (
            <g key={l.key}>
              <path d={d} fill="none" stroke={l.color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
              {l.values.map((v, i) => (
                <g key={i}>
                  <circle cx={x(i)} cy={y(v)} r={3.5} fill="#fff" stroke={l.color} strokeWidth={2} />
                  <text x={x(i)} y={y(v) - 9} textAnchor="middle" fontSize={9} fontWeight={600} fill={l.color}>
                    {v}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 공통
// ─────────────────────────────────────────────────────────
export function EmptyState({
  icon: Icon,
  title,
  desc,
  action,
}: {
  icon: LucideIcon;
  title: string;
  desc?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-line bg-soft/40 px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-soft text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium text-ink">{title}</p>
      {desc && <p className="max-w-xs text-xs leading-relaxed text-muted">{desc}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[14px] border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(26,23,38,0.04)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  children,
  right,
}: {
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2">
      <h3 className="text-sm font-bold text-ink">{children}</h3>
      {right}
    </div>
  );
}
