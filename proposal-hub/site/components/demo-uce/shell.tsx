"use client";

import { Role } from "@/lib/demo-uce/data";
import { useDemo } from "@/lib/demo-uce/store";
import { cn } from "@/lib/utils";
import { Building2, Gavel, RotateCcw, ShieldCheck, User, Wrench } from "lucide-react";

const TABS: { role: Role; label: string; icon: typeof User }[] = [
  { role: "consumer", label: "소비자", icon: User },
  { role: "buyer", label: "바이어", icon: Gavel },
  { role: "sales", label: "영업팀", icon: Wrench },
  { role: "admin", label: "어드민", icon: ShieldCheck },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const { state, dispatch } = useDemo();

  return (
    <div className="min-h-screen bg-[#F7F8FB]">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-[5px] bg-primary text-white">
              <Building2 className="size-4" strokeWidth={2.2} />
            </span>
            <span className="text-sm font-bold tracking-tight text-ink">카엑스포트</span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => {
                if (window.confirm("데모 데이터를 시드 상태로 되돌립니다.")) {
                  dispatch({ type: "RESET" });
                }
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-[5px] border border-line px-2.5 text-xs font-semibold text-muted transition-colors duration-150 hover:border-muted/50 hover:text-ink focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
            >
              <RotateCcw className="size-3.5" />
              <span className="hidden sm:inline">데모 초기화</span>
            </button>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4">
            <nav className="scrollbar-none -mb-px flex gap-1 overflow-x-auto">
              {TABS.map((t) => {
                const active = state.role === t.role;
                const Icon = t.icon;
                return (
                  <button
                    key={t.role}
                    onClick={() => dispatch({ type: "SET_ROLE", role: t.role })}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150",
                      "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                      active
                        ? "border-primary text-primary"
                        : "border-transparent text-muted hover:text-ink",
                    )}
                  >
                    <Icon className="size-4" strokeWidth={2} />
                    {t.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-5 pb-16">{children}</main>
    </div>
  );
}
