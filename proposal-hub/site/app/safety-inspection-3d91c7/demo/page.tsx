"use client";

import Link from "next/link";
import { CalendarDays, ClipboardCheck, FileCheck2, MapPin, AlertTriangle, ArrowRight } from "lucide-react";
import { Card, CardHead, Kpi, Badge, Th, Td, PageTitle, Button } from "@/components/demo-sferp/ui";
import { useDemo, site, TODAY } from "@/components/demo-sferp/store";

const TONE: Record<string, "muted" | "accent" | "success" | "warn" | "danger"> = {
  예정: "muted", 작성중: "accent", 승인대기: "warn", 승인완료: "success", 반려: "danger",
};

export default function Dashboard() {
  const { reports, assigns } = useDemo();
  const today = assigns.filter((a) => a.date === TODAY);
  const waiting = reports.filter((r) => r.status === "승인대기");
  const monthDone = reports.filter((r) => r.status === "승인완료").length;
  const offsite = reports.filter((r) => r.gps && !r.gps.ok).length;

  const statusOf = (siteId: string) => {
    const r = reports.find((x) => x.siteId === siteId && x.date === TODAY);
    return r ? r.status : "예정";
  };

  return (
    <div className="space-y-4 p-5">
      <PageTitle title="대시보드" right={<span className="text-[11px] text-[#94A3B8]">2026년 8월 27일 목요일</span>} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="오늘 방문" value={String(today.length)} foot="배정 완료" icon={<CalendarDays className="h-4 w-4" />} accent />
        <Kpi label="승인 대기" value={String(waiting.length)} delta="확인 필요" deltaTone="warn" icon={<ClipboardCheck className="h-4 w-4" />} />
        <Kpi label="이번 달 완료" value={String(monthDone)} foot="PDF 보관됨" icon={<FileCheck2 className="h-4 w-4" />} />
        <Kpi label="현장 밖 작성" value={String(offsite)} delta="위치 확인" deltaTone="danger" icon={<MapPin className="h-4 w-4" />} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHead title="오늘의 방문 일정" right={<Link href="/safety-inspection-3d91c7/demo/schedule"><Button size="sm" variant="outline">일정 배정 <ArrowRight className="h-3 w-3" /></Button></Link>} />
          <table className="w-full">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <tr><Th>시간</Th><Th>사업장</Th><Th>구분</Th><Th>담당</Th><Th className="text-right">상태</Th></tr>
            </thead>
            <tbody>
              {today.map((a) => {
                const s = site(a.siteId);
                const st = statusOf(a.siteId);
                return (
                  <tr key={a.id} className="border-b border-[#F1F5F9] last:border-0 hover:bg-[#FBFDFF]">
                    <Td className="tabular-nums font-semibold">{a.time}</Td>
                    <Td>
                      <p className="font-medium">{s.name}</p>
                      <p className="text-[10px] text-[#94A3B8]">{s.address}</p>
                    </Td>
                    <Td>{a.type}</Td>
                    <Td>{a.worker}</Td>
                    <Td className="text-right"><Badge tone={TONE[st]}>{st}</Badge></Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        <Card>
          <CardHead title="승인 대기 보고서" right={<Link href="/safety-inspection-3d91c7/demo/approval"><Button size="sm" variant="outline">승인함 <ArrowRight className="h-3 w-3" /></Button></Link>} />
          <div className="divide-y divide-[#F1F5F9]">
            {waiting.length === 0 && <p className="px-4 py-8 text-center text-[12px] text-[#94A3B8]">승인 대기 중인 보고서가 없습니다.</p>}
            {waiting.map((r) => {
              const s = site(r.siteId);
              const bad = r.checks.filter((c) => c.v === "부적합").length;
              return (
                <div key={r.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-[#0F172A]">{s.name}</p>
                      <p className="text-[10px] text-[#94A3B8]">{r.type} · {r.worker} · {r.submittedAt}</p>
                    </div>
                    {r.gps && !r.gps.ok
                      ? <Badge tone="danger"><MapPin className="h-2.5 w-2.5" /> 현장 밖</Badge>
                      : <Badge tone="success"><MapPin className="h-2.5 w-2.5" /> 현장</Badge>}
                  </div>
                  {bad > 0 && (
                    <p className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-[#B91C1C]">
                      <AlertTriangle className="h-3 w-3" /> 부적합 {bad}건
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
