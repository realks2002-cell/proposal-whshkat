"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes, ClipboardList, LayoutDashboard,
  Tag, FileSpreadsheet, Factory, RotateCcw, ArrowLeft, FileInput,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";

const AFFILIATE_NAV = [
  { href: "/demo/shop", label: "품목 구매요청", Icon: Boxes },
  { href: "/demo/cart", label: "요청함", Icon: FileInput },
  { href: "/demo/orders", label: "구매요청 이력", Icon: ClipboardList },
];

const ADMIN_NAV = [
  { href: "/demo/admin", label: "구매요청 집계", Icon: LayoutDashboard },
  { href: "/demo/admin/products", label: "품목·단가", Icon: Tag },
  { href: "/demo/admin/erp", label: "ERP 엑셀 생성", Icon: FileSpreadsheet },
];

export function DemoShell({ children }: { children: React.ReactNode }) {
  const { state, dispatch, hydrated } = useDemo();
  const pathname = usePathname();
  const isAdmin = state.role === "admin";
  const nav = isAdmin ? ADMIN_NAV : AFFILIATE_NAV;

  const approved = state.affiliates.filter((c) => c.status === "approved");
  const current = state.affiliates.find((c) => c.id === state.currentAffiliateId);
  const cartCount = state.cart.reduce((a, l) => a + l.qty, 0);

  return (
    <div className="min-h-screen bg-[#F4F5F7]" style={{ backgroundImage: "radial-gradient(1100px circle at 50% -320px, rgba(234,88,12,0.06), transparent 62%)" }}>
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-[#E3E6EA] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-3">
            <Link href="/demo" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#1A1F26] text-white"><Factory className="h-5 w-5" /></span>
              <span className="flex items-baseline gap-2">
                <span className="text-[19px] font-bold tracking-[-0.01em] text-[#1A1F26]">동일산업 통합구매</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EA580C]">PROCUREMENT · DEMO</span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              {/* role toggle */}
              <div className="flex items-center rounded-lg border border-[#DDE1E6] bg-[#EEF0F3] p-0.5 text-[13px] font-bold">
                <button
                  onClick={() => dispatch({ type: "SET_ROLE", role: "affiliate" })}
                  className={`rounded-md px-3 py-1.5 transition-colors ${!isAdmin ? "bg-[#1A1F26] text-white" : "text-[#5B6470] hover:text-[#1A1F26]"}`}
                >계열사</button>
                <button
                  onClick={() => dispatch({ type: "SET_ROLE", role: "admin" })}
                  className={`rounded-md px-3 py-1.5 transition-colors ${isAdmin ? "bg-[#1A1F26] text-white" : "text-[#5B6470] hover:text-[#1A1F26]"}`}
                >본사 구매팀</button>
              </div>

              <button
                onClick={() => { if (confirm("데모 데이터를 초기 상태로 되돌릴까요?")) dispatch({ type: "RESET" }); }}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#DDE1E6] bg-white px-2.5 py-2 text-[13px] font-bold text-[#5B6470] transition-colors hover:border-[#EA580C] hover:text-[#1A1F26]"
                title="데모 초기화"
              ><RotateCcw className="h-3.5 w-3.5" /> 초기화</button>

              <Link href="/" className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold text-[#5B6470] transition-colors hover:text-[#EA580C]">
                <ArrowLeft className="h-3.5 w-3.5" /> 제안서
              </Link>
            </div>
          </div>

          {/* secondary nav */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 -mb-px">
            {nav.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2 text-[13px] font-bold transition-colors ${
                    active ? "border-[#EA580C] text-[#1A1F26]" : "border-transparent text-[#5B6470] hover:text-[#EA580C]"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {label}
                  {href === "/demo/cart" && cartCount > 0 && (
                    <span className="grid h-4.5 min-w-4.5 place-items-center rounded-full bg-[#EA580C] px-1 text-[10px] text-white">{cartCount}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* affiliate context bar (계열사 모드) */}
      {!isAdmin && (
        <div className="border-b border-[#E3E6EA] bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 sm:px-6 py-2.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B93A0]">요청 계열사</span>
            <select
              value={state.currentAffiliateId}
              onChange={(e) => dispatch({ type: "SET_AFFILIATE", id: e.target.value })}
              className="rounded-lg border border-[#DDE1E6] bg-white px-3 py-1.5 text-sm font-bold text-[#1A1F26] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
            >
              {approved.map((c) => <option key={c.id} value={c.id}>{c.region} · {c.name}</option>)}
            </select>
            {current && (
              <span className="inline-flex items-center rounded-md bg-[#1A1F26] px-2 py-0.5 text-[11px] font-bold text-white">{current.grade} 등급</span>
            )}
            <span className="text-xs text-[#5B6470]">선택 계열사에 적용되는 <b className="text-[#EA580C]">단가</b>로 표시됩니다.</span>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        {hydrated ? children : <div className="py-24 text-center text-sm text-[#8B93A0]">데모 데이터를 불러오는 중…</div>}
      </main>
    </div>
  );
}
