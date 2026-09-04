"use client";

import { useMemo } from "react";
import { Cog, CheckCircle2, CalendarClock, User, Scissors, Flame, Paintbrush, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useDemo } from "@/lib/demo-eden/store";
import { C, type WorkOrder } from "@/lib/demo-eden/data";
import { PageHeader, Card, SectionTitle, KpiCard, ProgressBar, StatusBadge, Badge } from "../ui";

const STATUS_TONE = { 대기: "wait", 진행: "progress", 완료: "done" } as const;

function processIcon(process: string): LucideIcon {
  if (process.includes("절단") || process.includes("네스팅")) return Scissors;
  if (process.includes("용접") || process.includes("조립")) return Flame;
  if (process.includes("도장")) return Paintbrush;
  return Wrench;
}

export default function ProductionScreen() {
  const { state } = useDemo();

  const projectCode = (id: string) => state.projects.find((p) => p.id === id)?.code ?? id;
  const projectName = (id: string) => state.projects.find((p) => p.id === id)?.name ?? id;

  const kpi = useMemo(() => {
    const wos = state.workOrders;
    const inProgress = wos.filter((w) => w.status === "진행").length;
    const totalQty = wos.reduce((s, w) => s + w.qtyTotal, 0);
    const doneQty = wos.reduce((s, w) => s + w.qtyDone, 0);
    const rate = totalQty > 0 ? (doneQty / totalQty) * 100 : 0;
    const dueThisWeek = wos.filter((w) => w.status !== "완료").length;
    return { inProgress, rate, dueThisWeek };
  }, [state.workOrders]);

  const grouped = useMemo(() => {
    const map = new Map<string, WorkOrder[]>();
    for (const w of state.workOrders) {
      const arr = map.get(w.projectId) ?? [];
      arr.push(w);
      map.set(w.projectId, arr);
    }
    return [...map.entries()];
  }, [state.workOrders]);

  return (
    <div className="space-y-5">
      <PageHeader title="생산 · 작업지시" />

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard icon={Cog} label="진행중 작업" value={`${kpi.inProgress}건`} sub="현재 가동 공정" tone="accent" />
        <KpiCard icon={CheckCircle2} label="전체 완료율" value={`${kpi.rate.toFixed(0)}%`} sub="물량 기준" />
        <KpiCard icon={CalendarClock} label="금주 완료예정" value={`${kpi.dueThisWeek}건`} sub="미완료 작업지시" />
      </div>

      <div className="space-y-5">
        {grouped.map(([pid, wos]) => (
          <Card key={pid}>
            <SectionTitle
              right={
                <span className="text-[11px] text-muted">
                  {wos.filter((w) => w.status === "완료").length}/{wos.length} 공정 완료
                </span>
              }
            >
              <span className="flex items-center gap-2">
                <span className="font-bold text-primary">{projectCode(pid)}</span>
                <span className="font-normal text-muted">{projectName(pid).slice(0, 24)}</span>
              </span>
            </SectionTitle>

            <div className="grid gap-3 md:grid-cols-3">
              {wos.map((w) => {
                const Icon = processIcon(w.process);
                const pct = w.qtyTotal > 0 ? (w.qtyDone / w.qtyTotal) * 100 : 0;
                const color = w.status === "완료" ? C.emerald : w.status === "진행" ? C.sky : C.slate;
                return (
                  <div key={w.id} className="rounded-[6px] border border-line bg-surface p-3.5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-soft text-primary">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-ink">{w.process}</p>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
                            <User className="h-3 w-3" />
                            {w.worker}
                          </p>
                        </div>
                      </div>
                      <StatusBadge tone={STATUS_TONE[w.status]}>{w.status}</StatusBadge>
                    </div>
                    <div className="mt-3">
                      <div className="mb-1 flex items-center justify-between text-[11px]">
                        <span className="text-muted">{w.id}</span>
                        <span className="font-semibold tabular-nums text-ink">
                          {w.qtyDone}/{w.qtyTotal}t
                        </span>
                      </div>
                      <ProgressBar value={pct} color={color} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
        <span>공정:</span>
        <Badge color={C.slate}>절단/네스팅</Badge>
        <Badge color={C.sky}>조립/용접</Badge>
        <Badge color={C.emerald}>도장</Badge>
      </div>
    </div>
  );
}
