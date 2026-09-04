"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

export type Tone = "wait" | "prog" | "done" | "alert" | "soft";

const TONE: Record<Tone, string> = {
  wait: "bg-[#F1F1F4] text-[#5B5B66] border-[#E1E1E8]",
  prog: "bg-[#EAF0FF] text-[#1D4ED8] border-[#C9DAFF]",
  done: "bg-[#E7F6EF] text-[#0F766E] border-[#BFE7D8]",
  alert: "bg-[#FDECEC] text-[#B42318] border-[#F8CFCB]",
  soft: "bg-[#F4F2FF] text-[#4C3FA8] border-[#E0DAF7]",
};

export function Badge({
  tone = "wait",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[5px] border px-2 py-[3px] text-[11px] font-semibold leading-none whitespace-nowrap",
        TONE[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export const inputCls =
  "w-full rounded-[5px] border border-line bg-white px-3 py-2 text-[13px] text-ink outline-none transition-colors placeholder:text-[#A6A2B8] focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-[#F7F7FA] disabled:text-muted";

export const labelCls =
  "mb-1.5 block text-[12px] font-semibold text-muted tracking-wide";

export function Field({
  label,
  children,
  hint,
  className,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className={labelCls}>{label}</label>
      {children}
      {hint ? <p className="mt-1 text-[11px] text-muted">{hint}</p> : null}
    </div>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline" | "accent" | "danger";
  size?: "sm" | "md";
}) {
  const base =
    "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-45";
  const sizes = {
    sm: "px-2.5 py-1.5 text-[12px]",
    md: "px-4 py-2.5 text-[13px]",
  };
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover active:scale-[0.99]",
    accent: "bg-accent text-white hover:brightness-110 active:scale-[0.99]",
    outline: "border border-line bg-white text-ink hover:bg-soft",
    ghost: "text-muted hover:bg-soft hover:text-ink",
    danger: "border border-[#F8CFCB] bg-white text-[#B42318] hover:bg-[#FDECEC]",
  };
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...props} />
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", h);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-[#1A1726]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className={cn(
          "relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[10px] border border-line bg-white shadow-2xl sm:rounded-[5px]",
          wide ? "sm:max-w-4xl" : "sm:max-w-lg"
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <h3 className="text-[15px] font-bold text-ink">{title}</h3>
            {subtitle ? (
              <p className="mt-0.5 text-[12px] text-muted">{subtitle}</p>
            ) : null}
          </div>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="rounded-[5px] p-1 text-muted transition-colors hover:bg-soft hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? (
          <div className="flex items-center justify-end gap-2 border-t border-line bg-[#FAFAFC] px-5 py-3">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[5px] border border-line bg-white",
        className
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
    <div className="mb-3 flex items-center justify-between gap-4">
      <h2 className="text-[15px] font-bold tracking-tight text-ink">{children}</h2>
      {right}
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[160px] items-center justify-center rounded-[5px] border border-dashed border-line bg-[#FAFAFC] px-6 text-center text-[13px] text-muted">
      {children}
    </div>
  );
}
