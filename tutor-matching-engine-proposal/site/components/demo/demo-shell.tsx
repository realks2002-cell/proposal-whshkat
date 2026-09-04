"use client";

import { Sparkles, History, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export type DemoTab = "engine" | "history";

export function DemoShell({
  activeTab,
  onTabChange,
  onReset,
  historyCount,
  children,
}: {
  activeTab: DemoTab;
  onTabChange: (t: DemoTab) => void;
  onReset: () => void;
  historyCount: number;
  children: React.ReactNode;
}) {
  const tabs: { id: DemoTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "engine", label: "추천 엔진", icon: Sparkles },
    { id: "history", label: "매칭 이력", icon: History },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-10 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-primary text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold tracking-tight text-ink">
              강사 매칭 추천 엔진
            </span>
          </div>

          <nav className="flex items-center gap-1 rounded-[5px] bg-soft p-1">
            {tabs.map((t) => {
              const active = t.id === activeTab;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onTabChange(t.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    active ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
                  )}
                >
                  <t.icon className="h-4 w-4" />
                  {t.label}
                  {t.id === "history" && historyCount > 0 && (
                    <span className="rounded-full bg-primary/10 px-1.5 text-xs font-semibold tabular-nums text-primary">
                      {historyCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 rounded-[5px] border border-line px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:border-primary/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            초기화
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-6">{children}</main>
    </div>
  );
}
