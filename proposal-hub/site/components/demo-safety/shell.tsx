"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FileSpreadsheet, HardHat, LayoutDashboard, RotateCcw, SlidersHorizontal, SquarePen } from "lucide-react";
import { cn } from "@/lib/utils";
import { MY_SITE, ROLE_LABEL, ROLE_USER, SITES, type Role } from "@/lib/demo-safety/data";
import { useDemo } from "@/lib/demo-safety/store";
import { Btn, Modal } from "./ui";

const NAV = [
  { href: "/safety-dashboard-e2b07b/demo", label: "대시보드", icon: LayoutDashboard },
  { href: "/safety-dashboard-e2b07b/demo/upload", label: "엑셀 업로드", icon: FileSpreadsheet },
  { href: "/safety-dashboard-e2b07b/demo/entry", label: "직접 입력", icon: SquarePen },
  { href: "/safety-dashboard-e2b07b/demo/master", label: "기준값 관리", icon: SlidersHorizontal },
];

const ROLES: Role[] = ["viewer", "site", "admin"];

export function DemoShell({ children }: { children: React.ReactNode }) {
  const { state, dispatch } = useDemo();
  const pathname = usePathname();
  const [confirmReset, setConfirmReset] = useState(false);
  const mySite = SITES.find((s) => s.code === MY_SITE)?.name ?? MY_SITE;

  return (
    <div className="min-h-screen bg-soft/40">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
          <Link href="/safety-dashboard-e2b07b/demo" className="flex items-center gap-2 rounded-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
            <span className="grid size-7 place-items-center rounded-[5px] bg-primary text-white">
              <HardHat className="size-4" />
            </span>
            <span className="text-[13px] font-bold tracking-tight text-ink">안전관리 통합 대시보드</span>
          </Link>

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-[5px] border border-line bg-soft/60 p-0.5">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => dispatch({ type: "SET_ROLE", role: r })}
                  aria-pressed={state.role === r}
                  className={cn(
                    "rounded-[5px] px-2.5 py-1 text-[11px] font-semibold transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    state.role === r ? "bg-surface text-primary shadow-sm" : "text-muted hover:text-ink",
                  )}
                >
                  {ROLE_LABEL[r]}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-1.5 text-[11px] text-muted md:flex">
              <span className="font-medium text-ink">{ROLE_USER[state.role]}</span>
              {state.role === "site" ? (
                <span className="rounded-[5px] bg-accent/10 px-1.5 py-0.5 font-semibold text-accent">{mySite}</span>
              ) : (
                <span className="rounded-[5px] bg-soft px-1.5 py-0.5">전 현장</span>
              )}
            </div>

            <Btn variant="ghost" size="sm" onClick={() => setConfirmReset(true)}>
              <RotateCcw className="size-3.5" />
              초기화
            </Btn>
          </div>
        </div>

        <nav className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-2 sm:px-4">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "-mb-px flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2 text-[12px] font-medium transition-colors duration-150",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  active
                    ? "border-primary text-primary"
                    : "border-transparent text-muted hover:border-line hover:text-ink",
                )}
              >
                <n.icon className="size-3.5" />
                {n.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">{children}</main>

      <Modal
        open={confirmReset}
        title="데모 데이터 초기화"
        onClose={() => setConfirmReset(false)}
        width="max-w-sm"
        footer={
          <>
            <Btn onClick={() => setConfirmReset(false)}>취소</Btn>
            <Btn
              variant="primary"
              onClick={() => {
                dispatch({ type: "RESET" });
                setConfirmReset(false);
              }}
            >
              초기화
            </Btn>
          </>
        }
      >
        <p className="text-[13px] leading-6 text-ink">
          업로드·직접입력·별칭 등록 내역이 모두 삭제되고 최초 상태로 되돌아갑니다.
        </p>
      </Modal>
    </div>
  );
}
