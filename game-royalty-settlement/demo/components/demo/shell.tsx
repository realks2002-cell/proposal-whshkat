"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard, Upload, Columns3, ScanLine, Gamepad2, Calculator, Settings,
  RotateCcw, Bell, Search, Layers,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { QUARTERS, QUARTER_RANGE, SEED_FX, CHANNELS } from "@/lib/demo/data";
import { Select, Toast } from "./ui";

export const NAV = [
  { href: "/demo", label: "대시보드", icon: LayoutDashboard },
  { href: "/demo/upload", label: "로우 데이터 업로드", icon: Upload },
  { href: "/demo/mapping", label: "채널 양식 매핑", icon: Columns3 },
  { href: "/demo/image", label: "이미지 채널 처리", icon: ScanLine },
  { href: "/demo/games", label: "게임 마스터", icon: Gamepad2 },
  { href: "/demo/settlement", label: "분기 정산 · 보고서", icon: Calculator },
  { href: "/demo/settings", label: "설정", icon: Settings },
];

const isActive = (pathname: string, href: string) =>
  href === "/demo" ? pathname === "/demo" : pathname.startsWith(href);

function Sidebar() {
  const pathname = usePathname();
  const { collections, quarter, setQuarter } = useDemo();
  const pending = Object.values(collections[quarter] ?? {}).filter((c) => c.status !== "완료").length;
  const done = CHANNELS.length - pending;

  const item = (it: (typeof NAV)[number]) => {
    const active = isActive(pathname, it.href);
    const Icon = it.icon;
    return (
      <Link
        key={it.href}
        href={it.href}
        aria-current={active ? "page" : undefined}
        className={clsx(
          "press relative flex items-center gap-2 rounded-[6px] py-2 pl-3 pr-2.5 text-[12px] transition-colors",
          active ? "bg-primary-soft font-bold text-primary" : "text-muted-strong hover:bg-soft hover:text-ink",
        )}
      >
        {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-primary" />}
        <Icon className="h-[15px] w-[15px] shrink-0" />
        <span className="flex-1">{it.label}</span>
        {it.href === "/demo/upload" && pending > 0 && (
          <span className="rounded-[4px] bg-danger px-1 text-[9px] font-bold text-white tabular-nums">{pending}</span>
        )}
      </Link>
    );
  };

  return (
    <aside className="sticky top-0 hidden h-dvh w-[218px] shrink-0 flex-col border-r border-line bg-surface lg:flex">
      <div className="flex h-[56px] items-center gap-2 border-b border-line px-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] bg-dark text-white">
          <Gamepad2 className="h-[17px] w-[17px]" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13.5px] font-bold leading-tight tracking-tight">Royalty Ledger</span>
          <span className="block truncate text-[9.5px] font-semibold uppercase tracking-[0.07em] leading-tight text-muted">
            Game Publishing
          </span>
        </span>
      </div>

      <div className="border-b border-line px-3 py-3">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-muted">정산 범위 및 분기</span>
          <span className="rounded-[4px] bg-soft px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums text-muted-strong">
            FY{quarter.slice(0, 4)}
          </span>
        </div>
        <div className="mb-1.5 flex items-center gap-1.5 rounded-[6px] border border-primary-line bg-primary-soft px-2 py-1.5">
          <Layers className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="truncate text-[11.5px] font-bold text-primary">
            전체 채널 <span className="font-semibold tabular-nums">({CHANNELS.length})</span>
          </span>
        </div>
        <Select value={quarter} onChange={(e) => setQuarter(e.target.value)} className="h-8 w-full text-[12px]" aria-label="정산 분기 선택">
          {QUARTERS.map((q) => <option key={q} value={q}>{q} 정산</option>)}
        </Select>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
        <p className="px-2.5 pb-0.5 pt-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted/70">로컬 메인 메뉴</p>
        <p className="px-2.5 pb-1 pt-3 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">정산 업무</p>
        {NAV.slice(0, 6).map(item)}
        <p className="px-2.5 pb-1 pt-3.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">시스템</p>
        {NAV.slice(6).map(item)}
      </nav>

      <div className="border-t border-line px-3 py-2.5">
        <p className="text-[11px] font-bold text-ink">한지우 · 정산 담당</p>
        <p className="text-[10px] text-muted">jw.han@konohana.co.kr</p>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
          <span className="text-[9.5px] font-semibold text-muted">Royalty Engine v3.2</span>
          <span className="flex items-center gap-1 text-[9.5px] font-bold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            수집 <span className="tabular-nums text-muted">{done}/{CHANNELS.length}</span>
          </span>
        </div>
      </div>
    </aside>
  );
}

