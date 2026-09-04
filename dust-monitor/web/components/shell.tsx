"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Activity, Table2, Wind } from "lucide-react";

const NAV = [
  { href: "/", label: "실시간 현황", icon: Activity },
  { href: "/data", label: "측정 이력", icon: Table2 },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex min-h-dvh bg-page">
      <aside className="sticky top-0 hidden h-dvh w-[218px] shrink-0 flex-col border-r border-line bg-surface lg:flex">
        <div className="flex h-[56px] items-center gap-2 border-b border-line px-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] bg-dark text-white">
            <Wind className="h-[17px] w-[17px]" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[13.5px] font-bold leading-tight tracking-tight">DUST MONITOR</span>
            <span className="block truncate text-[9.5px] font-semibold uppercase tracking-[0.07em] leading-tight text-muted">
              Road PM Sensing
            </span>
          </span>
        </div>
        <nav className="flex-1 space-y-0.5 p-2">
          {NAV.map((n) => {
            const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
            const Icon = n.icon;
            return (
              <Link key={n.href} href={n.href}
                className={clsx(
                  "relative flex items-center gap-2 rounded-[6px] py-2 pl-3 pr-2.5 text-[12px] transition-colors",
                  on ? "bg-primary-soft font-bold text-primary" : "text-muted-strong hover:bg-soft hover:text-ink",
                )}>
                {on && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-primary" />}
                <Icon className="h-[15px] w-[15px] shrink-0" />
                {n.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-5">{children}</main>
    </div>
  );
}
