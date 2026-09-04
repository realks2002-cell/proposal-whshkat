"use client";

import { useState } from "react";
import { Heart, RotateCcw, Smartphone, Monitor } from "lucide-react";
import { DemoProvider, useDemo } from "@/lib/demo-store";
import { UserApp } from "@/components/demo/user-app";
import { AdminView } from "@/components/demo/admin-view";
import { focusRing } from "@/components/demo/ui";
import { cn } from "@/lib/utils";

type Mode = "app" | "admin";

const MODES: { k: Mode; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { k: "app", label: "사용자 앱", icon: Smartphone },
  { k: "admin", label: "관리자 백오피스", icon: Monitor },
];

function Shell() {
  const [mode, setMode] = useState<Mode>("app");
  const { reset } = useDemo();

  return (
    <div className="min-h-screen bg-surface">
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-primary text-white">
              <Heart size={16} fill="currentColor" />
            </span>
            <span className="text-[16px] font-bold tracking-tight text-ink">
              Somae
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-[5px] border border-line bg-white p-0.5">
              {MODES.map((m) => {
                const Ico = m.icon;
                return (
                  <button
                    key={m.k}
                    onClick={() => setMode(m.k)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-[5px] px-3 py-2 text-[12px] font-semibold transition-colors sm:px-4 sm:text-[13px]",
                      focusRing,
                      mode === m.k
                        ? "bg-primary text-white"
                        : "text-muted hover:bg-soft hover:text-ink"
                    )}
                  >
                    <Ico size={14} />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={reset}
              aria-label="초기화"
              className={cn(
                "rounded-[5px] border border-line bg-white p-2.5 text-muted transition-colors hover:bg-soft hover:text-ink",
                focusRing
              )}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>
      </header>

      {mode === "app" ? (
        <div className="flex min-h-[calc(100vh-60px)] items-center justify-center px-4 py-10">
          <UserApp />
        </div>
      ) : (
        <AdminView />
      )}
    </div>
  );
}

export default function Page() {
  return (
    <DemoProvider>
      <Shell />
    </DemoProvider>
  );
}
