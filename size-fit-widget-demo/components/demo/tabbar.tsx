"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store, Shirt, BarChart3 } from "lucide-react";
import { cn } from "./ui";

export function TabBar() {
  const pathname = usePathname();

  const items = [
    { href: "/", label: "스토어", icon: Store, match: (p: string) => p === "/" },
    { href: "/closet", label: "내 옷장", icon: Shirt, match: (p: string) => p.startsWith("/closet") },
    { href: "/admin", label: "어드민", icon: BarChart3, match: (p: string) => p.startsWith("/admin") },
  ];

  return (
    <nav className="sticky bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-md">
      <div className="grid grid-cols-3">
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
