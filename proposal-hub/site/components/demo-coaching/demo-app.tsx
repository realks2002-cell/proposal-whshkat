"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import {
  GraduationCap,
  RotateCcw,
  User,
  UserCog,
  LayoutDashboard,
  X,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoProvider, useDemo } from "@/lib/demo-coaching/store";
import { ToastProvider, useToast } from "./toast";
import type { Role } from "@/lib/demo-coaching/data";
import CoacheeApp from "./coachee-app";
import CoachApp from "./coach-app";
import AdminApp from "./admin-app";

// 코칭 데모 전용 블루 토큰 오버라이드 (전역 globals.css는 건드리지 않음)
const blueTheme = {
  "--primary": "#2563EB",
  "--primary-hover": "#1D4ED8",
  "--accent": "#0EA5E9",
  "--bg": "#FCFCFD",
  "--surface": "#FFFFFF",
  "--soft": "#EFF4FF",
  "--line": "#E2E8F5",
  "--muted": "#64748B",
  "--ink": "#0F172A",
  "--success": "#10B981",
  "--warning": "#F59E0B",
  "--danger": "#EF4444",
  "--ring": "#93C5FD",
} as CSSProperties;

const ROLES: { key: Role; label: string; icon: typeof User }[] = [
  { key: "coachee", label: "피코치", icon: User },
  { key: "coach", label: "코치", icon: UserCog },
  { key: "admin", label: "관리자", icon: LayoutDashboard },
];

function Header() {
  const { state, setRole, reset } = useDemo();
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);

  return (
    <header className="sticky top-0 z-[1000] border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center gap-3 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-primary text-white">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-ink">CoachHub</p>
            <p className="hidden text-[11px] text-muted sm:block">
              B2B 코칭 관리 · 데모
            </p>
          </div>
          <span className="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
            DEMO
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="flex rounded-[10px] border border-line bg-soft p-0.5">
            {ROLES.map((r) => {
              const Icon = r.icon;
              const active = state.role === r.key;
              return (
                <button
                  key={r.key}
                  onClick={() => setRole(r.key)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-sm font-medium transition-all duration-150 sm:px-3.5",
                    active
                      ? "bg-surface text-primary shadow-sm"
                      : "text-muted hover:text-ink",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden xs:inline sm:inline">{r.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setConfirming(true)}
            className="flex items-center gap-1.5 rounded-[10px] border border-line px-2.5 py-1.5 text-sm text-muted transition-colors hover:bg-soft hover:text-ink"
            title="샘플 데이터 초기화"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">초기화</span>
          </button>
        </div>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-sm rounded-[14px] border border-line bg-surface p-5 shadow-xl">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-base font-semibold text-ink">초기화할까요?</h3>
              <button
                onClick={() => setConfirming(false)}
                className="text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted">
              목표·체크인·피드백 등 이 브라우저에 저장된 변경 내용이 모두 초기
              샘플 데이터로 되돌아갑니다.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirming(false)}
                className="rounded-[10px] px-3 py-2 text-sm text-muted hover:bg-soft"
              >
                취소
              </button>
              <button
                onClick={() => {
                  reset();
                  setConfirming(false);
                  toast("샘플 데이터로 초기화했습니다.");
                }}
                className="rounded-[10px] bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary-hover"
              >
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function DemoBanner() {
  return (
    <div className="border-b border-line bg-soft/60">
      <div className="mx-auto flex max-w-[1360px] items-center gap-2 px-4 py-2 text-[12px] text-muted">
        <Info className="h-3.5 w-3.5 shrink-0 text-primary" />
        <p>
          로그인·DB 없이 동작하는 <b className="text-ink">샘플 데이터</b> 데모입니다.
          입력한 내용은 이 브라우저(localStorage)에만 저장되며, 상단 역할을 바꿔
          <b className="text-ink"> 체크인 → 피드백 → 대시보드 집계</b>가 실시간으로
          연동되는 과정을 확인할 수 있습니다.
        </p>
      </div>
    </div>
  );
}

function PhoneStatusBar() {
  return (
    <div className="flex items-center justify-between px-7 pt-3 pb-1 text-[13px] font-semibold text-ink">
      <span className="tabular-nums">9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
          <rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.7" y="5" width="3" height="6" rx="1" />
          <rect x="9.3" y="2.5" width="3" height="8.5" rx="1" /><rect x="14" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
          <path d="M8 2.6c2.6 0 5 1 6.8 2.7l-1.4 1.4A7.6 7.6 0 0 0 8 5.5 7.6 7.6 0 0 0 2.6 6.7L1.2 5.3A9.6 9.6 0 0 1 8 2.6Zm0 3.4c1.5 0 2.9.6 3.9 1.6l-1.4 1.4A3.6 3.6 0 0 0 8 9.1a3.6 3.6 0 0 0-2.5 1L4.1 8.6A5.6 5.6 0 0 1 8 6Zm0 3.3 1.6 1.5L8 12l-1.6-1.6L8 9.3Z" />
        </svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="17" height="8" rx="1.5" fill="currentColor" />
          <rect x="24" y="4" width="1.6" height="4" rx="0.8" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center px-4 py-8">
      <div className="w-[400px] max-w-full shrink-0">
        <div className="relative rounded-[52px] bg-[#0F172A] p-2.5 shadow-[0_30px_70px_-20px_rgba(15,23,42,0.45)]">
          <div className="relative flex h-[788px] flex-col overflow-hidden rounded-[44px] bg-bg">
            <div className="pointer-events-none absolute left-1/2 top-2.5 z-40 h-[26px] w-28 -translate-x-1/2 rounded-full bg-[#0F172A]" />
            <PhoneStatusBar />
            <div className="flex-1 overflow-y-auto">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Shell() {
  const { state } = useDemo();
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink" style={blueTheme}>
      <Header />
      <DemoBanner />
      <main className="flex-1">
        {state.role === "coachee" && (
          <PhoneFrame>
            <CoacheeApp />
          </PhoneFrame>
        )}
        {state.role === "coach" && <CoachApp />}
        {state.role === "admin" && (
          <div className="bg-bg" style={{ "--bg": "#FFFFFF" } as CSSProperties}>
            <AdminApp />
          </div>
        )}
      </main>
    </div>
  );
}

export default function DemoApp() {
  return (
    <DemoProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </DemoProvider>
  );
}
