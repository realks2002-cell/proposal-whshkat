"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard, Boxes, Upload, SlidersHorizontal, CalendarCheck,
  Layers3, GitCompareArrows, Bell, Languages, Search, Building2, Landmark,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { PERIODS, CORPS, UNCLOSED } from "@/lib/demo/data";
import { corpOf } from "@/lib/demo/calc";
import { Select, Toast } from "./ui";

export const NAV = [
  { href: "/demo", key: "dashboard", icon: LayoutDashboard, grp: "asset" },
  { href: "/demo/assets", key: "assets", icon: Boxes, grp: "asset" },
  { href: "/demo/upload", key: "upload", icon: Upload, grp: "asset" },
  { href: "/demo/close", key: "close", icon: CalendarCheck, grp: "close" },
  { href: "/demo/cfs", key: "cfs", icon: Layers3, grp: "close" },
  { href: "/demo/migration", key: "migration", icon: GitCompareArrows, grp: "close" },
  { href: "/demo/policy", key: "policy", icon: SlidersHorizontal, grp: "admin" },
];

const isActive = (p: string, href: string) => (href === "/demo" ? p === "/demo" : p.startsWith(href));

/** 상단 환율 티커 — 기준통화 3종을 법인 마스터의 기말환율에서 가져온다 */
const FX_TICKER = [
  { pair: "USD/KRW", rate: corpOf("US-01").rateEnd, delta: "2.40", dir: "up" as const },
  { pair: "CNY/KRW", rate: corpOf("CN-01").rateEnd, delta: "1.10", dir: "down" as const },
  { pair: "100JPY/KRW", rate: corpOf("JP-01").rateEnd * 100, delta: "0.00", dir: "flat" as const },
];

