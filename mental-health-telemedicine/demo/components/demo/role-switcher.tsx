"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Smartphone, Stethoscope, ShieldCheck, RotateCcw } from "lucide-react";
import { clsx } from "clsx";
import { useDemo } from "@/lib/demo/store";

const ROLES = [
  { href: "/", label: "이용자 앱", icon: Smartphone },
  { href: "/doctor", label: "의사 웹", icon: Stethoscope },
  { href: "/admin", label: "관리자", icon: ShieldCheck },
];

export function RoleSwitcher() {
  const pathname = usePathname();
  const { reset, notify } = useDemo();

  return (
    <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-line bg-surface/95 px-4 backdrop-blur md:px-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-primary text-[15px] font-bold text-white">마</span>
        <span className="text-[16px] font-bold tracking-tight">마음결</span>
      </div>

      <nav className="flex items-center gap-1 rounded-full border border-line bg-page p-1">
        {ROLES.map((r) => {
          const active = r.href === "/" ? pathname === "/" : pathname.startsWith(r.href);
          const Icon = r.icon;
          return (
            <Link
              key={r.href}
              href={r.href}
              className={clsx(
                "press flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold",
                active ? "bg-primary text-white" : "text-muted hover:text-ink",
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{r.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => { reset(); notify("데모 데이터를 처음 상태로 되돌렸습니다"); }}
        className="press flex h-9 items-center gap-1.5 rounded-[10px] border border-line px-3 text-[13px] font-semibold text-muted hover:border-primary hover:text-primary"
      >
        <RotateCcw className="h-4 w-4" />
        <span className="hidden md:inline">초기화</span>
      </button>
    </header>
  );
}
