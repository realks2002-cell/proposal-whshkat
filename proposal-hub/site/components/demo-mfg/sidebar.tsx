"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  Layers3,
  PackageSearch,
  Calculator,
  Sparkles,
  Database,
  CircuitBoard,
} from "lucide-react";

const BASE = "/mfg-purchase-ai-57beb1/demo";

const groups = [
  {
    label: "운영",
    items: [
      { href: "", label: "대시보드", icon: LayoutDashboard },
      { href: "/bom", label: "BOM·구매정보", icon: Layers3 },
      { href: "/inventory", label: "발주·재고", icon: PackageSearch },
    ],
  },
  {
    label: "분석",
    items: [
      { href: "/mc", label: "MC 분석", icon: Calculator },
      { href: "/ai", label: "AI 통계", icon: Sparkles, badge: "AI" },
    ],
  },
  {
    label: "기준정보",
    items: [{ href: "/master", label: "기준정보", icon: Database }],
  },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="flex w-[168px] shrink-0 flex-col border-r border-[#D7D7D7] bg-white">
      <div className="flex items-center gap-2 px-3.5 py-3.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#273F4F] text-white">
          <CircuitBoard className="h-4 w-4" />
        </div>
        <div className="leading-tight">
          <p className="text-[12px] font-bold text-[#091413]">SIGMA MPC</p>
          <p className="text-[9px] text-[#9CA3AF]">구매·원가 통합</p>
        </div>
      </div>

      <nav className="flex-1 px-2 pb-4">
        {groups.map((g) => (
          <div key={g.label} className="mb-3">
            <p className="px-2 pt-1 pb-1.5 text-[9px] font-semibold tracking-wider text-[#6B7280] uppercase">
              {g.label}
            </p>
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const fullHref = BASE + it.href;
                const active =
                  it.href === "" ? path === fullHref : path.startsWith(fullHref);
                const Icon = it.icon;
                return (
                  <li key={it.href}>
                    <Link
                      href={fullHref}
                      className={clsx(
                        "flex items-center gap-2 rounded-[5px] px-2 py-1.5 text-[12px] text-[#091413] transition-colors duration-150",
                        active
                          ? "bg-[#D7D7D7] font-semibold"
                          : "hover:bg-[#F5F5F5]"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#4B5563]" />
                      <span className="flex-1">{it.label}</span>
                      {"badge" in it && it.badge && (
                        <span className="rounded-[3px] bg-[#FE7743] px-1 py-px text-[8px] font-semibold text-white">
                          {it.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#D7D7D7] px-3.5 py-3">
        <p className="text-[9px] text-[#9CA3AF]">최종 동기화</p>
        <p className="text-[10px] font-medium tabular-nums text-[#4B5563]">
          2026-08-14 09:05
        </p>
      </div>
    </aside>
  );
}