function Group({ label, items }: { label: string; items: typeof NAV }) {
  const pathname = usePathname();
  const { t, closeMap, period } = useDemo();
  const unclosed = CORPS.filter((c) => closeMap[c.code]?.[period] !== "closed").length;
  return (
    <>
      <p className="px-2.5 pb-1 pt-3.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">{label}</p>
      {items.map((it) => {
        const active = isActive(pathname, it.href);
        const Icon = it.icon;
        return (
          <Link key={it.href} href={it.href} aria-current={active ? "page" : undefined}
            className={clsx(
              "press relative flex items-center gap-2 rounded-[6px] py-2 pl-3 pr-2.5 text-[12px] transition-colors",
              active
                ? "bg-primary-soft font-bold text-primary"
                : "text-muted-strong hover:bg-soft hover:text-ink",
            )}>
            {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-primary" />}
            <Icon className="h-[15px] w-[15px] shrink-0" />
            <span className="flex-1">{t(it.key)}</span>
            {it.href === "/demo/close" && unclosed > 0 && (
              <span className="rounded-[4px] bg-danger px-1 text-[9px] font-bold text-white tabular-nums">{unclosed}</span>
            )}
          </Link>
        );
      })}
    </>
  );
}

function Sidebar() {
  const { t, period, setPeriod, lang, setLang } = useDemo();
  const closedTotal = CORPS.length - UNCLOSED.length;
  return (
    <aside className="sticky top-0 hidden h-dvh w-[218px] shrink-0 flex-col border-r border-line bg-surface lg:flex">
      <div className="flex h-[56px] items-center gap-2 border-b border-line px-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] bg-dark text-white">
          <Landmark className="h-[17px] w-[17px]" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13.5px] font-bold leading-tight tracking-tight">CFS Ledger</span>
          <span className="block truncate text-[9.5px] font-semibold uppercase tracking-[0.07em] leading-tight text-muted">
            K-IFRS Consolidated
          </span>
        </span>
      </div>

      <div className="border-b border-line px-3 py-3">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-muted">{t("entity")}</span>
          <span className="rounded-[4px] bg-soft px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums text-muted-strong">
            FY{period.slice(0, 4)}
          </span>
        </div>
        <div className="mb-1.5 flex items-center gap-1.5 rounded-[6px] border border-primary-line bg-primary-soft px-2 py-1.5">
          <Building2 className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="truncate text-[11.5px] font-bold text-primary">
            {t("scope")} <span className="font-semibold tabular-nums">({CORPS.length})</span>
          </span>
        </div>
        <Select value={period} onChange={(e) => setPeriod(e.target.value)} className="h-8 w-full text-[12px]">
          {PERIODS.map((p) => <option key={p} value={p}>{p} {t("closeFix")}</option>)}
        </Select>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
        <p className="px-2.5 pb-0.5 pt-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted/70">{t("mainMenu")}</p>
        <Group label={t("grpAsset")} items={NAV.filter((n) => n.grp === "asset")} />
        <Group label={t("grpClose")} items={NAV.filter((n) => n.grp === "close")} />
        <Group label={t("grpAdmin")} items={NAV.filter((n) => n.grp === "admin")} />
      </nav>

      <div className="border-t border-line px-3 py-2.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1 text-[10px] font-semibold text-muted">
            <Languages className="h-3.5 w-3.5" /> 언어 / Lang
          </span>
          <div className="flex items-center gap-0.5">
            {(["ko", "en", "zh"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)}
                className={clsx("press rounded-[4px] px-1.5 py-0.5 text-[10px] font-bold uppercase transition-colors",
                  lang === l ? "bg-dark text-white" : "text-muted hover:bg-soft hover:text-ink")}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-2">
          <span className="text-[9.5px] font-semibold text-muted">K-IFRS Engine v4.8</span>
          <span className="flex items-center gap-1 text-[9.5px] font-bold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            {t("serverOk")} <span className="tabular-nums text-muted">{closedTotal}/{CORPS.length}</span>
          </span>
        </div>
      </div>
    </aside>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { t, period, toast } = useDemo();
  return (
    <div className="flex min-h-dvh bg-page">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[56px] items-center gap-3 border-b border-line bg-surface px-4">
          <span className="lg:hidden grid h-7 w-7 shrink-0 place-items-center rounded-[5px] bg-dark text-white">
            <Landmark className="h-4 w-4" />
          </span>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="rounded-[5px] bg-dark px-2 py-1 text-[11px] font-bold text-white tabular-nums">
              {period} {t("closeFix")}
            </span>
            <span className="hidden rounded-[5px] border border-primary-line bg-primary-soft px-2 py-1 text-[11px] font-bold text-primary sm:inline">
              IFRS CFS Mode
            </span>
          </div>

          <div className="ml-2 hidden min-w-0 items-center gap-3 overflow-hidden xl:flex">
            {FX_TICKER.map((f) => (
              <span key={f.pair} className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap">
                <span className="text-[10px] font-bold text-muted">{f.pair}</span>
                <span className="text-[12px] font-bold tabular-nums text-ink">
                  {f.rate.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className={clsx("text-[10px] font-bold tabular-nums",
                  f.dir === "up" ? "text-danger" : f.dir === "down" ? "text-primary" : "text-muted")}>
                  {f.dir === "up" ? "▲" : f.dir === "down" ? "▼" : "―"}{f.delta}
                </span>
              </span>
            ))}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button aria-label="검색" className="press grid h-8 w-8 place-items-center rounded-[5px] border border-line text-muted hover:bg-soft hover:text-ink">
              <Search className="h-4 w-4" />
            </button>
            <button aria-label="알림" className="press relative grid h-8 w-8 place-items-center rounded-[5px] border border-line text-muted hover:bg-soft hover:text-ink">
              <Bell className="h-4 w-4" />
              {UNCLOSED.length > 0 && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-danger ring-2 ring-surface" />}
            </button>
            <div className="ml-1 flex items-center gap-2 border-l border-line pl-3">
              <div className="hidden text-right sm:block">
                <p className="flex items-center justify-end gap-1 text-[11.5px] font-bold leading-tight text-ink">
                  김재무 팀장
                  <span className="rounded-[3px] bg-dark-soft px-1 py-px text-[9px] font-bold text-dark">{t("roleAdmin")}</span>
                </p>
                <p className="text-[10px] leading-tight text-muted">{t("org")} (Consolidation)</p>
              </div>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-dark text-[11px] font-bold text-white">김</span>
            </div>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-5">{children}</main>
      </div>
      <Toast message={toast} />
    </div>
  );
}
