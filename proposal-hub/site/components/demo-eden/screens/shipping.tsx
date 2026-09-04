"use client";

import { useMemo } from "react";
import { Truck, PackageCheck, Ship, Calendar, FileText } from "lucide-react";
import { useDemo } from "@/lib/demo-eden/store";
import { DEMO_TODAY, type Shipment } from "@/lib/demo-eden/data";
import { PageHeader, Card, SectionTitle, KpiCard, StatusBadge, Badge, EmptyState } from "../ui";

const STATUS_TONE = { 계획: "wait", 상차: "progress", 출하완료: "done" } as const;

function mondayOf(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  const day = (d.getDay() + 6) % 7; // 월=0
  d.setDate(d.getDate() - day);
  return d.toISOString().slice(0, 10);
}
function weekLabel(monday: string): string {
  const d = new Date(monday + "T00:00:00");
  const end = new Date(d);
  end.setDate(end.getDate() + 6);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ~ ${end.getMonth() + 1}월 ${end.getDate()}일`;
}

export default function ShippingScreen() {
  const { state } = useDemo();
  const projectCode = (id: string) => state.projects.find((p) => p.id === id)?.code ?? id;

  const thisWeekMon = mondayOf(DEMO_TODAY);

  const kpi = useMemo(() => {
    const s = state.shipments;
    const thisWeek = s.filter((x) => mondayOf(x.plan) === thisWeekMon).length;
    const doneTon = s.filter((x) => x.status === "출하완료").reduce((a, x) => a + x.tonnage, 0);
    const shipWait = s.filter((x) => x.status === "계획").length;
    return { thisWeek, doneTon, shipWait };
  }, [state.shipments, thisWeekMon]);

  const weeks = useMemo(() => {
    const map = new Map<string, Shipment[]>();
    for (const s of [...state.shipments].sort((a, b) => a.plan.localeCompare(b.plan))) {
      const mon = mondayOf(s.plan);
      const arr = map.get(mon) ?? [];
      arr.push(s);
      map.set(mon, arr);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [state.shipments]);

  return (
    <div className="space-y-5">
      <PageHeader title="출하 관리" />

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard icon={Truck} label="금주 출하" value={`${kpi.thisWeek}건`} sub="이번 주 계획" tone="accent" />
        <KpiCard icon={PackageCheck} label="출하완료 톤" value={`${kpi.doneTon}t`} sub="누적 출하" />
        <KpiCard icon={Ship} label="선적 대기" value={`${kpi.shipWait}건`} sub="계획 단계" />
      </div>

      {weeks.length === 0 ? (
        <EmptyState icon={Truck} title="출하 계획이 없습니다" />
      ) : (
        <div className="space-y-4">
          {weeks.map(([mon, ships]) => {
            const isThisWeek = mon === thisWeekMon;
            return (
              <Card key={mon} className={isThisWeek ? "border-primary/30" : undefined}>
                <SectionTitle
                  right={
                    <span className="text-[11px] tabular-nums text-muted">{ships.reduce((a, s) => a + s.tonnage, 0)}t</span>
                  }
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    {weekLabel(mon)}
                    {isThisWeek && <Badge>이번 주</Badge>}
                  </span>
                </SectionTitle>

                <div className="space-y-2.5">
                  {ships.map((s) => (
                    <div key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-[6px] border border-line bg-surface px-3.5 py-3">
                      <span className="w-16 shrink-0 text-[11px] font-semibold tabular-nums text-primary">{s.plan.slice(5)}</span>
                      <div className="min-w-[120px] flex-1">
                        <p className="text-[13px] font-semibold text-ink">{projectCode(s.projectId)}</p>
                        <p className="mt-0.5 text-[11px] text-muted">{s.vehicle}</p>
                      </div>
                      <span className="text-[13px] font-semibold tabular-nums text-ink">{s.tonnage}t</span>
                      <span className="flex items-center gap-1 text-[11px] tabular-nums text-muted">
                        <FileText className="h-3 w-3" />
                        {s.invoiceNo}
                      </span>
                      <StatusBadge tone={STATUS_TONE[s.status]}>{s.status}</StatusBadge>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
