"use client";

import { useEffect, useState } from "react";
import {
  Boxes, ArrowRight, Layers, Activity, CalendarClock, FileBarChart,
  ClipboardList, CreditCard, MessageSquare, ShieldCheck, LayoutDashboard,
  AlertTriangle, Database, ListChecks, Wrench, Ban, GitCompareArrows,
} from "lucide-react";

const NAV = [
  { id: "hero", label: "개요", icon: LayoutDashboard },
  { id: "understanding", label: "과업 이해", icon: ClipboardList },
  { id: "concern", label: "일정 리스크 대응", icon: AlertTriangle },
  { id: "data-integrity", label: "데이터 무손실 구조", icon: Database },
  { id: "open-scope", label: "미정 범위 의견", icon: ListChecks },
  { id: "success", label: "성공 기준", icon: ShieldCheck },
  { id: "implementation", label: "구현 방식", icon: Wrench },
  { id: "timeline", label: "개발 일정", icon: CalendarClock },
  { id: "report", label: "관리·보고", icon: FileBarChart },
  { id: "deliverables", label: "산출물", icon: Boxes },
  { id: "exclusions", label: "범위 제외", icon: Ban },
  { id: "stack", label: "기술 스택", icon: Layers },
  { id: "portfolio", label: "유사 프로젝트", icon: GitCompareArrows },
  { id: "collaboration", label: "협업·소통", icon: MessageSquare },
  { id: "estimate", label: "견적", icon: CreditCard },
  { id: "maintenance", label: "유지보수", icon: Activity },
];

export function ProposalSidebar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-60 flex-col border-r border-line bg-bg/90 backdrop-blur-md">
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-line">
        <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
        <span className="text-base font-bold tracking-tight">도로 미세먼지 IoT</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">제안 목차</p>
        <ul className="space-y-0.5">
          {NAV.map((n) => {
            const Icon = n.icon;
            const on = active === n.id;
            return (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`group flex items-center gap-2.5 rounded-[5px] px-2.5 py-2 text-sm transition-colors ${
                    on ? "bg-soft font-semibold text-ink" : "text-muted hover:bg-soft/60 hover:text-ink"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 transition-colors ${on ? "text-accent" : "text-muted group-hover:text-accent"}`} />
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-line p-4">
        <a href="#estimate" className="flex items-center justify-center gap-1.5 rounded-[5px] bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">
          견적 보기 <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </aside>
  );
}
