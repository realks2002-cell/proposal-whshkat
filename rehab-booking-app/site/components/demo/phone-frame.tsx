"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type PhoneTab = { icon: LucideIcon; label: string };

export function PhoneFrame({
  children,
  tabs,
  activeTab = 0,
}: {
  children: ReactNode;
  tabs: PhoneTab[];
  activeTab?: number;
}) {
  return (
    <div className="flex justify-center sm:py-4">
      <div className="w-full max-w-[402px] sm:w-[402px] sm:shrink-0 sm:rounded-[46px] sm:bg-[#14121c] sm:p-[12px] sm:shadow-[0_28px_64px_-24px_rgba(20,18,28,0.55)]">
        <div className="phone-viewport relative flex h-[720px] flex-col overflow-hidden rounded-[16px] bg-[#F6F8FC] sm:h-[760px] sm:rounded-[34px]">
          <div className="relative hidden h-8 shrink-0 bg-[#F6F8FC] sm:block">
            <span className="absolute left-1/2 top-2 h-5 w-[96px] -translate-x-1/2 rounded-full bg-[#14121c]" />
          </div>

          <div className="phone-scope min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-4 pt-3">
            {children}
          </div>

          <nav className="grid shrink-0 grid-cols-5 border-t border-line bg-surface/95 px-1 pb-1.5 pt-1.5 backdrop-blur-sm">
            {tabs.map((t, i) => {
              const Icon = t.icon;
              const active = i === activeTab;
              return (
                <span
                  key={t.label}
                  className={
                    "flex flex-col items-center gap-0.5 rounded-[6px] py-1 text-[10px] font-semibold " +
                    (active ? "text-primary" : "text-muted")
                  }
                >
                  <Icon className="size-[18px]" strokeWidth={active ? 2.4 : 1.9} />
                  {t.label}
                </span>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
