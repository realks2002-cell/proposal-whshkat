"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

// 관리자 웹 디자인 시스템 토큰 (arbitrary 값으로 직접 사용 — 랜딩 토큰과 분리)
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[2px] border border-[#E2E2E2] bg-white", className)}>{children}</div>
  );
}

export function PageHeader({ title, desc, actions }: { title: string; desc?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#121212] pb-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#121212]">{title}</h1>
        {desc && <p className="mt-1 text-[13px] text-[#6B7280]">{desc}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

type Tone = "primary" | "success" | "warning" | "danger" | "neutral" | "info";
const TONE: Record<Tone, string> = {
  primary: "bg-[#326891]/10 text-[#326891]",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-800",
  danger: "bg-red-50 text-red-700",
  neutral: "bg-[#F7F7F5] text-[#4B5563]",
  info: "bg-sky-50 text-sky-700",
};

export function StatusPill({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-[2px] px-2 py-0.5 text-[11px] font-semibold ${TONE[tone]}`}>
      {children}
    </span>
  );
}

export type KpiColor = "amber" | "green" | "red" | "blue";
const KPI_BG: Record<KpiColor, string> = {
  amber: "bg-[#F1BE3E]",
  green: "bg-[#33C2A0]",
  red: "bg-[#F2564B]",
  blue: "bg-[#4C8DD6]",
};

export function KpiCard({
  label, value, sub, icon, color, accent = false,
}: { label: string; value: string; sub?: string; icon?: ReactNode; color?: KpiColor; accent?: boolean }) {
  const filled = !!color || accent;
  const bg = color ? KPI_BG[color] : accent ? "bg-[#121212]" : "";
  return (
    <Card className={filled ? `${bg} border-transparent` : ""}>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className={`text-[12px] font-bold uppercase tracking-wider ${filled ? "text-white" : "text-[#6B7280]"}`}>
            {label}
          </span>
          {icon && <span className={filled ? "text-white/80" : "text-[#326891]"}>{icon}</span>}
        </div>
        <div className={`mt-2 text-[30px] font-bold tabular-nums tracking-tight ${filled ? "text-white" : "text-[#121212]"}`}>
          {value}
        </div>
        {sub && <div className={`mt-1 text-[13px] font-semibold ${filled ? "text-white/90" : "text-[#6B7280]"}`}>{sub}</div>}
      </div>
    </Card>
  );
}

export function Btn({
  children, onClick, variant = "default", size = "md", className = "", type = "button", disabled,
}: {
  children: ReactNode; onClick?: () => void; variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg"; className?: string; type?: "button" | "submit"; disabled?: boolean;
}) {
  const variants = {
    default: "bg-[#121212] text-white hover:bg-[#333333] disabled:bg-[#E2E2E2] disabled:text-[#9CA3AF]",
    outline: "border border-[#E2E2E2] bg-white hover:bg-[#F7F7F5] text-[#121212]",
    ghost: "hover:bg-[#F7F7F5] text-[#121212]",
    destructive: "bg-red-600 text-white hover:bg-red-500",
  };
  const sizes = {
    sm: "h-[27px] px-2.5 text-xs",
    md: "h-[34px] px-3.5 text-[13px]",
    lg: "h-[37px] px-5 text-sm",
  };
  return (
    <button
      type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 rounded-[2px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#326891] focus-visible:ring-offset-1 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export function EmptyState({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[2px] border border-dashed border-[#E2E2E2] bg-[#F7F7F5] px-6 py-12 text-center">
      <p className="text-sm font-semibold text-[#4B5563]">{title}</p>
      {desc && <p className="mt-1 text-[12px] text-[#9CA3AF]">{desc}</p>}
    </div>
  );
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between border-b border-[#121212] pb-1.5">
      <h2 className="text-[15px] font-bold tracking-tight text-[#121212]">{children}</h2>
      {right}
    </div>
  );
}

// AI 기능 표식 (데모: 시연용 목업임을 정직하게)
export function AiBadge({ label = "AI" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[2px] bg-gradient-to-r from-[#326891] to-[#121212] px-2 py-0.5 text-[10px] font-bold text-white">
      ✦ {label}
    </span>
  );
}
