"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard, PhoneCall, ClipboardList, Truck, Boxes, Tags, Building2,
  FileText, BarChart3, Search, Bell, Settings2, CalendarDays,
} from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";

const groups = [
  {
    label: "운영",
    items: [
      { href: "/", label: "대시보드", icon: LayoutDashboard },
      { href: "/orders/new", label: "주문 접수", icon: PhoneCall },
      { href: "/orders", label: "주문 목록", icon: ClipboardList },
      { href: "/shipping", label: "출고·발송", icon: Truck },
    ],
  },
  {
    label: "재고 · 마스터",
    items: [
      { href: "/inventory", label: "재고", icon: Boxes },
      { href: "/items", label: "품목·단가", icon: Tags },
      { href: "/customers", label: "거래처", icon: Building2 },
    ],
  },
  {
    label: "문서 · 분석",
    items: [
      { href: "/documents", label: "견적서·거래명세서", icon: FileText },
      { href: "/reports", label: "집계", icon: BarChart3 },
    ],
  },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { db, reset } = useStore();
  const { lowStock } = useDerived();
  const waiting = db.orders.filter((o) => o.status !== "출고완료").length;

  return (
    <div className="flex min-h-svh bg-page">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-[218px] flex-col border-r border-line bg-surface no-print">
        <div className="flex h-14 items-center gap-2.5 border-b border-line px-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-dark text-[13px] font-bold text-white">
            DS
          </span>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-ink">대성기계</div>
            <div className="text-[10px] text-muted">통합 운영 시스템</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3">
          {groups.map((g) => (
            <div key={g.label} className="mb-4">
              <div className="px-2 pb-1.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">{g.label}</div>
              <ul className="space-y-0.5">
                {g.items.map((it) => {
                  const active = path === it.href;
                  const Icon = it.icon;
                  return (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        className={clsx(
                          "relative flex items-center gap-2 rounded-[5px] px-2 py-[7px] text-[12.5px] transition-colors duration-150",
                          active
                            ? "bg-primary-soft font-semibold text-primary"
                            : "text-muted-strong hover:bg-soft hover:text-ink"
                        )}
                      >
                        {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-primary" />}
                        <Icon className="h-[15px] w-[15px] shrink-0" />
                        <span className="truncate">{it.label}</span>
                        {it.href === "/shipping" && waiting > 0 && (
                          <span className="ml-auto rounded-[4px] bg-accent-soft px-1 text-[10px] font-bold text-accent">{waiting}</span>
                        )}
                        {it.href === "/inventory" && lowStock.length > 0 && (
                          <span className="ml-auto rounded-[4px] bg-danger-soft px-1 text-[10px] font-bold text-danger">{lowStock.length}</span>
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
            <Settings2 className="h-3.5 w-3.5" />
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
            2026년 9월 마감 진행중
          </span>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                placeholder="주문번호 · 거래처 · 품번 검색"
                className="h-[32px] w-[230px] rounded-[5px] border border-line bg-surface pl-8 pr-2.5 text-[12px] text-ink placeholder:text-[#9AA5B4] hover:border-line-strong focus:border-primary focus:outline-none"
              />
            </div>
            <button className="relative rounded-[5px] p-1.5 text-muted transition-colors hover:bg-soft hover:text-ink" aria-label="알림">
              <Bell className="h-4 w-4" />
              {lowStock.length > 0 && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-danger" />}
            </button>
            <div className="flex items-center gap-2 border-l border-line pl-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-dark-soft text-[11px] font-bold text-dark">김</span>
              <div className="leading-tight">
                <div className="text-[12px] font-semibold text-ink">김영수</div>
                <div className="text-[10px] text-muted">영업관리팀</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5">{children}</main>
      </div>
    </div>
  );
}
