"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Activity,
  CloudOff,
  Cpu,
  Menu,
  Radio,
  Settings2,
  Table2,
  Wind,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore, useNow } from "@/lib/demo/store";
import {
  DEVICES,
  STATUS_LABEL,
  deviceById,
  fmtClock,
  fmtNum,
  statusOf,
} from "@/lib/demo/data";
import { Pill } from "./ui";

const NAV = [
  { href: "/demo", label: "실시간 모니터링", icon: Activity },
  { href: "/demo/devices", label: "장치 목록", icon: Cpu },
  { href: "/demo/data", label: "로우 데이터", icon: Table2 },
  { href: "/demo/gaps", label: "결측·재전송", icon: CloudOff },
  { href: "/demo/settings", label: "장치 설정", icon: Settings2 },
];

const DOT: Record<string, string> = {
  online: "bg-success",
  delayed: "bg-accent",
  offline: "bg-danger",
};

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { deviceId, set, periodSec } = useStore();
  const now = useNow(3000);

  const engineRows = now
    ? fmtNum(Math.floor((now / 1000) % 100000) + 412000)
    : "—";

  return (
    <div className="flex h-full w-[218px] shrink-0 flex-col border-r border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-[13px]">
        <span className="flex h-8 w-8 items-center justify-center rounded-[7px] bg-dark text-white">
          <Wind size={17} strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-bold leading-tight tracking-tight text-ink">
            DUST MONITOR
          </p>
          <p className="sec-label truncate">ROAD PM SENSING</p>
        </div>
      </div>

      <div className="border-b border-line px-3 py-3">
        <p className="sec-label mb-1.5">Device</p>
        <div className="relative">
          <select
            value={deviceId}
            onChange={(e) => set({ deviceId: e.target.value })}
            className="h-[36px] w-full appearance-none rounded-[6px] border border-line bg-soft px-2.5 pr-7 text-[12.5px] font-semibold text-ink"
            aria-label="장치 선택"
          >
            {DEVICES.map((d) => (
              <option key={d.id} value={d.id}>
                {d.id} · {d.name}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-muted">
            ▼
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span
              className={cn(
                "h-[7px] w-[7px] rounded-full",
                DOT[statusOf(deviceById(deviceId))]
              )}
            />
            {STATUS_LABEL[statusOf(deviceById(deviceId))]}
          </span>
          <span className="tnum">
            주기 {periodSec < 60 ? `${periodSec}초` : `${periodSec / 60}분`}
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        <p className="sec-label mb-1.5 px-1.5">Monitoring</p>
        <ul className="flex flex-col gap-[2px]">
          {NAV.map((n) => {
            const active =
              n.href === "/demo" ? pathname === "/demo" : pathname.startsWith(n.href);
            const Icon = n.icon;
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={onNavigate}
                  className={cn(
                    "relative flex items-center gap-2.5 rounded-[6px] px-2.5 py-[9px] text-[12.5px] font-medium transition-colors duration-150",
                    active
                      ? "bg-primary-soft font-semibold text-primary"
                      : "text-muted-strong hover:bg-soft hover:text-ink"
                  )}
                >
                  {active ? (
                    <span className="absolute left-0 top-1/2 h-[18px] w-[3px] -translate-y-1/2 rounded-r bg-primary" />
                  ) : null}
                  <Icon size={15} strokeWidth={2} />
                  <span className="truncate">{n.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-line px-3 py-3">
        <p className="sec-label mb-2">Ingest Engine</p>
        <div className="rounded-[6px] border border-line bg-soft px-2.5 py-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <span className="dot-live h-[7px] w-[7px] rounded-full bg-success" />
              가동 중
            </span>
            <Pill tone="good">
              <Radio size={10} strokeWidth={2.4} />
              MQTT
            </Pill>
          </div>
          <dl className="mt-2 space-y-[3px] text-[11px]">
            <div className="flex justify-between">
              <dt className="text-muted">오늘 적재</dt>
              <dd className="tnum font-semibold text-ink">{engineRows}행</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">큐 지연</dt>
              <dd className="tnum font-semibold text-ink">0.4s</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export function DemoShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { deviceId } = useStore();
  const now = useNow(1000);
  const dev = deviceById(deviceId);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-page">
      <aside className="sticky top-0 hidden h-screen lg:block">
        <SidebarBody />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/35"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full shadow-xl">
            <SidebarBody onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[56px] shrink-0 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur lg:px-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-line text-ink lg:hidden"
            aria-label="메뉴"
          >
            <Menu size={16} />
          </button>

          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate text-[13px] font-semibold text-ink">
              {dev.id} · {dev.name}
            </span>
            <span className="hidden truncate text-[11.5px] text-muted sm:inline">
              {dev.addr}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Pill tone="ok" className="hidden sm:inline-flex">
              PM1.0 · PM2.5 · PM10 · 온도 · 습도
            </Pill>
            <span className="tnum rounded-[6px] border border-line bg-soft px-2 py-[5px] text-[12px] font-semibold text-ink">
              {now ? fmtClock(now) : "--:--:--"}
            </span>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-4 py-5 lg:px-6 lg:py-6">{children}</main>
      </div>

      {open ? (
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="닫기"
          className="fixed left-[230px] top-3 z-50 flex h-8 w-8 items-center justify-center rounded-[6px] bg-surface text-ink shadow-md lg:hidden"
        >
          <X size={16} />
        </button>
      ) : null}
    </div>
  );
}
