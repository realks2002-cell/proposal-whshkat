"use client";

import { useState, type CSSProperties } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Calculator,
  Scissors,
  ShoppingCart,
  Factory,
  ShieldCheck,
  Truck,
  Store,
  Wallet,
  Database,
  RefreshCw,
  RotateCcw,
  X,
  ChevronDown,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoProvider, useDemo } from "@/lib/demo-eden/store";
import { ToastProvider, useToast } from "./toast";
import {
  ROLES,
  MODULE_ACCESS,
  type ModuleKey,
  type Role,
} from "@/lib/demo-eden/data";

import Dashboard from "./screens/dashboard";
import Projects from "./screens/projects";
import Quote from "./screens/quote";
import Cutting from "./screens/cutting";
import Orders from "./screens/orders";
import Production from "./screens/production";
import Quality from "./screens/quality";
import Shipping from "./screens/shipping";
import Distribution from "./screens/distribution";
import Finance from "./screens/finance";
import Masters from "./screens/masters";

// 관리자 웹 디자인 토큰 (전역 globals.css는 건드리지 않고 스코프 주입)
const adminTheme = {
  "--bg": "#F5F5F5",
  "--surface": "#FFFFFF",
  "--soft": "#EAF1F5",
  "--line": "#D7D7D7",
  "--ink": "#091413",
  "--muted": "#6B7280",
  "--primary": "#447D9B",
  "--primary-hover": "#3A6A85",
  "--accent": "#FE7743",
} as CSSProperties;

type NavItem = { key: ModuleKey; label: string; icon: typeof LayoutDashboard };
type NavGroup = { group: string; items: NavItem[] };

const NAV: NavGroup[] = [
  { group: "경영", items: [{ key: "dashboard", label: "경영 대시보드", icon: LayoutDashboard }] },
  {
    group: "수주 · 발주",
    items: [
      { key: "projects", label: "프로젝트", icon: FolderKanban },
      { key: "quote", label: "견적 · 원가", icon: Calculator },
      { key: "cutting", label: "BH Cutting Plan", icon: Scissors },
      { key: "orders", label: "발주(PO)", icon: ShoppingCart },
    ],
  },
  {
    group: "생산 · 품질",
    items: [
      { key: "production", label: "생산 · 작업지시", icon: Factory },
      { key: "quality", label: "품질관리(QMS)", icon: ShieldCheck },
      { key: "shipping", label: "출하", icon: Truck },
    ],
  },
  {
    group: "자금 · 유통",
    items: [
      { key: "distribution", label: "유통 매입/매출", icon: Store },
      { key: "finance", label: "자금 · 손익", icon: Wallet },
    ],
  },
  { group: "기준정보", items: [{ key: "masters", label: "거래처 · 사용자", icon: Database }] },
];

const SCREENS: Record<ModuleKey, React.ComponentType> = {
  dashboard: Dashboard,
  projects: Projects,
  quote: Quote,
  cutting: Cutting,
  orders: Orders,
  production: Production,
  quality: Quality,
  shipping: Shipping,
  distribution: Distribution,
  finance: Finance,
  masters: Masters,
};

