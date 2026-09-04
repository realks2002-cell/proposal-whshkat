"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function tint(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function GradientArt({
  emoji,
  from,
  to,
  className,
  emojiClass,
}: {
  emoji: string;
  from: string;
  to: string;
  className?: string;
  emojiClass?: string;
}) {
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: "radial-gradient(60% 60% at 25% 20%, rgba(255,255,255,0.4), transparent 60%)" }}
      />
      <span className={cn("relative", emojiClass)}>{emoji}</span>
    </div>
  );
}

export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-3">
      <h2 className="text-base font-bold tracking-tight text-ink">{children}</h2>
      {sub && <p className="mt-0.5 text-xs text-muted">{sub}</p>}
    </div>
  );
}

export function wonFormat(n: number): string {
  return n.toLocaleString("ko-KR");
}
