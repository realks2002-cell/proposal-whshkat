"use client";

import { Signal, Wifi, BatteryFull, ChevronLeft } from "lucide-react";
import { clsx } from "clsx";
import type { ReactNode } from "react";

export function Phone({ children, tabbar, tone = "light" }: { children: ReactNode; tabbar?: ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className="flex min-h-[calc(100dvh-56px)] items-center justify-center bg-[radial-gradient(120%_120%_at_50%_0%,#EDF4F6_0%,#E1EBEF_60%,#D8E4E9_100%)] px-4 py-8">
      <div className="relative h-[704px] w-[360px] shrink-0 rounded-[34px] border-[8px] border-[#10181C] bg-[#10181C] shadow-[0_36px_80px_-28px_rgba(15,28,34,0.55)]">
        <span className="pointer-events-none absolute -left-[8px] top-[120px] h-12 w-[3px] rounded-l-sm bg-[#10181C]" />
        <span className="pointer-events-none absolute -left-[8px] top-[184px] h-12 w-[3px] rounded-l-sm bg-[#10181C]" />
        <span className="pointer-events-none absolute -right-[8px] top-[150px] h-16 w-[3px] rounded-r-sm bg-[#10181C]" />
        <div className={clsx("relative h-[688px] w-[344px] overflow-hidden rounded-[26px]", tone === "dark" ? "bg-[#0F1C22]" : "bg-bg")}>
          <div className={clsx("relative z-30 flex h-9 shrink-0 items-center justify-between px-5", tone === "dark" ? "bg-[#0F1C22] text-white" : "bg-bg text-ink")}>
            <span className="text-[12px] font-semibold tracking-tight">9:41</span>
            <span className="absolute left-1/2 top-1.5 h-4 w-[80px] -translate-x-1/2 rounded-full bg-[#10181C]" aria-hidden />
            <span className="flex items-center gap-1">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <BatteryFull className="h-4 w-4" />
            </span>
          </div>
          <div className="flex h-[652px] flex-col">
            <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain">{children}</div>
            {tabbar}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppBar({ title, onBack, right }: { title: string; onBack?: () => void; right?: ReactNode }) {
  return (
    <div className="sticky top-0 z-20 flex h-12 items-center gap-1 border-b border-line bg-bg/95 px-2 backdrop-blur">
      {onBack ? (
        <button onClick={onBack} aria-label="뒤로" className="press flex h-9 w-9 items-center justify-center rounded-[10px] text-ink hover:bg-soft">
          <ChevronLeft className="h-5 w-5" />
        </button>
      ) : (
        <span className="w-2" />
      )}
      <span className="flex-1 truncate text-[15px] font-bold tracking-tight">{title}</span>
      {right}
    </div>
  );
}

export function TabBar({
  current, go,
}: { current: string; go: (k: "home" | "prescriptions" | "pharmacy" | "my") => void }) {
  const items = [
    { k: "home" as const, label: "홈", icon: "M3 10.5 12 3l9 7.5V21H3z" },
    { k: "prescriptions" as const, label: "처방전", icon: "M6 3h9l5 5v13H6z" },
    { k: "pharmacy" as const, label: "약국", icon: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" },
    { k: "my" as const, label: "내 진료", icon: "M4 20a8 8 0 0 1 16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
  ];
  return (
    <nav className="flex h-[58px] shrink-0 items-stretch border-t border-line bg-bg">
      {items.map((it) => {
        const active = current === it.k;
        return (
          <button
            key={it.k}
            onClick={() => go(it.k)}
            className={clsx(
              "press flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold",
              active ? "text-primary" : "text-muted hover:text-ink",
            )}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.1 : 1.7} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d={it.icon} />
            </svg>
            {it.label}
          </button>
        );
      })}
    </nav>
  );
}
