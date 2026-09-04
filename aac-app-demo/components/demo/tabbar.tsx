"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquareText, Star, History, Settings2 } from "lucide-react";
import { cn } from "./ui";

export function TabBar() {
  const pathname = usePathname();

  const items = [
    { href: "/", label: "대화", icon: MessageSquareText, match: (p: string) => p === "/" },
    { href: "/presets", label: "프리셋", icon: Star, match: (p: string) => p.startsWith("/presets") },
    { href: "/history", label: "기록", icon: History, match: (p: string) => p.startsWith("/history") },
    { href: "/settings", label: "설정", icon: Settings2, match: (p: string) => p.startsWith("/settings") },
  ];

  return (
    <nav className="sticky bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-md">
      <div className="grid grid-cols-4">
        {items.map((it) => {
          const active = it.match(pathname);
          const Icon = it.icon;
          return (
            <Link
              key={it.label}
              href={it.href}
              className={cn(
                "flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition-colors",
                active ? "text-primary" : "text-muted hover:text-ink",
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
              {it.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
