"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { CHART_PRIMARY } from "@/lib/demo-eden/data";

// ── 폼 프리미티브 ────────────────────────────────────────────
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "soft" | "dark";
  size?: "sm" | "md" | "lg";
};
export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" && "h-8 px-3 text-xs",
        size === "md" && "h-9 px-3.5 text-[13px]",
        size === "lg" && "h-10 px-5 text-sm",
        variant === "primary" && "bg-primary text-white hover:brightness-95 active:scale-[0.99] shadow-sm",
        variant === "dark" && "bg-[#273F4F] text-white hover:brightness-110 active:scale-[0.99]",
        variant === "outline" && "border border-line bg-surface text-ink hover:bg-soft active:scale-[0.99]",
        variant === "ghost" && "text-muted hover:bg-soft hover:text-ink",
        variant === "soft" && "bg-soft text-primary hover:brightness-95 active:scale-[0.99]",
        className,
      )}
      {...props}
    />
  );
}

export function Field({ label, hint, required, children }: { label: string; hint?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-center gap-1 text-[13px] font-medium text-ink">
        {label}
        {required && <span className="text-primary">*</span>}
        {hint && <span className="text-[11px] font-normal text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const inputBase =
  "w-full rounded-[5px] border border-line bg-surface px-3 py-2 text-[13px] text-ink placeholder:text-muted transition-colors focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputBase, props.className)} />;
}
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(inputBase, "resize-none leading-relaxed", props.className)} />;
}
export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(inputBase, "appearance-none bg-[right_0.6rem_center] bg-no-repeat pr-8", props.className)}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        ...props.style,
      }}
    />
  );
}

// ── 배지 ─────────────────────────────────────────────────────
export function Badge({ children, color, bg, className }: { children: React.ReactNode; color?: string; bg?: string; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", !color && "bg-soft text-primary", className)}
      style={color ? { color, backgroundColor: bg ?? `${color}16` } : undefined}
    >
      {children}
    </span>
  );
}

type Tone = "done" | "progress" | "wait" | "danger";
export function StatusBadge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  const map: Record<Tone, string> = {
    done: "bg-emerald-50 text-emerald-700",
    progress: "bg-sky-50 text-sky-700",
    wait: "bg-amber-50 text-amber-700",
    danger: "bg-rose-50 text-rose-600",
  };
  const dot: Record<Tone, string> = { done: "bg-emerald-500", progress: "bg-sky-500", wait: "bg-amber-500", danger: "bg-rose-500" };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", map[tone])}>
      <span className={cn("h-1.5 w-1.5 rounded-full", dot[tone])} />
      {children}
    </span>
  );
}

