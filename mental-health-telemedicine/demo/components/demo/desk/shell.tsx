"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import type { LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export function Shell({
  items, badge, name, role, children,
}: { items: NavItem[]; badge: string; name: string; role: string; children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-[calc(100dvh-56px)] bg-page">
      <aside className="sticky top-14 hidden h-[calc(100dvh-56px)] w-[224px] shrink-0 flex-col border-r border-line bg-surface px-3 py-4 lg:flex">
        <div className="mb-4 flex items-center gap-2.5 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary-soft text-[14px] font-bold text-primary">
            {badge}
          </span>
          <span>
            <span className="block text-[14px] font-bold leading-tight">{name}</span>
            <span className="block text-[12px] text-muted">{role}</span>
          </span>
        </div>
        <nav className="space-y-0.5">
          {items.map((it) => {
            const active = it.href === items[0].href ? pathname === it.href : pathname.startsWith(it.href);
            const Icon = it.icon;
            return (
              <Link
                key={it.href}
                href={it.href}
                className={clsx(
                  "press flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[14px] font-semibold",
                  active ? "bg-primary text-white" : "text-muted hover:bg-page hover:text-ink",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {it.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <nav className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line bg-surface px-4 py-2 lg:hidden">
          {items.map((it) => {
            const active = it.href === items[0].href ? pathname === it.href : pathname.startsWith(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                className={clsx(
                  "press shrink-0 rounded-full px-3 py-1.5 text-[13px] font-semibold",
                  active ? "bg-primary text-white" : "text-muted hover:text-ink",
                )}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>
        <div className="mx-auto max-w-[1180px] px-4 py-6 md:px-8">{children}</div>
      </div>
    </div>
  );
}

export function PageHead({ title, desc, right }: { title: string; desc?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[25px] font-bold tracking-tight">{title}</h1>
        {desc && <p className="mt-1 text-[14px] text-muted">{desc}</p>}
      </div>
      {right}
    </div>
  );
}

export function Panel({ title, right, children, className }: { title?: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={clsx("rounded-[18px] border border-line bg-surface", className)}>
      {title && (
        <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <h2 className="text-[15px] font-bold tracking-tight">{title}</h2>
          {right}
        </header>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, sub, tone = "primary" }: { label: string; value: string; sub?: string; tone?: "primary" | "success" | "warning" | "danger" }) {
  const bar = { primary: "bg-primary", success: "bg-success", warning: "bg-warning", danger: "bg-danger" }[tone];
  return (
    <div className="rounded-[18px] border border-line bg-surface p-5">
      <div className="flex items-center gap-2">
        <span className={clsx("h-2.5 w-2.5 rounded-full", bar)} />
        <span className="text-[13px] font-semibold text-muted">{label}</span>
      </div>
      <p className="mt-2.5 text-[31px] font-bold leading-none tracking-tight">{value}</p>
      {sub && <p className="mt-2 text-[13px] text-muted">{sub}</p>}
    </div>
  );
}
