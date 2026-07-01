"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes, ShoppingCart, ClipboardList, LayoutDashboard,
  Tag, FileSpreadsheet, Box, RotateCcw, ArrowLeft,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";

const HOSPITAL_NAV = [
  { href: "/demo/shop", label: "상품 발주", Icon: Boxes },
  { href: "/demo/cart", label: "장바구니", Icon: ShoppingCart },
  { href: "/demo/orders", label: "발주 이력", Icon: ClipboardList },
];

const ADMIN_NAV = [
  { href: "/demo/admin", label: "대시보드", Icon: LayoutDashboard },
  { href: "/demo/admin/products", label: "상품·단가", Icon: Tag },
  { href: "/demo/admin/erp", label: "ERP 연동", Icon: FileSpreadsheet },
];

export function DemoShell({ children }: { children: React.ReactNode }) {
  const { state, dispatch, hydrated } = useDemo();
  const pathname = usePathname();
  const isAdmin = state.role === "admin";
  const nav = isAdmin ? ADMIN_NAV : HOSPITAL_NAV;

  const approved = state.hospitals.filter((h) => h.status === "approved");
  const cartCount = state.cart.reduce((a, l) => a + l.qty, 0);

  return (
    <div className="min-h-screen bg-[#FBFCFE]" style={{ backgroundImage: "radial-gradient(1100px circle at 50% -300px, rgba(37,99,235,0.05), transparent 60%)" }}>
      {/* top bar — solid white, hairline border, never translucent */}
      <header className="sticky top-0 z-40 border-b border-[#E6E8EE] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-3">
            <Link href="/demo" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#2563EB] text-white"><Box className="h-5 w-5" /></span>
              <span className="flex items-baseline gap-2">
                <span className="text-[19px] font-bold tracking-[-0.01em] text-[#0A2540]">요양병원 B2B</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">발주 · DEMO</span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              {/* role toggle */}
              <div className="flex items-center rounded-lg border border-[#E6E8EE] bg-[#F6F9FC] p-0.5 text-[13px] font-bold">
                <button
                  onClick={() => dispatch({ type: "SET_ROLE", role: "hospital" })}
                  className={`rounded-md px-3 py-1.5 transition-colors ${!isAdmin ? "bg-[#2563EB] text-white" : "text-[#697386] hover:text-[#2563EB]"}`}
                >병원</button>
                <button
                  onClick={() => dispatch({ type: "SET_ROLE", role: "admin" })}
                  className={`rounded-md px-3 py-1.5 transition-colors ${isAdmin ? "bg-[#2563EB] text-white" : "text-[#697386] hover:text-[#2563EB]"}`}
                >관리자</button>
              </div>

              <button
                onClick={() => { if (confirm("데모 데이터를 초기 상태로 되돌릴까요?")) dispatch({ type: "RESET" }); }}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E6E8EE] bg-white px-2.5 py-2 text-[13px] font-bold text-[#697386] transition-colors hover:border-[#2563EB] hover:text-[#0A2540]"
                title="데모 초기화"
              ><RotateCcw className="h-3.5 w-3.5" /> 초기화</button>

              <Link href="/" className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold text-[#697386] transition-colors hover:text-[#2563EB]">
                <ArrowLeft className="h-3.5 w-3.5" /> 제안서
              </Link>
            </div>
          </div>

          {/* secondary nav — ink active, magenta hover */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 -mb-px">
            {nav.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2 text-[13px] font-bold transition-colors ${
                    active ? "border-[#2563EB] text-[#0A2540]" : "border-transparent text-[#697386] hover:text-[#2563EB]"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {label}
                  {href === "/demo/cart" && cartCount > 0 && (
                    <span className="grid h-4.5 min-w-4.5 place-items-center rounded-full bg-[#2563EB] px-1 text-[10px] text-white">{cartCount}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* hospital context bar (병원 모드) */}
      {!isAdmin && (
        <div className="border-b border-[#E6E8EE] bg-white">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-6 py-2.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8792A2]">발주 병원</span>
            <select
              value={state.currentHospitalId}
              onChange={(e) => dispatch({ type: "SET_HOSPITAL", id: e.target.value })}
              className="rounded-lg border border-[#E0E6ED] bg-white px-3 py-1.5 text-sm font-bold text-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              {approved.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
            <span className="text-xs text-[#697386]">선택한 병원의 <b className="text-[#2563EB]">맞춤 공급단가</b>로 가격이 표시됩니다.</span>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        {hydrated ? children : <div className="py-24 text-center text-sm text-[#8792A2]">데모 데이터를 불러오는 중…</div>}
      </main>
    </div>
  );
}