function Topbar() {
  const { quarter, reset, notify, settle } = useDemo();
  const st = settle[quarter];
  const fx = SEED_FX[quarter];

  return (
    <header className="sticky top-0 z-40 flex h-[56px] items-center gap-3 border-b border-line bg-surface px-4 md:px-6">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] bg-dark text-white lg:hidden">
        <Gamepad2 className="h-4 w-4" />
      </span>

      <div className="flex shrink-0 items-center gap-1.5">
        <span className="rounded-[5px] bg-dark px-2 py-1 text-[11px] font-bold text-white tabular-nums">
          {quarter} 정산
        </span>
        <span
          className={clsx(
            "hidden rounded-[5px] border px-2 py-1 text-[11px] font-bold md:inline",
            st === "확정" ? "border-success/20 bg-success-soft text-success"
              : st === "검토중" ? "border-accent/30 bg-accent-soft text-accent"
              : "border-line bg-soft text-muted",
          )}
        >
          {st}
        </span>
        <span className="hidden text-[10.5px] text-muted xl:inline">{QUARTER_RANGE[quarter]}</span>
      </div>

      <div className="ml-2 hidden min-w-0 items-center gap-3 overflow-hidden xl:flex">
        {([["USD/KRW", fx.USD, "▲", "2.40"], ["100JPY/KRW", fx.JPY * 100, "▼", "1.10"], ["EUR/KRW", fx.EUR, "―", "0.00"]] as const).map(
          ([pair, rate, dir, delta]) => (
            <span key={pair} className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-[10px] font-bold text-muted">{pair}</span>
              <span className="text-[12px] font-bold tabular-nums text-ink">
                {rate.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className={clsx("text-[10px] font-bold tabular-nums",
                dir === "▲" ? "text-danger" : dir === "▼" ? "text-primary" : "text-muted")}>
                {dir}{delta}
              </span>
            </span>
          ),
        )}
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2">
        <button aria-label="검색" className="press grid h-8 w-8 place-items-center rounded-[5px] border border-line text-muted hover:bg-soft hover:text-ink">
          <Search className="h-4 w-4" />
        </button>
        <button onClick={() => notify("새 알림이 없습니다")} aria-label="알림"
          className="press relative grid h-8 w-8 place-items-center rounded-[5px] border border-line text-muted hover:bg-soft hover:text-ink">
          <Bell className="h-4 w-4" />
        </button>
        <button
          onClick={() => { reset(); notify("데이터를 초기 상태로 되돌렸습니다"); }}
          className="press inline-flex h-8 items-center gap-1.5 rounded-[5px] border border-line bg-surface px-2.5 text-[12px] font-semibold text-muted-strong hover:bg-soft hover:text-ink"
        >
          <RotateCcw className="h-[14px] w-[14px]" />
          <span className="hidden sm:inline">초기화</span>
        </button>
        <div className="ml-1 flex items-center gap-2 border-l border-line pl-3">
          <div className="hidden text-right sm:block">
            <p className="flex items-center justify-end gap-1 text-[11.5px] font-bold leading-tight text-ink">
              한지우 팀장
              <span className="rounded-[3px] bg-dark-soft px-1 py-px text-[9px] font-bold text-dark">정산 관리자</span>
            </p>
            <p className="text-[10px] leading-tight text-muted">콘솔게임 유통사업부</p>
          </div>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-dark text-[11px] font-bold text-white">한</span>
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line bg-surface px-3 py-2 lg:hidden">
      {NAV.map((it) => {
        const active = isActive(pathname, it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={clsx(
              "press shrink-0 rounded-[5px] px-2.5 py-1.5 text-[12px] font-semibold",
              active ? "bg-line text-ink" : "text-muted-strong hover:bg-page hover:text-ink",
            )}
          >
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { toast } = useDemo();
  return (
    <div className="flex min-h-dvh bg-page">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <MobileNav />
        <main className="flex-1 px-4 py-5 md:px-6 md:py-6">
          <div className="mx-auto max-w-[1320px]">{children}</div>
        </main>
      </div>
      <Toast message={toast} />
    </div>
  );
}

export function PageHead({ title, right, meta }: { title: string; right?: React.ReactNode; meta?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[24px] font-bold leading-tight tracking-tight">{title}</h1>
        {meta && <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] text-muted">{meta}</div>}
      </div>
      {right && <div className="flex flex-wrap items-center gap-2">{right}</div>}
    </div>
  );
}

export function Tabs<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { k: T; label: string; count?: number }[] }) {
  return (
    <div className="mb-4 flex gap-1 border-b border-line">
      {items.map((it) => (
        <button
          key={it.k}
          onClick={() => onChange(it.k)}
          className={clsx(
            "press -mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-[13px] font-semibold",
            value === it.k ? "border-primary text-primary" : "border-transparent text-muted hover:text-ink",
          )}
        >
          {it.label}
          {typeof it.count === "number" && (
            <span className={clsx("rounded-[5px] px-1 text-[10px] font-bold", value === it.k ? "bg-primary-soft text-primary" : "bg-soft text-muted")}>
              {it.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
