"use client";

import { clsx } from "clsx";
import type { ReactNode } from "react";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={clsx(
        "rounded-[5px] border border-[#D7D7D7] bg-white shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHead({
  title,
  right,
  sub,
}: {
  title: string;
  right?: ReactNode;
  sub?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-[#D7D7D7] px-4 py-2.5">
      <div className="flex items-baseline gap-2">
        <h2 className="text-[13px] font-semibold text-[#091413]">{title}</h2>
        {sub && <span className="text-[11px] text-[#9CA3AF]">{sub}</span>}
      </div>
      {right}
    </div>
  );
}

export function Button({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: {
  variant?: "default" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const variants = {
    default: "bg-[#447D9B] text-white hover:bg-[#366379] disabled:bg-[#D7D7D7]",
    outline:
      "border border-[#D7D7D7] bg-white text-[#091413] hover:bg-[#F5F5F5] disabled:text-[#9CA3AF]",
    ghost: "text-[#091413] hover:bg-[#F5F5F5]",
    dark: "bg-[#273F4F] text-white hover:bg-[#1c2e3a]",
  };
  const sizes = {
    sm: "h-[27px] px-2.5 text-[11px]",
    md: "h-[34px] px-3.5 text-[13px]",
    lg: "h-[37px] px-5 text-sm",
  };
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#447D9B] focus-visible:ring-offset-1 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={clsx(
        "h-[34px] w-full rounded-[5px] border border-[#D7D7D7] bg-white px-3 text-[13px] text-[#091413] outline-none placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#447D9B]",
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <select
      className={clsx(
        "h-[30px] rounded-[5px] border border-[#D7D7D7] bg-white px-2 text-[12px] text-[#091413] outline-none focus:ring-2 focus:ring-[#447D9B]",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

type Tone = "primary" | "accent" | "dark" | "success" | "warn" | "danger" | "muted";

const toneClass: Record<Tone, string> = {
  primary: "bg-[#447D9B]/10 text-[#2f5a71] border-[#447D9B]/25",
  accent: "bg-[#FE7743]/12 text-[#c4491d] border-[#FE7743]/30",
  dark: "bg-[#273F4F] text-white border-[#273F4F]",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warn: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-red-50 text-red-700 border-red-200",
  muted: "bg-[#F5F5F5] text-[#6B7280] border-[#D7D7D7]",
};

export function Badge({
  tone = "muted",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-[5px] border px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap",
        toneClass[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function PageTitle({
  title,
  right,
}: {
  title: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-xl font-bold tracking-tight text-[#091413]">{title}</h1>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  );
}

export function Kpi({
  label,
  value,
  delta,
  deltaTone = "muted",
  foot,
  icon,
  accent,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: Tone;
  foot?: string;
  icon?: ReactNode;
  accent?: boolean;
}) {
  return (
    <Card className={clsx("px-4 py-3.5", accent && "border-[#273F4F] bg-[#273F4F]")}>
      <div className="flex items-start justify-between">
        <p
          className={clsx(
            "text-[11px] font-medium",
            accent ? "text-white/70" : "text-[#6B7280]"
          )}
        >
          {label}
        </p>
        <span className={accent ? "text-white/60" : "text-[#9CA3AF]"}>{icon}</span>
      </div>
      <p
        className={clsx(
          "mt-1.5 text-[26px] leading-none font-bold tabular-nums tracking-tight",
          accent ? "text-white" : "text-[#091413]"
        )}
      >
        {value}
      </p>
      <div className="mt-2 flex items-center gap-1.5">
        {delta && <Badge tone={accent ? "accent" : deltaTone}>{delta}</Badge>}
        {foot && (
          <span
            className={clsx(
              "text-[11px]",
              accent ? "text-white/60" : "text-[#9CA3AF]"
            )}
          >
            {foot}
          </span>
        )}
      </div>
    </Card>
  );
}

export function Th({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <th
      className={clsx(
        "border-b border-[#D7D7D7] bg-[#F5F5F5] px-3 py-2 text-left text-[11px] font-semibold whitespace-nowrap text-[#6B7280]",
        className
      )}
    >
      {children}
    </th>
  );
}

export function Td({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <td
      className={clsx(
        "border-b border-[#EDEDED] px-3 py-2 text-xs whitespace-nowrap text-[#091413]",
        className
      )}
    >
      {children}
    </td>
  );
}