// ── 진행바 ───────────────────────────────────────────────────
export function ProgressBar({ value, className, color = CHART_PRIMARY, track = "#E2E8F0", height = 7 }: { value: number; className?: string; color?: string; track?: string; height?: number }) {
  return (
    <div className={cn("w-full overflow-hidden rounded-full", className)} style={{ backgroundColor: track, height }}>
      <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${Math.max(0, Math.min(100, value))}%`, backgroundColor: color }} />
    </div>
  );
}

// ── 카드 / 섹션 ──────────────────────────────────────────────
export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-[6px] border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(9,20,19,0.04)]", className)}>{children}</div>;
}
export function SectionTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2">
      <h3 className="text-[13px] font-bold text-ink">{children}</h3>
      {right}
    </div>
  );
}
export function PageHeader({ title, desc, right }: { title: string; desc?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-ink">{title}</h1>
        {desc && <p className="mt-1 text-[13px] text-muted">{desc}</p>}
      </div>
      {right}
    </div>
  );
}

// ── KPI 카드 ─────────────────────────────────────────────────
export function KpiCard({ icon: Icon, label, value, sub, tone = "default", trend }: { icon: LucideIcon; label: string; value: string; sub?: string; tone?: "default" | "dark" | "accent"; trend?: { dir: "up" | "down"; text: string } }) {
  const dark = tone === "dark";
  const accent = tone === "accent";
  return (
    <div
      className={cn(
        "rounded-[6px] border p-4 shadow-[0_1px_2px_rgba(9,20,19,0.04)]",
        dark && "border-transparent bg-[#273F4F] text-white",
        accent && "border-transparent bg-primary text-white",
        !dark && !accent && "border-line bg-surface",
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cn("text-[12px] font-medium", dark || accent ? "text-white/70" : "text-muted")}>{label}</span>
        <Icon className={cn("h-4 w-4", dark || accent ? "text-white/60" : "text-primary")} />
      </div>
      <div className={cn("mt-2 text-[26px] font-bold leading-none tracking-tight tabular-nums", dark || accent ? "text-white" : "text-ink")}>{value}</div>
      <div className="mt-1.5 flex items-center gap-1.5">
        {trend && (
          <span className={cn("text-[11px] font-semibold", trend.dir === "up" ? (dark || accent ? "text-emerald-300" : "text-emerald-600") : dark || accent ? "text-rose-300" : "text-rose-500")}>
            {trend.dir === "up" ? "▲" : "▼"} {trend.text}
          </span>
        )}
        {sub && <span className={cn("text-[11px]", dark || accent ? "text-white/60" : "text-muted")}>{sub}</span>}
      </div>
    </div>
  );
}

// ── 도넛 (단일 %) ────────────────────────────────────────────
export function Donut({ value, size = 128, stroke = 14, color = CHART_PRIMARY, track = "#E2E8F0", label, sub }: { value: number; size?: number; stroke?: number; color?: string; track?: string; label?: string; sub?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const dash = (pct / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${dash} ${c - dash}`} style={{ transition: "stroke-dasharray 0.6s cubic-bezier(0.22,1,0.36,1)" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-bold text-ink" style={{ fontSize: size * 0.2 }}>{label ?? `${pct.toFixed(0)}%`}</span>
        {sub && <span className="mt-1 text-[10px] text-muted">{sub}</span>}
      </div>
    </div>
  );
}

// ── 세그먼트 도넛 (비중) ─────────────────────────────────────
export function SegmentDonut({ segments, size = 168, stroke = 26, centerTop, centerBottom }: { segments: { value: number; color: string; label: string }[]; size?: number; stroke?: number; centerTop?: string; centerBottom?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let offset = 0;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEF1F4" strokeWidth={stroke} />
        {segments.map((seg, i) => {
          const dash = (seg.value / total) * c;
          const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={seg.color} strokeWidth={stroke} strokeDasharray={`${dash} ${c - dash}`} strokeDashoffset={-offset} style={{ transition: "stroke-dasharray 0.6s ease" }} />;
          offset += dash;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
        {centerTop && <span className="text-[11px] text-muted">{centerTop}</span>}
        {centerBottom && <span className="text-lg font-bold text-ink">{centerBottom}</span>}
      </div>
    </div>
  );
}

export function LegendDot({ color, children, value }: { color: string; children: React.ReactNode; value?: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px]">
      <span className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ backgroundColor: color }} />
      <span className="text-muted">{children}</span>
      {value && <span className="ml-auto font-semibold tabular-nums text-ink">{value}</span>}
    </div>
  );
}

// ── 가로 막대 랭킹 ───────────────────────────────────────────
export function HBarList({ data, color = CHART_PRIMARY, fmt }: { data: { name: string; value: number }[]; color?: string; fmt?: (v: number) => string }) {
  const max = Math.max(1, ...data.map((d) => Math.abs(d.value)));
  return (
    <div className="space-y-2.5">
      {data.map((d) => (
        <div key={d.name} className="flex items-center gap-3">
          <span className="w-32 shrink-0 truncate text-[12px] text-muted">{d.name}</span>
          <div className="relative h-4 flex-1 overflow-hidden rounded-[3px] bg-soft">
            <div className="h-full rounded-[3px] transition-[width] duration-500" style={{ width: `${(Math.abs(d.value) / max) * 100}%`, backgroundColor: d.value < 0 ? "#DC2626" : color }} />
          </div>
          <span className="w-24 shrink-0 text-right text-[12px] font-semibold tabular-nums text-ink">{fmt ? fmt(d.value) : d.value}</span>
        </div>
      ))}
    </div>
  );
}

// ── 그룹 세로 막대 (월별 추이) ───────────────────────────────
export function GroupBars({ points, series, height = 190, unit = "억" }: { points: { label: string }[]; series: { key: string; name: string; color: string; values: number[] }[]; height?: number; unit?: string }) {
  const all = series.flatMap((s) => s.values);
  const max = Math.max(1, ...all);
  return (
    <div>
      <div className="mb-3 flex items-center gap-4">
        {series.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5 text-[12px] text-muted">
            <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
      <div className="flex items-end justify-between gap-2" style={{ height }}>
        {points.map((p, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex w-full items-end justify-center gap-1" style={{ height: height - 24 }}>
              {series.map((s) => {
                const h = (s.values[i] / max) * (height - 30);
                return (
                  <div key={s.key} className="group relative flex w-full max-w-[16px] items-end">
                    <div className="w-full rounded-t-[2px] transition-[height] duration-500" style={{ height: Math.max(2, h), backgroundColor: s.color }} />
                    <span className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] font-semibold tabular-nums text-ink opacity-0 transition-opacity group-hover:opacity-100">{s.values[i]}{unit}</span>
                  </div>
                );
              })}
            </div>
            <span className="text-[10px] text-muted">{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 라인 차트 (SVG · 최대 100 스케일) ────────────────────────
export function LineChart({ points, lines, height = 190, maxHint }: { points: { label: string }[]; lines: { key: string; color: string; values: number[]; name: string }[]; height?: number; maxHint?: number }) {
  const W = 620, H = height, padX = 34, padTop = 18, padBottom = 26;
  const innerW = W - padX * 2, innerH = H - padTop - padBottom;
  const n = points.length;
  const max = maxHint ?? Math.max(10, ...lines.flatMap((l) => l.values));
  const x = (i: number) => padX + (innerW * i) / Math.max(1, n - 1);
  const y = (v: number) => padTop + innerH - (innerH * v) / max;
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center gap-4">
        {lines.map((l) => (
          <span key={l.key} className="flex items-center gap-1.5 text-[12px] text-muted">
            <span className="h-2 w-4 rounded-full" style={{ backgroundColor: l.color }} />
            {l.name}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }}>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <line key={g} x1={padX} y1={y(max * g)} x2={W - padX} y2={y(max * g)} stroke="#EEF1F4" strokeWidth={1} />
        ))}
        {points.map((p, i) => (
          <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize={9} fill="#64748B">{p.label}</text>
        ))}
        {lines.map((l) => {
          const d = l.values.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(v)}`).join(" ");
          return (
            <g key={l.key}>
              <path d={d} fill="none" stroke={l.color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
              {l.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={3} fill="#fff" stroke={l.color} strokeWidth={2} />)}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ── 테이블 ───────────────────────────────────────────────────
export function Table({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-x-auto rounded-[6px] border border-line", className)}>
      <table className="w-full min-w-full border-collapse text-[12px] whitespace-nowrap">{children}</table>
    </div>
  );
}
export function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <th className={cn("border-b border-line bg-[#F5F7F8] px-3 py-2 text-left text-[11px] font-semibold text-muted", className)}>{children}</th>;
}
export function Td({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <td className={cn("border-b border-line px-3 py-2 text-ink", className)}>{children}</td>;
}

// ── 빈 상태 ──────────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, desc }: { icon: LucideIcon; title: string; desc?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-line bg-soft/40 px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-soft text-primary"><Icon className="h-5 w-5" /></div>
      <p className="text-[13px] font-medium text-ink">{title}</p>
      {desc && <p className="max-w-xs text-[12px] leading-relaxed text-muted">{desc}</p>}
    </div>
  );
}
