"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Handshake, UserPlus, Search, ClipboardCheck, LayoutDashboard, RotateCcw, ArrowLeft } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { Role } from "@/lib/demo/data";

const NAV = [
  { href: "/demo/helper", label: "헬퍼 등록", Icon: UserPlus },
  { href: "/demo/request", label: "요청·매칭", Icon: Search },
  { href: "/demo/matches", label: "매칭·거래완료", Icon: ClipboardCheck },
  { href: "/demo/admin", label: "관리자", Icon: LayoutDashboard },
];

const ROLES: Role[] = ["유저", "헬퍼", "관리자"];

export function DemoShell({ children }: { children: React.ReactNode }) {
  const { state, dispatch, hydrated } = useDemo();
  const pathname = usePathname();

  return (
    <div
      className="min-h-screen bg-white"
      style={{ backgroundImage: "radial-gradient(1100px circle at 50% -300px, rgba(29,78,216,0.05), transparent 60%)" }}
    >
      <header className="sticky top-0 z-40 border-b border-[#E8E5F3] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-3">
            <Link href="/demo" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#1D4ED8] text-white"><Handshake className="h-5 w-5" /></span>
              <span className="flex items-baseline gap-2">
                <span className="text-[19px] font-bold tracking-[-0.01em] text-[#1A1726]">헬퍼 매칭</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1D4ED8]">DEMO</span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-lg border border-[#E8E5F3] bg-[#F4F2FF] p-0.5 text-[13px] font-bold">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    onClick={() => dispatch({ type: "SET_ROLE", role: r })}
                    className={`rounded-md px-3 py-1.5 transition-colors ${
                      state.role === r ? "bg-[#1D4ED8] text-white" : "text-[#6A6680] hover:text-[#1D4ED8]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <button
                onClick={() => { if (confirm("데모 데이터를 초기 상태로 되돌릴까요?")) dispatch({ type: "RESET" }); }}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E8E5F3] bg-white px-2.5 py-2 text-[13px] font-bold text-[#6A6680] transition-colors hover:border-[#1D4ED8] hover:text-[#1A1726]"
                title="데모 초기화"
              ><RotateCcw className="h-3.5 w-3.5" /> 초기화</button>

              <Link href="/" className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold text-[#6A6680] transition-colors hover:text-[#1D4ED8]">
                <ArrowLeft className="h-3.5 w-3.5" /> 제안서로
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-2 -mb-px">
            {NAV.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2 text-[13px] font-bold transition-colors ${
                    active ? "border-[#1D4ED8] text-[#1A1726]" : "border-transparent text-[#6A6680] hover:text-[#1D4ED8]"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        {hydrated ? children : <div className="py-24 text-center text-sm text-[#9A96AE]">데모 데이터를 불러오는 중…</div>}
      </main>
    </div>
  );
}
