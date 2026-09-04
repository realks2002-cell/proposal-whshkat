"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  TrendingUp, TrendingDown, Wallet, Ship, AlertTriangle, MailWarning,
  ChevronLeft, ChevronRight, ArrowRight,
} from "lucide-react";
import { useDemo, projectName } from "@/lib/demo/store";
import { fmtMoney, daysUntil, DEMO_TODAY, type ShipStatus } from "@/lib/demo/data";
import { Card, KpiCard, PageHeader, StatusPill } from "@/components/demo/ui";

const SHIP_TONE: Record<ShipStatus, "neutral" | "info" | "warning" | "success" | "primary"> = {
  booked: "neutral", loading: "warning", onboard: "info", arrived: "primary", cleared: "success",
};
const SHIP_LABEL: Record<ShipStatus, string> = {
  booked: "부킹", loading: "선적중", onboard: "운송중", arrived: "도착", cleared: "통관완료",
};

export default function DashboardPage() {
  const { state } = useDemo();
  const [cal, setCal] = useState({ y: 2026, m: 6 }); // 7월(1-indexed) 기본

  const kpi = useMemo(() => {
    const monthSales = state.quotes
      .filter((q) => q.status === "accepted")
      .reduce((s, q) => s + quoteTotalKRW(q), 0);
    const monthBuy = state.orders.reduce((s, o) => s + poTotalKRW(o), 0);
    const unpaid = state.orders.filter((o) => o.status !== "done").reduce((s, o) => s + poTotalKRW(o), 0);
    const activeShip = state.shipments.filter((s) => s.status !== "cleared").length;
    return { monthSales, monthBuy, unpaid, activeShip };
  }, [state]);

  // 납기 임박/지연 발주
  const dueSoon = useMemo(
    () =>
      state.orders
        .filter((o) => o.status !== "done")
        .map((o) => ({ o, d: daysUntil(o.dueDate) }))
        .filter((x) => x.d <= 10)
        .sort((a, b) => a.d - b.d),
    [state],
  );

  const pendingMails = state.mails.filter((m) => m.status === "pending");

  return (
    <div className="space-y-5">
      <PageHeader
        title="대시보드"
        desc={`기준일 ${DEMO_TODAY} · 부산 무역상사 · 선적·재무 실시간 현황`}
      />

      {/* KPI */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="이번달 매출(수주)" value={fmtMoney(kpi.monthSales, "KRW")} sub="견적 수주확정 합계" icon={<TrendingUp className="h-4 w-4" />} color="green" />
        <KpiCard label="이번달 매입(발주)" value={fmtMoney(kpi.monthBuy, "KRW")} sub="발주(PO) 합계" icon={<TrendingDown className="h-4 w-4" />} color="amber" />
        <KpiCard label="미지급 잔액" value={fmtMoney(kpi.unpaid, "KRW")} sub="미완료 발주 기준" icon={<Wallet className="h-4 w-4" />} color="red" />
        <KpiCard label="진행중 선적" value={`${kpi.activeShip}건`} sub="통관완료 제외" icon={<Ship className="h-4 w-4" />} color="blue" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* 선적 캘린더 */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
            <h2 className="text-sm font-semibold tracking-tight">월별 선적 스케줄</h2>
            <div className="flex items-center gap-2">
              <button onClick={() => setCal(shiftMonth(cal, -1))} className="rounded-[2px] p-1 hover:bg-[#F7F7F5]"><ChevronLeft className="h-4 w-4 text-[#6B7280]" /></button>
              <span className="text-[13px] font-semibold tabular-nums">{cal.y}.{String(cal.m).padStart(2, "0")}</span>
              <button onClick={() => setCal(shiftMonth(cal, 1))} className="rounded-[2px] p-1 hover:bg-[#F7F7F5]"><ChevronRight className="h-4 w-4 text-[#6B7280]" /></button>
            </div>
          </div>
          <Calendar state={state} y={cal.y} m={cal.m} />
          <div className="flex flex-wrap items-center gap-3 border-t border-[#E2E2E2] px-4 py-2 text-[10px] text-[#6B7280]">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#326891]" /> ETD(출항)</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#326891]" /> ETA(도착)</span>
          </div>
        </Card>

        {/* 알림 패널 */}
        <div className="space-y-5">
          <Card>
            <div className="border-b border-[#E2E2E2] px-4 py-3">
              <h2 className="flex items-center gap-1.5 text-sm font-semibold tracking-tight">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" /> 납기 임박·지연
              </h2>
            </div>
            <div className="divide-y divide-[#E2E2E2]">
              {dueSoon.length === 0 && <p className="px-4 py-6 text-center text-[12px] text-[#9CA3AF]">임박 발주 없음</p>}
              {dueSoon.map(({ o, d }) => (
                <Link key={o.id} href="/demo/orders" className="flex items-center justify-between px-4 py-2.5 hover:bg-[#F7F7F5]">
                  <div className="min-w-0">
                    <div className="truncate text-[12px] font-medium">{o.no}</div>
                    <div className="truncate text-[11px] text-[#6B7280]">{projectName(state, o.projectId)}</div>
                  </div>
                  <StatusPill tone={d < 0 ? "danger" : "warning"}>{d < 0 ? `${-d}일 지연` : d === 0 ? "오늘" : `D-${d}`}</StatusPill>
                </Link>
              ))}
            </div>
          </Card>

          <Card>
            <div className="border-b border-[#E2E2E2] px-4 py-3">
              <h2 className="flex items-center gap-1.5 text-sm font-semibold tracking-tight">
                <MailWarning className="h-3.5 w-3.5 text-[#326891]" /> 미회신 메일
              </h2>
            </div>
            <div className="divide-y divide-[#E2E2E2]">
              {pendingMails.length === 0 && <p className="px-4 py-6 text-center text-[12px] text-[#9CA3AF]">미회신 없음</p>}
              {pendingMails.map((m) => (
                <Link key={m.id} href="/demo/mail" className="flex items-center justify-between gap-2 px-4 py-2.5 hover:bg-[#F7F7F5]">
                  <div className="min-w-0">
                    <div className="truncate text-[12px] font-medium">{m.subject}</div>
                    <div className="truncate text-[11px] text-[#6B7280]">{m.fromName}</div>
                  </div>
                  {m.daysSinceReply != null && <StatusPill tone="danger">{m.daysSinceReply}일째</StatusPill>}
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* 최근 선적 현황 테이블 */}
      <Card>
        <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
          <h2 className="text-sm font-semibold tracking-tight">선적 진행 현황</h2>
          <Link href="/demo/shipments" className="flex items-center gap-1 text-[12px] font-medium text-[#326891] hover:underline">전체 보기 <ArrowRight className="h-3 w-3" /></Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead>
              <tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]">
                <Th>선적번호</Th><Th>프로젝트</Th><Th>선명</Th><Th>구간</Th><Th>ETD</Th><Th>ETA</Th><Th>상태</Th>
              </tr>
            </thead>
            <tbody>
              {state.shipments.map((s) => (
                <tr key={s.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                  <Td className="font-mono font-medium">{s.no}</Td>
                  <Td>{projectName(state, s.projectId)}</Td>
                  <Td className="text-[#4B5563]">{s.vessel}</Td>
                  <Td className="text-[#4B5563]">{s.portLoad} → {s.portDest}</Td>
                  <Td className="tabular-nums">{s.etd}</Td>
                  <Td className="tabular-nums">{s.eta}</Td>
                  <Td><StatusPill tone={SHIP_TONE[s.status]}>{SHIP_LABEL[s.status]}</StatusPill></Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-2.5 text-left font-semibold">{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}

function shiftMonth({ y, m }: { y: number; m: number }, delta: number) {
  let nm = m + delta, ny = y;
  if (nm < 1) { nm = 12; ny--; }
  if (nm > 12) { nm = 1; ny++; }
  return { y: ny, m: nm };
}

function Calendar({ state, y, m }: { state: ReturnType<typeof useDemo>["state"]; y: number; m: number }) {
  const first = new Date(y, m - 1, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(y, m, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < startDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const events = (day: number) => {
    const ds = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const out: { type: "etd" | "eta"; label: string }[] = [];
    state.shipments.forEach((s) => {
      if (s.etd === ds) out.push({ type: "etd", label: `${s.no.slice(-3)} ${s.portDest}` });
      if (s.eta === ds) out.push({ type: "eta", label: `${s.no.slice(-3)} 도착` });
    });
    return out;
  };

  return (
    <div className="p-3">
      <div className="grid grid-cols-7 border-b border-[#121212] text-center text-[11px] font-bold text-[#121212]">
        {["일", "월", "화", "수", "목", "금", "토"].map((d) => <div key={d} className="pb-1.5">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 border-l border-[#E2E2E2]">
        {cells.map((d, i) => (
          <div key={i} className="min-h-[64px] border-b border-r border-[#E2E2E2] p-1.5">
            {d && <div className="text-[11px] font-bold text-[#121212]">{d}</div>}
            <div className="mt-0.5 space-y-0.5">
              {d && events(d).map((e, j) => (
                <div key={j} className={`truncate rounded-[2px] px-1 py-0.5 text-[9px] font-semibold leading-tight ${e.type === "etd" ? "bg-[#326891]/10 text-[#326891]" : "bg-[#326891]/10 text-[#326891]"}`}>
                  {e.label}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 통화별 금액을 KRW 환산(데모용 고정 환율)으로 집계
const FX: Record<string, number> = { USD: 1380, JPY: 9.1, CNY: 192, KRW: 1 };
function quoteTotalKRW(q: { items: { qty: number; unitPrice: number }[]; currency: string }) {
  return Math.round(q.items.reduce((s, it) => s + it.qty * it.unitPrice, 0) * (FX[q.currency] ?? 1));
}
function poTotalKRW(o: { items: { qty: number; unitPrice: number }[]; currency: string }) {
  return Math.round(o.items.reduce((s, it) => s + it.qty * it.unitPrice, 0) * (FX[o.currency] ?? 1));
}
