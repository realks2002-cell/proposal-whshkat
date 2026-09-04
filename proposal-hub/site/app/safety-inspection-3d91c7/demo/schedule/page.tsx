"use client";

import { useState } from "react";
import { Plus, CalendarDays, Plane, Bell, X } from "lucide-react";
import { Card, CardHead, PageTitle, Badge, Button, Select } from "@/components/demo-sferp/ui";
import { useToast } from "@/components/demo-sferp/toast";
import { useDemo, update, SITES, WORKERS, site, TODAY } from "@/components/demo-sferp/store";

const WD = ["일", "월", "화", "수", "목", "금", "토"];

export default function Schedule() {
  const { assigns, leaves } = useDemo();
  const toast = useToast();
  const [pick, setPick] = useState<string | null>(null);
  const [f, setF] = useState({ time: "09:00", siteId: "S1", worker: WORKERS[0], type: "정기진단" as "정기진단" | "위험성평가" });

  // 2026년 8월 달력
  const first = new Date(2026, 7, 1);
  const pad = first.getDay();
  const days = 31;
  const cells: (string | null)[] = [
    ...Array(pad).fill(null),
    ...Array.from({ length: days }, (_, i) => `2026-08-${String(i + 1).padStart(2, "0")}`),
  ];

  const add = () => {
    if (!pick) return;
    update((s) => ({ ...s, assigns: [...s.assigns, { id: `A${Date.now()}`, date: pick, ...f }] }));
    toast(`${site(f.siteId).name} 방문을 배정했습니다. ${f.worker}님에게 알림톡이 발송됩니다.`);
    setPick(null);
  };

  return (
    <div className="space-y-4 p-5">
      <PageTitle title="일정 배정" right={<span className="flex items-center gap-1 text-[11px] text-[#94A3B8]"><Bell className="h-3 w-3" /> 배정·변경 시 담당자에게 자동 알림</span>} />

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <Card>
          <CardHead title="2026년 8월" right={<span className="text-[11px] text-[#94A3B8]">날짜를 클릭해 방문을 배정합니다</span>} />
          <div className="grid grid-cols-7 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            {WD.map((w, i) => (
              <div key={w} className={`py-1.5 text-center text-[11px] font-semibold ${i === 0 ? "text-red-600" : i === 6 ? "text-[#1D4ED8]" : "text-[#64748B]"}`}>{w}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((d, i) => {
              if (!d) return <div key={i} className="min-h-[86px] border-r border-b border-[#F1F5F9] bg-[#F8FAFC]" />;
              const day = Number(d.slice(-2));
              const list = assigns.filter((a) => a.date === d);
              const lv = leaves.filter((l) => l.date === d);
              const isToday = d === TODAY;
              return (
                <button key={d} onClick={() => setPick(d)}
                  className={`min-h-[86px] border-r border-b border-[#F1F5F9] p-1.5 text-left align-top hover:bg-[#EFF6FF] ${isToday ? "bg-[#1D4ED8]/6" : ""}`}>
                  <span className={`inline-grid h-5 w-5 place-items-center rounded-full text-[11px] font-semibold tabular-nums ${
                    isToday ? "bg-[#1D4ED8] text-white" : i % 7 === 0 ? "text-red-600" : "text-[#334155]"
                  }`}>{day}</span>
                  <div className="mt-1 space-y-0.5">
                    {list.slice(0, 2).map((a) => (
                      <p key={a.id} className="truncate rounded-sm bg-[#1D4ED8]/12 px-1 py-0.5 text-[9px] font-medium text-[#1E40AF]">
                        {a.time} {site(a.siteId).name.replace(/\s.*/, "")}
                      </p>
                    ))}
                    {list.length > 2 && <p className="px-1 text-[9px] text-[#94A3B8]">+{list.length - 2}건</p>}
                    {lv.map((l) => (
                      <p key={l.id} className="truncate rounded-sm bg-[#B45309]/12 px-1 py-0.5 text-[9px] font-medium text-[#92400E]">
                        {l.worker} {l.kind}
                      </p>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        <div className="space-y-4">
          {pick ? (
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#0F172A]"><CalendarDays className="h-4 w-4 text-[#1D4ED8]" /> {pick} 배정</p>
                <button onClick={() => setPick(null)} className="rounded-[5px] p-1 text-[#94A3B8] hover:bg-[#F8FAFC]"><X className="h-3.5 w-3.5" /></button>
              </div>
              <div className="mt-3 space-y-2.5">
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">시간</p>
                  <Select className="mt-1 w-full" value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })}>
                    {["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"].map((t) => <option key={t}>{t}</option>)}
                  </Select>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">사업장</p>
                  <Select className="mt-1 w-full" value={f.siteId} onChange={(e) => setF({ ...f, siteId: e.target.value })}>
                    {SITES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </Select>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">점검 구분</p>
                  <Select className="mt-1 w-full" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value as "정기진단" | "위험성평가" })}>
                    <option>정기진단</option><option>위험성평가</option>
                  </Select>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">담당 직원</p>
                  <Select className="mt-1 w-full" value={f.worker} onChange={(e) => setF({ ...f, worker: e.target.value })}>
                    {WORKERS.map((w) => <option key={w}>{w}</option>)}
                  </Select>
                </div>
                <Button className="w-full" onClick={add}><Plus className="h-3.5 w-3.5" /> 배정하고 알림 발송</Button>
              </div>
            </Card>
          ) : (
            <Card className="grid place-items-center px-4 py-10 text-center">
              <CalendarDays className="h-7 w-7 text-[#E2E8F0]" />
              <p className="mt-2 text-[12px] text-[#94A3B8]">달력에서 날짜를 클릭하면<br />방문을 배정할 수 있습니다.</p>
            </Card>
          )}

          <Card>
            <CardHead title="연차 · 휴가" />
            <div className="divide-y divide-[#F1F5F9]">
              {leaves.map((l) => (
                <div key={l.id} className="flex items-center gap-2 px-4 py-2.5">
                  <Plane className="h-3.5 w-3.5 text-[#B45309]" />
                  <span className="flex-1 text-[12px] text-[#0F172A]">{l.worker}</span>
                  <Badge tone="warn">{l.kind}</Badge>
                  <span className="text-[11px] text-[#94A3B8] tabular-nums">{l.date.slice(5)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
