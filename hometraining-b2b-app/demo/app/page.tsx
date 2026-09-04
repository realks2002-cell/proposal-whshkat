"use client";

import { useState } from "react";
import AppShell from "@/components/app/AppShell";
import AdminReport from "@/components/admin/AdminReport";

export default function Page() {
  const [view, setView] = useState<"app" | "admin">("app");

  return (
    <main className="scope-app min-h-screen px-4 py-8 lg:px-8 lg:py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
        <div className="flex justify-center lg:hidden">
          <div className="inline-flex rounded-token border border-line bg-surface p-1">
            {(["app", "admin"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={`rounded-token px-5 py-2 text-[14px] font-semibold transition-colors duration-150 ${
                  view === v ? "bg-accent text-accentfg" : "text-muted"
                }`}
              >
                {v === "app" ? "앱" : "관리자"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
          <div className={view === "app" ? "shrink-0" : "hidden shrink-0 lg:block"}>
            <AppShell />
          </div>
          <div className={`w-full max-w-[1000px] ${view === "admin" ? "" : "hidden lg:block"}`}>
            <AdminReport />
          </div>
        </div>
      </div>
    </main>
  );
}
