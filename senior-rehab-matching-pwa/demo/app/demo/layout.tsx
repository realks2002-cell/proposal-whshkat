"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Smartphone, LayoutDashboard, RotateCcw } from "lucide-react";
import { DemoProvider, useDemo } from "@/lib/demo/store";
import { Toast } from "@/components/demo/ui";

const NAV = [
  { href: "/demo", label: "고객 화면", icon: Smartphone },
  { href: "/demo/admin", label: "관리자", icon: LayoutDashboard },
];

function Bar() {
  const path = usePathname();
  const { toast, reset } = useDemo();
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface">
        <div className="mx-auto flex h-12 max-w-[1400px] items-center gap-1 px-4">
          <span className="mr-4 text-[13px] font-bold tracking-tight text-ink">안심재활</span>
          {NAV.map((n) => {
            const on = path === n.href;
            return (
              <Link key={n.href} href={n.href}
                className={`flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[12px] font-semibold transition-colors ${on ? "bg-primary text-white" : "text-muted hover:bg-soft hover:text-ink"}`}>
                <n.icon className="h-3.5 w-3.5" /> {n.label}
              </Link>
            );
          })}
          <button onClick={reset} className="ml-auto flex items-center gap-1.5 rounded-[5px] border border-line px-2.5 py-1.5 text-[11px] font-medium text-muted hover:bg-soft">
            <RotateCcw className="h-3 w-3" /> 초기화
          </button>
        </div>
      </header>
      <Toast message={toast} />
    </>
  );
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <div className="min-h-screen bg-page">
        <Bar />
        {children}
      </div>
    </DemoProvider>
  );
}
