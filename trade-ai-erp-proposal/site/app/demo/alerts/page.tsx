"use client";

import { useMemo } from "react";
import { Gift, Bell, Smartphone, Ship, Clock, ClipboardList } from "lucide-react";
import { useDemo, projectName } from "@/lib/demo/store";
import { daysUntil } from "@/lib/demo/data";
import { Card, PageHeader, SectionTitle, StatusPill } from "@/components/demo/ui";

export default function AlertsPage() {
  const { state } = useDemo();

  const alerts = useMemo(() => {
    const out: { icon: typeof Bell; tone: "danger" | "warning" | "primary"; title: string; sub: string; tag: string }[] = [];
    state.orders.filter((o) => o.status !== "done").forEach((o) => {
      const d = daysUntil(o.dueDate);
      if (d <= 7) out.push({
        icon: ClipboardList, tone: d < 0 ? "danger" : "warning",
        title: `발주 ${o.no} 납기 ${d < 0 ? `${-d}일 지연` : d === 0 ? "오늘" : `D-${d}`}`,
        sub: projectName(state, o.projectId), tag: "납기",
      });
    });
    state.shipments.filter((s) => s.status !== "cleared").forEach((s) => {
      const d = daysUntil(s.eta);
      if (d <= 14) out.push({
        icon: Ship, tone: "primary",
        title: `선적 ${s.no} · ${s.portDest} 도착 ${d < 0 ? "도착 지연" : `ETA D-${d}`}`,
        sub: `${s.vessel} · ${s.portLoad} → ${s.portDest}`, tag: "선적",
      });
    });
    state.mails.filter((m) => m.status === "pending").forEach((m) => {
      out.push({
        icon: Clock, tone: "danger",
        title: `미회신 ${m.daysSinceReply ?? 0}일 — ${m.fromName}`,
        sub: m.subject, tag: "미회신",
      });
    });
    return out;
  }, [state]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="알림 센터 — 납기 · 선적 ETA · 미회신"
        desc="중요한 이벤트가 생기면 브라우저·모바일 푸시로 즉시 밀어 줍니다. (무상 추천기능)"
        actions={<StatusPill tone="warning"><Gift className="h-3 w-3" /> 무상 추가</StatusPill>}
      />

      <Card>
        <div className="p-5">
          <SectionTitle right={<span className="flex items-center gap-1.5 text-[11px] text-[#9CA3AF]"><Smartphone className="h-3.5 w-3.5" /> 브라우저·모바일 푸시</span>}>
            현재 데이터 기준 자동 생성 알림
          </SectionTitle>
          <div className="space-y-2">
            {alerts.map((a, i) => {
              const Icon = a.icon;
              const ring = a.tone === "danger" ? "border-red-200 bg-red-50" : a.tone === "warning" ? "border-amber-200 bg-amber-50" : "border-[#326891]/20 bg-[#326891]/5";
              const ic = a.tone === "danger" ? "text-red-600" : a.tone === "warning" ? "text-amber-600" : "text-[#326891]";
              return (
                <div key={i} className={`flex items-center gap-3 rounded-[2px] border px-3.5 py-2.5 ${ring}`}>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-[2px] bg-white ${ic}`}><Icon className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[#121212]">{a.title}</p>
                    <p className="truncate text-[12px] text-[#6B7280]">{a.sub}</p>
                  </div>
                  <StatusPill tone={a.tone}>{a.tag}</StatusPill>
                </div>
              );
            })}
            {alerts.length === 0 && <p className="py-6 text-center text-[13px] text-[#9CA3AF]">현재 알림 없음</p>}
          </div>
        </div>
      </Card>
    </div>
  );
}
