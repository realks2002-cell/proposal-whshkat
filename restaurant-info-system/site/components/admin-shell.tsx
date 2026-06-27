"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Database,
  Star,
  Archive,
  Users,
  Settings,
  History,
  Utensils,
  Bell,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  {
    label: "업무",
    items: [
      { href: "/dashboard", icon: LayoutDashboard, name: "대시보드" },
      { href: "/info", icon: Database, name: "정보 관리", badge: "128" },
      { href: "/favorites", icon: Star, name: "즐겨찾기" },
      { href: "/archive", icon: Archive, name: "보관함" },
    ],
  },
  {
    label: "관리자",
    items: [
      { href: "/users", icon: Users, name: "사용자·권한" },
      { href: "/settings", icon: Settings, name: "분류·상태 설정" },
      { href: "/logs", icon: History, name: "작업 로그" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="flex w-[200px] shrink-0 flex-col border-r border-[#d7d7d7] bg-white">
      <div className="flex items-center gap-2 px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#273f4f] text-white">
          <Utensils className="h-4 w-4" />
        </div>
        <div className="leading-tight">
          <div className="text-[13px] font-bold tracking-tight text-[#091413]">
            맛집 정보 허브
          </div>
          <div className="text-[10px] text-[#6b7280]">Internal Research</div>
        </div>
      </div>

      <nav className="flex-1 space-y-5 px-2.5 py-2">
        {NAV.map((group) => (
          <div key={group.label}>
            <div className="px-2 pb-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#6b7280]">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 rounded-[5px] px-2.5 py-2 text-[12px] transition-colors",
                      active
                        ? "bg-[#d7d7d7] font-semibold text-[#091413]"
                        : "text-[#091413] hover:bg-[#f5f5f5]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <span className="rounded-full bg-[#f5f5f5] px-1.5 text-[10px] font-medium text-[#6b7280]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#d7d7d7] px-3 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#447d9b] text-[12px] font-semibold text-white">
            이
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-[12px] font-semibold text-[#091413]">
              이서연
            </div>
            <div className="truncate text-[10px] text-[#6b7280]">
              관리자 · 콘텐츠기획팀
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function Topbar({ title, desc }: { title: string; desc?: string }) {
  return (
    <header className="flex items-center justify-between border-b border-[#d7d7d7] bg-white px-6 py-3.5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-[#091413]">
          {title}
        </h1>
        {desc && <p className="text-[13px] text-[#6b7280]">{desc}</p>}
      </div>
      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9ca3af]" />
          <input
            placeholder="통합 검색…"
            className="h-[34px] w-56 rounded-[5px] border border-[#d7d7d7] bg-white pl-8 pr-3 text-[13px] text-[#091413] outline-none focus-visible:ring-2 focus-visible:ring-[#447d9b]"
          />
        </div>
        <button className="relative flex h-[34px] w-[34px] items-center justify-center rounded-[5px] border border-[#d7d7d7] bg-white text-[#091413] hover:bg-[#f5f5f5]">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#fe7743]" />
        </button>
      </div>
    </header>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh bg-[#f5f5f5]">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col">{children}</main>
    </div>
  );
}
