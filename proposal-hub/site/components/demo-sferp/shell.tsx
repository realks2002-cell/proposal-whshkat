"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard, CalendarDays, ClipboardCheck, FolderOpen, Database,
  ShieldCheck, Bell, ChevronDown, Smartphone, Building2, RotateCcw,
} from "lucide-react";
import { reset } from "./store";

const BASE = "/safety-inspection-3d91c7/demo";

type NavItem = { href: string; label: string; icon: React.ElementType; badge?: string };

const GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "관리자",
    items: [
      { href: "", label: "대시보드", icon: LayoutDashboard },
      { href: "/schedule", label: "일정 배정", icon: CalendarDays },
      { href: "/approval", label: "승인함", icon: ClipboardCheck },
      { href: "/documents", label: "보고서 보관함", icon: FolderOpen },
      { href: "/master", label: "기준정보", icon: Database },
    ],
  },
  {
    label: "현장 직원",
    items: [{ href: "/field", label: "현장 보고서 작성", icon: Smartphone, badge: "모바일" }],
  },
  {
    label: "고객사",
    items: [{ href: "/client", label: "우리 사업장 보고서", icon: Building2 }],
  },
];

function Sidebar() {
  const path = usePathname();
  return (
    <aside className="hidden w-[212px] shrink-0 flex-col border-r border-[#E2E8F0] bg-white md:flex">
      <div className="flex h-[52px] items-center gap-2 border-b border-[#E2E8F0] px-4">
        <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-[#1D4ED8] text-white">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[13px] font-bold text-[#0F172A]">SafeCheck</p>
          <p className="text-[9px] text-[#94A3B8]">점검 대행 ERP</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        {GROUPS.map((g) => (
          <div key={g.label} className="mb-4">
            <p className="px-2 pb-1.5 text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase">{g.label}</p>
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const href = `${BASE}${it.href}`;
                const on = path === href;
                const Icon = it.icon;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={clsx(
                        "flex items-center gap-2 rounded-[5px] px-2 py-[7px] text-[12px] transition-colors",
                        on ? "bg-[#1D4ED8] font-semibold text-white" : "text-[#334155] hover:bg-[#F8FAFC]"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="flex-1">{it.label}</span>
                      {it.badge && (
                        <span className={clsx("rounded-sm px-1 text-[8px] font-semibold", on ? "bg-white/20 text-white" : "bg-[#B45309]/12 text-[#B45309]")}>
                          {it.badge}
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

      <button
        onClick={() => reset()}
        className="m-2.5 flex items-center justify-center gap-1.5 rounded-[5px] border border-[#E2E8F0] py-1.5 text-[11px] text-[#64748B] hover:bg-[#F8FAFC]"
      >
        <RotateCcw className="h-3 w-3" /> 데모 데이터 초기화
      </button>
    </aside>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh bg-[#F8FAFC]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-white px-4">
          <div className="flex items-center gap-2 md:hidden">
            <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-[#1D4ED8] text-white"><ShieldCheck className="h-3.5 w-3.5" /></span>
            <span className="text-[13px] font-bold text-[#0F172A]">SafeCheck</span>
          </div>
          <span className="hidden rounded-[5px] border border-[#E2E8F0] px-2 py-1 text-[11px] text-[#334155] tabular-nums md:inline">
            2026년 8월 27일 · 오늘 방문 4건
          </span>
          <div className="flex items-center gap-3">
            <button className="relative rounded-[5px] p-1.5 text-[#334155] hover:bg-[#F8FAFC]">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#B45309]" />
            </button>
            <div className="flex items-center gap-2 border-l border-[#E2E8F0] pl-3">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-[#E2E8F0] text-[10px] font-semibold text-[#0F172A]">한지</div>
              <div className="leading-tight">
                <p className="text-[12px] font-medium text-[#0F172A]">한지원 팀장</p>
                <p className="text-[10px] text-[#94A3B8]">점검관리팀 · 관리자</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-[#94A3B8]" />
            </div>
          </div>
        </header>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
