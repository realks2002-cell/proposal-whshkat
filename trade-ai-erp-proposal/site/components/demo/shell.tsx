"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, FileText, ClipboardList, Ship, Mails, Search,
  RotateCcw, Anchor, Sparkles, ArrowLeft, Bell, Database, AlertOctagon, Wallet, Gift,
  Calculator, Languages, FileBarChart,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";

const NAV = [
  { href: "/demo", label: "대시보드", icon: LayoutDashboard, group: "현황" },
  { href: "/demo/quotes", label: "견적서", icon: FileText, group: "영업·물류" },
  { href: "/demo/orders", label: "발주 관리 (PO)", icon: ClipboardList, group: "영업·물류" },
  { href: "/demo/shipments", label: "선적 스케줄", icon: Ship, group: "영업·물류" },
  { href: "/demo/claims", label: "클레임 관리", icon: AlertOctagon, group: "영업·물류" },
  { href: "/demo/mail", label: "AI 메일함", icon: Mails, badge: true, group: "AI 자동화" },
  { href: "/demo/search", label: "자연어 검색", icon: Search, ai: true, group: "AI 자동화" },
  { href: "/demo/finance", label: "매입·매출 재무", icon: Wallet, group: "재무·기준정보" },
  { href: "/demo/masters", label: "기준정보 관리", icon: Database, group: "재무·기준정보" },
  { href: "/demo/landed-cost", label: "도착원가 계산기", icon: Calculator, group: "무상 추천기능" },
  { href: "/demo/reply-draft", label: "다국어 회신 초안", icon: Languages, group: "무상 추천기능" },
  { href: "/demo/nl-report", label: "경영 요약 리포트", icon: FileBarChart, group: "무상 추천기능" },
  { href: "/demo/alerts", label: "알림 센터", icon: Bell, group: "무상 추천기능" },
];
const GROUPS = ["현황", "영업·물류", "AI 자동화", "재무·기준정보", "무상 추천기능"];

export function DemoShell({ children }: { children: ReactNode }) {
  const { state, dispatch } = useDemo();
  const pathname = usePathname();
  const router = useRouter();
  const [q, setQ] = useState("");

  const unreadMail = state.mails.filter((m) => m.status === "unread").length;
  const pendingMail = state.mails.filter((m) => m.status === "pending").length;

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/demo/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <div className="nyt flex min-h-svh bg-white text-[#121212]">
      {/* Sidebar */}
      <aside className="hidden w-[200px] shrink-0 flex-col border-r border-[#E2E2E2] bg-white md:flex">
        <div className="flex items-center gap-2.5 border-b-2 border-[#121212] px-4 py-4">
          <div className="flex h-8 w-8 items-center justify-center bg-[#121212] text-white">
            <Anchor className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="serif text-[16px] font-bold tracking-tight">TradeCore ERP</div>
            <div className="text-[9px] uppercase tracking-[0.14em] text-[#6B7280]">무역·수출입 통합관리</div>
          </div>
        </div>

        <nav className="flex flex-1 flex-col overflow-y-auto px-3 pt-3">
          {GROUPS.map((g) => (
            <div key={g} className="mb-3">
              <div className="mb-1.5 border-b border-[#121212] px-1 pb-1 text-[13px] font-bold tracking-[0.02em] text-[#121212]">{g}</div>
              {NAV.filter((i) => i.group === g).map((item) => {
                const active = item.href === "/demo" ? pathname === "/demo" : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href} href={item.href}
                    className={`-ml-px flex items-center gap-2.5 border-l-2 px-2.5 py-1.5 text-[13px] transition-colors ${
                      active
                        ? "border-[#121212] font-bold text-[#121212]"
                        : "border-transparent text-[#4B5563] hover:border-[#E2E2E2] hover:text-[#121212]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && unreadMail > 0 && (
                      <span className="rounded-[2px] bg-[#326891] px-1.5 py-0.5 text-[8px] font-semibold text-white">{unreadMail}</span>
                    )}
                    {item.ai && <Sparkles className="h-3 w-3 text-[#326891]" />}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="border-t-2 border-[#121212] p-3">
          <button
            onClick={() => { if (confirm("데모 데이터를 초기 상태로 되돌릴까요?")) dispatch({ type: "RESET" }); }}
            className="flex w-full items-center gap-2 px-2.5 py-2 text-[11px] text-[#6B7280] transition-colors hover:text-[#121212]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 데모 초기화
          </button>
          <Link href="/" className="mt-1 flex w-full items-center gap-2 px-2.5 py-2 text-[11px] text-[#6B7280] transition-colors hover:text-[#121212]">
            <ArrowLeft className="h-3.5 w-3.5" /> 제안서로 돌아가기
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-[#E2E2E2] bg-white/90 px-4 py-2.5 backdrop-blur">
          <form onSubmit={submitSearch} className="flex min-w-0 flex-1 items-center gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[2px] border border-[#E2E2E2] bg-white px-2.5 focus-within:ring-2 focus-within:ring-[#326891]">
              <Search className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
              <input
                value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="자연어로 검색 — 예: 일본 거래처 미회신 메일, 납기 임박 발주"
                className="h-9 min-w-0 flex-1 bg-transparent text-[13px] text-[#121212] outline-none placeholder:text-[#9CA3AF]"
              />
              <span className="hidden shrink-0 items-center gap-1 rounded-[2px] bg-[#326891]/10 px-1.5 py-0.5 text-[9px] font-bold text-[#326891] sm:flex">✦ AI</span>
            </div>
          </form>

          <div className="flex items-center gap-3">
            {/* 미회신 알림 */}
            <div className="relative hidden sm:block" title={`미회신 ${pendingMail}건`}>
              <Bell className="h-4 w-4 text-[#6B7280]" />
              {pendingMail > 0 && <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#326891]" />}
            </div>

            {/* 역할 토글 */}
            <div className="flex items-center rounded-[2px] border border-[#E2E2E2] p-0.5">
              {(["sales", "admin"] as const).map((r) => (
                <button
                  key={r} onClick={() => dispatch({ type: "SET_ROLE", role: r })}
                  className={`rounded-[2px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    state.role === r ? "bg-[#326891] text-white" : "text-[#6B7280] hover:bg-[#F7F7F5]"
                  }`}
                >
                  {r === "sales" ? "영업" : "관리자"}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* 데모 안내 배너 */}
        <div className="flex items-center gap-2 border-b border-[#326891]/20 bg-[#326891]/5 px-4 py-1.5 text-[11px] text-[#326891]">
          <Sparkles className="h-3 w-3" />
          시연용 데모 — 실제 데이터·로그인 없이 동작합니다. AI 분석/검색은 목업이며, 실제 구축 시 OpenAI API로 연동됩니다.
        </div>

        <main className="mx-auto w-full max-w-7xl flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
