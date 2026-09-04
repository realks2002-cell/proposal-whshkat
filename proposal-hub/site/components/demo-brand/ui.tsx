"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

export const BASE = "/brand-demo-7c4e19/demo";

export function Pill({ tone = "brand", children, className }: {
  tone?: "brand" | "soft" | "grad" | "ok" | "warn"; children: React.ReactNode; className?: string;
}) {
  const t = {
    brand: "bg-[var(--brand-soft)] text-[var(--brand)]",
    soft: "bg-[var(--soft)] text-[var(--ink-2)]",
    grad: "grad-btn text-white",
    ok: "bg-emerald-50 text-emerald-700",
    warn: "bg-amber-50 text-amber-800",
  }[tone];
  return <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold", t, className)}>{children}</span>;
}

export function Btn({ variant = "grad", size = "lg", className, ...rest }: {
  variant?: "grad" | "solid" | "out" | "ghost"; size?: "lg" | "sm";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const v = {
    grad: "grad-btn text-white",
    solid: "bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]",
    out: "bg-white text-[var(--ink)] border border-[var(--line)] hover:bg-[var(--soft)]",
    ghost: "text-[var(--brand)]",
  }[variant];
  const s = size === "lg" ? "h-[50px] px-6 text-[16px]" : "h-10 px-[18px] text-[14px]";
  return <button className={clsx("btn inline-flex items-center justify-center gap-2 rounded-full font-semibold disabled:opacity-40 disabled:cursor-not-allowed", v, s, className)} {...rest} />;
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={clsx("rounded-2xl border border-[var(--line)] bg-white", className)}>{children}</div>;
}

const NAV = [
  { href: "", label: "홈" },
  { href: "/mobile", label: "모바일 앱" },
  { href: "/today", label: "오늘의 고전" },
  { href: "/library", label: "나의 서재" },
  { href: "/weekly", label: "위클리 리포트" },
];

export function TopNav() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href={BASE} className="flex items-center gap-2.5">
          <span className="grad-btn grid h-8 w-8 place-items-center rounded-[10px] text-[15px] font-black text-white">古</span>
          <span className="text-[18px] font-extrabold tracking-tight">오늘의 고전</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => {
            const href = `${BASE}${n.href}`;
            const on = path === href;
            return (
              <Link key={href} href={href}
                className={clsx("rounded-full px-4 py-2 text-[15px] transition-colors",
                  on ? "bg-[var(--brand-soft)] font-semibold text-[var(--brand)]" : "text-[var(--muted)] hover:text-[var(--ink)]")}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Pill tone="soft" className="hidden sm:inline-flex">7일 무료</Pill>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--soft)] text-[13px] font-bold text-[var(--ink-2)]">지현</span>
        </div>
      </div>
    </header>
  );
}

export function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[360px] max-w-full">
      <div className="overflow-hidden rounded-[34px] border-[8px] border-[#141221] bg-[#141221] shadow-2xl">
        <div className="relative flex items-center justify-between bg-white px-5 pt-1.5 pb-1">
          <span className="text-[10px] font-semibold tabular-nums text-[var(--ink)]">9:41</span>
          <span className="absolute left-1/2 top-1 h-[16px] w-[80px] -translate-x-1/2 rounded-full bg-[#141221]" />
          <span className="text-[10px] font-semibold text-[var(--ink)]">100%</span>
        </div>
        {/* 344 × 688 = 1 : 2.00. 뷰포트에 따라 늘어나지 않도록 고정 */}
        <div className="h-[688px] overflow-y-auto overscroll-contain bg-white">{children}</div>
        <div className="flex justify-center bg-white py-2">
          <span className="h-[4px] w-[104px] rounded-full bg-[var(--line)]" />
        </div>
      </div>
    </div>
  );
}