function FxTicker() {
  const { state, refreshFx } = useDemo();
  const toast = useToast();
  return (
    <div className="hidden items-center gap-1 md:flex">
      {state.fx.map((f) => (
        <div key={f.code} className="flex items-center gap-1.5 rounded-[5px] border border-line bg-[#F5F5F5] px-2 py-1">
          <span className="text-[10px] font-bold text-muted">{f.code}</span>
          <span className="text-[12px] font-semibold tabular-nums text-ink">{f.rate.toFixed(1)}</span>
          <span className={cn("flex items-center gap-0.5 text-[10px] font-semibold tabular-nums", f.change >= 0 ? "text-rose-500" : "text-sky-600")}>
            {f.change >= 0 ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
            {Math.abs(f.change).toFixed(2)}%
          </span>
        </div>
      ))}
      <button
        onClick={() => { refreshFx(); toast("환율을 실시간으로 갱신했습니다.", "info"); }}
        className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-[5px] border border-line bg-white text-muted transition-colors hover:bg-[#F5F5F5] hover:text-primary"
        title="환율 실시간 갱신"
      >
        <RefreshCw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function RoleSwitch() {
  const { state, setRole } = useDemo();
  const [open, setOpen] = useState(false);
  const cur = ROLES.find((r) => r.key === state.role)!;
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-[5px] border border-line bg-white px-2.5 py-1.5 text-[12px] transition-colors hover:bg-[#F5F5F5]"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: cur.color }}>
          {cur.label.slice(0, 1)}
        </span>
        <span className="font-semibold text-ink">{cur.label}</span>
        <span className="hidden text-muted sm:inline">· {cur.dept}</span>
        <ChevronDown className="h-3.5 w-3.5 text-muted" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-[1090]" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-[1100] mt-1 w-56 rounded-[6px] border border-line bg-white p-1 shadow-lg">
            <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">역할 전환 (권한 시연)</p>
            {ROLES.map((r) => (
              <button
                key={r.key}
                onClick={() => { setRole(r.key); setOpen(false); }}
                className={cn("flex w-full items-center gap-2 rounded-[5px] px-2.5 py-2 text-left text-[12px] transition-colors hover:bg-[#F5F5F5]", r.key === state.role && "bg-[#EAF1F5]")}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: r.color }}>{r.label.slice(0, 1)}</span>
                <span className="font-medium text-ink">{r.label}</span>
                <span className="ml-auto text-[10px] text-muted">{MODULE_ACCESS ? Object.keys(MODULE_ACCESS).filter((k) => MODULE_ACCESS[k as ModuleKey].includes(r.key)).length : 0}개 메뉴</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function allowedFor(role: Role): NavGroup[] {
  return NAV.map((g) => ({ ...g, items: g.items.filter((it) => MODULE_ACCESS[it.key].includes(role)) })).filter((g) => g.items.length > 0);
}

function Shell() {
  const { state, reset } = useDemo();
  const toast = useToast();
  const [active, setActive] = useState<ModuleKey>("dashboard");
  const [confirming, setConfirming] = useState(false);

  const groups = allowedFor(state.role);
  const isAllowed = MODULE_ACCESS[active].includes(state.role);
  const ActiveScreen = isAllowed ? SCREENS[active] : SCREENS["dashboard"];
  // 역할 바뀌어 현재 메뉴 접근 불가 시 대시보드로
  const effectiveActive: ModuleKey = isAllowed ? active : "dashboard";
  const Screen = SCREENS[effectiveActive];

  return (
    <div className="flex min-h-screen bg-bg text-ink" style={adminTheme}>
      {/* 사이드바 */}
      <aside className="sticky top-0 hidden h-screen w-[200px] shrink-0 flex-col border-r border-line bg-white lg:flex">
        <div className="flex h-14 items-center gap-2 border-b border-line px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#273F4F] text-white">
            <Factory className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <p className="text-[13px] font-bold text-ink">EDEN OS</p>
            <p className="text-[10px] text-muted">철강 통합 운영</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-2.5 py-3">
          {groups.map((g) => (
            <div key={g.group} className="mb-3">
              <p className="px-2 pb-1 text-[9px] font-semibold uppercase tracking-wider text-muted">{g.group}</p>
              {g.items.map((it) => {
                const Icon = it.icon;
                const on = effectiveActive === it.key;
                return (
                  <button
                    key={it.key}
                    onClick={() => setActive(it.key)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-[5px] px-2 py-1.5 text-left text-[12px] transition-colors",
                      on ? "bg-[#D7D7D7] font-semibold text-ink" : "text-ink hover:bg-[#F5F5F5]",
                    )}
                  >
                    <Icon className={cn("h-3.5 w-3.5 shrink-0", on ? "text-primary" : "text-muted")} />
                    {it.label}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="border-t border-line p-2.5">
          <button
            onClick={() => setConfirming(true)}
            className="flex w-full items-center gap-2 rounded-[5px] px-2 py-1.5 text-[12px] text-muted transition-colors hover:bg-[#F5F5F5] hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 샘플 초기화
          </button>
        </div>
      </aside>

      {/* 본문 */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-[1000] flex h-14 items-center gap-3 border-b border-line bg-white/90 px-4 backdrop-blur">
          <div className="flex items-center gap-2 lg:hidden">
            <div className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#273F4F] text-white"><Factory className="h-3.5 w-3.5" /></div>
            <span className="text-[13px] font-bold">EDEN OS</span>
          </div>
          <span className="ml-1 hidden rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700 sm:inline">DEMO</span>
          <div className="ml-auto flex items-center gap-2">
            <FxTicker />
            <RoleSwitch />
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1240px] flex-1 p-4 sm:p-5">
          <Screen />
        </main>
      </div>

      {/* 초기화 모달 */}
      {confirming && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/40 p-4" style={adminTheme}>
          <div className="w-full max-w-sm rounded-[6px] border border-line bg-white p-5 shadow-xl">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-ink">샘플 데이터로 초기화할까요?</h3>
              <button onClick={() => setConfirming(false)} className="text-muted hover:text-ink"><X className="h-4 w-4" /></button>
            </div>
            <p className="mb-4 text-[13px] leading-relaxed text-muted">등록한 견적·발주·품질 기록 등 이 브라우저에 저장된 변경 내용이 모두 초기 샘플로 되돌아갑니다.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setConfirming(false)} className="rounded-[5px] px-3 py-2 text-[13px] text-muted hover:bg-[#F5F5F5]">취소</button>
              <button
                onClick={() => { reset(); setConfirming(false); toast("샘플 데이터로 초기화했습니다."); }}
                className="rounded-[5px] bg-primary px-3 py-2 text-[13px] font-medium text-white hover:brightness-95"
              >초기화</button>
            </div>
          </div>
        </div>
      )}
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
