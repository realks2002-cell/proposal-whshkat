"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clsx } from "clsx";
import { Building2, Calculator, ChevronLeft, ClipboardList, Phone, ScrollText, Search } from "lucide-react";

const TABS = [
  { href: "/", label: "빈소 찾기", icon: Search, match: (p: string) => p === "/" || p.startsWith("/halls") || p.startsWith("/booking") },
  { href: "/estimate", label: "용품 견적", icon: Calculator, match: (p: string) => p.startsWith("/estimate") },
  { href: "/obituary", label: "부고장", icon: ScrollText, match: (p: string) => p.startsWith("/obituary") },
  { href: "/bookings", label: "내 예약", icon: ClipboardList, match: (p: string) => p.startsWith("/bookings") },
];

export function Header({ title, back }: { title?: string; back?: boolean }) {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-[58px] max-w-[1120px] items-center gap-3 px-4 sm:px-6">
        {back ? (
          <button
            onClick={() => router.back()}
            className="-ml-2 flex h-10 w-10 items-center justify-center rounded-[8px] text-ink-soft hover:bg-surface-soft"
            aria-label="뒤로"
          >
            <ChevronLeft size={22} />
          </button>
        ) : (
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-primary text-[13px] font-bold text-primary-fg">
              모
            </span>
            <span className="text-[17px] font-semibold tracking-tight">모심</span>
          </Link>
        )}

        {title && <h1 className="truncate text-[16px] font-semibold">{title}</h1>}

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {TABS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="rounded-[8px] px-3 py-2 text-[14px] font-medium text-ink-soft transition-colors duration-150 hover:bg-surface-soft"
            >
              {t.label}
            </Link>
          ))}
        </nav>

        <div className={clsx("flex items-center gap-2", "ml-auto md:ml-4")}>
          <Link
            href="/partner"
            className="hidden items-center gap-1.5 rounded-[8px] border border-line px-3 py-2 text-[13px] font-medium text-ink-soft hover:bg-surface-soft sm:inline-flex"
          >
            <Building2 size={15} />
            파트너오피스
          </Link>
          <a
            href="tel:1588-0119"
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-primary px-3 py-2 text-[13px] font-semibold text-primary-fg hover:bg-primary-hover"
          >
            <Phone size={15} />
            <span className="num">1588-0119</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function TabBar() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface md:hidden">
      <div className="mx-auto flex max-w-[560px]">
        {TABS.map((t) => {
          const active = t.match(pathname);
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              className={clsx(
                "flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors duration-150",
                active ? "text-primary" : "text-muted"
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.2 : 1.8} />
              {t.label}
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}

export function Page({
  children,
  title,
  back,
  wide,
  bottomGap = true,
}: {
  children: React.ReactNode;
  title?: string;
  back?: boolean;
  wide?: boolean;
  bottomGap?: boolean;
}) {
  return (
    <>
      <Header title={title} back={back} />
      <main className={clsx("mx-auto w-full px-4 pt-6 sm:px-6", wide ? "max-w-[1120px]" : "max-w-[840px]", bottomGap && "pb-32 md:pb-20")}>
        {children}
      </main>
      <TabBar />
    </>
  );
}
