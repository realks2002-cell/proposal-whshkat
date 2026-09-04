"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard, Users, Shuffle, PhoneCall, Inbox, FileSignature,
  BarChart3, SlidersHorizontal, Search, Bell, CalendarDays, RotateCcw,
} from "lucide-react";
import { useStore, TODAY } from "@/lib/store";
import { todayCalls } from "@/lib/stats";

const groups = [
  {
    label: "영업",
    items: [
      { href: "/", label: "대시보드", icon: LayoutDashboard },
      { href: "/leads", label: "고객DB", icon: Users },
      { href: "/assign", label: "DB 배분", icon: Shuffle },
      { href: "/consult", label: "상담 관리", icon: PhoneCall },
      { href: "/opendb", label: "오픈DB", icon: Inbox },
      { href: "/contracts", label: "계약·출고", icon: FileSignature },
    ],
  },
  {
    label: "분석 · 설정",
    items: [
      { href: "/stats", label: "통계", icon: BarChart3 },
      { href: "/admin", label: "시스템 관리", icon: SlidersHorizontal },
    ],
  },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { db, me, picksToday, reset, setMe } = useStore();

  const unassigned = db.leads.filter((l) => !l.repId && !l.isOpen).length;
  const openPool = db.leads.filter((l) => l.isOpen).length;
  const calls = todayCalls(db, TODAY).length;
  const badge: Record<string, number> = { "/assign": unassigned, "/opendb": openPool, "/consult": calls };

  return (
    <div className="flex min-h-svh bg-page">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-[218px] flex-col border-r border-line bg-surface no-print">
        <div className="flex h-14 items-center gap-2.5 border-b border-line px-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-dark text-[12px] font-bold text-white">
            CR
          </span>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-ink">카로드 모빌리티</div>
            <div className="text-[10px] text-muted">장기렌트·리스 영업 CRM</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3">
          {groups.map((g) => (
            <div key={g.label} className="mb-4">
              <div className="px-2 pb-1.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">{g.label}</div>
              <ul className="space-y-0.5">
                {g.items.map((it) => {
                  const active = it.href === "/" ? path === "/" : path.startsWith(it.href);
                  const Icon = it.icon;
                  const n = badge[it.href] ?? 0;
                  return (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        className={clsx(
                          "relative flex items-center gap-2 rounded-[5px] px-2 py-[7px] text-[12.5px] transition-colors duration-150",
                          active ? "bg-primary-soft font-semibold text-primary" : "text-muted-strong hover:bg-soft hover:text-ink"
                        )}
                      >
                        {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-primary" />}
                        <Icon className="h-[15px] w-[15px] shrink-0" />
                        <span className="truncate">{it.label}</span>
                        {n > 0 && (
                          <span
                            className={clsx(
                              "ml-auto rounded-[4px] px-1 text-[10px] font-bold",
                              it.href === "/opendb" ? "bg-danger-soft text-danger" : "bg-accent-soft text-accent"
                            )}
                          >
                            {n}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-line px-3 py-2.5">
          <button
            onClick={reset}
            className="flex w-full items-center gap-1.5 rounded-[5px] px-2 py-1.5 text-[11px] text-muted transition-colors hover:bg-soft hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            데이터 초기화
          </button>
        </div>
      </aside>

      <div className="ml-[218px] flex min-h-svh flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-surface px-5 no-print">
          <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-line bg-soft px-2 py-1 text-[11.5px] font-semibold text-muted-strong">
            <CalendarDays className="h-3.5 w-3.5" />
            {TODAY.replace(/-/g, ".")}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-primary-line bg-primary-soft px-2 py-1 text-[11.5px] font-semibold text-primary">
            오늘 재통화 {calls}건
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#F2C9C9] bg-danger-soft px-2 py-1 text-[11.5px] font-semibold text-danger">
            오픈DB {openPool}건
          </span>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                placeholder="고객명 · 연락처 · Lead ID"
                className="h-[32px] w-[210px] rounded-[5px] border border-line bg-surface pl-8 pr-2.5 text-[12px] text-ink placeholder:text-[#9AA5B4] hover:border-line-strong focus:border-primary focus:outline-none"
              />
            </div>
            <button className="relative rounded-[5px] p-1.5 text-muted transition-colors hover:bg-soft hover:text-ink" aria-label="알림">
              <Bell className="h-4 w-4" />
              {unassigned > 0 && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-danger" />}
            </button>
            <div className="flex items-center gap-2 border-l border-line pl-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-dark-soft text-[11px] font-bold text-dark">
                {me.name[0]}
              </span>
              <select
                value={me.id}
                onChange={(e) => setMe(e.target.value)}
                aria-label="사용자 전환"
                className="h-[30px] cursor-pointer rounded-[5px] border border-line bg-surface px-1.5 text-[12px] font-semibold text-ink hover:bg-soft focus:border-primary focus:outline-none"
              >
                {db.reps.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} · {r.role}
                  </option>
                ))}
              </select>
              <span className="rounded-[4px] bg-soft px-1.5 py-0.5 text-[10.5px] font-bold text-muted-strong">
                오픈DB {picksToday}/{me.dailyLimit}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5">{children}</main>
      </div>
    </div>
  );
}
