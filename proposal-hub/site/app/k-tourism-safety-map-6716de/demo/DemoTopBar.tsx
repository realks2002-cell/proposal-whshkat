"use client";

import Link from "next/link";
import { Map, Upload, MapPinned, ArrowUpRight } from "lucide-react";
import { BASE } from "./data";

export function DemoTopBar({ active }: { active: "map" | "admin" }) {
  const tabs = [
    { key: "map", label: "공개 지도", href: `${BASE}/demo`, icon: Map },
    { key: "admin", label: "관리자 · 업로드", href: `${BASE}/demo/admin`, icon: Upload },
  ] as const;
  return (
    <header className="sticky top-0 z-[500] border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white">
            <MapPinned className="h-4 w-4" />
          </span>
          <span className="text-sm font-bold tracking-tight text-ink">K-관광안심지도</span>
          <span className="hidden rounded-full bg-soft px-2 py-0.5 text-[11px] font-medium text-primary sm:inline">
            동작 데모 · 로그인/DB 없음
          </span>
        </div>
        <nav className="flex items-center gap-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const on = active === t.key;
            return (
              <Link
                key={t.key}
                href={t.href}
                className={`flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  on ? "bg-primary text-white" : "text-muted hover:bg-soft hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </Link>
            );
          })}
          <Link
            href={BASE}
            className="ml-1 hidden items-center gap-1 rounded-[5px] border border-line px-3 py-1.5 text-[13px] font-medium text-muted hover:text-ink sm:flex"
          >
            제안서 <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
