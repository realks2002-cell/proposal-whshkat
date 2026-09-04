"use client";

import {
  Briefcase,
  TrendingUp,
  Wallet,
  Percent,
  AlertTriangle,
  ShieldCheck,
  CalendarClock,
  Globe,
} from "lucide-react";
import { useDemo } from "@/lib/demo-eden/store";
import {
  projectFinance,
  fmtEok,
  fmtWon,
  MONTHLY_TREND,
  C,
  type Project,
} from "@/lib/demo-eden/data";
import {
  Card,
  SectionTitle,
  PageHeader,
  KpiCard,
  SegmentDonut,
  LegendDot,
  HBarList,
  GroupBars,
  ProgressBar,
  StatusBadge,
} from "../ui";

const ACTIVE_STAGES = ["수주", "생산", "품질", "출하"];

export default function Dashboard() {
  const { state } = useDemo();
  const { projects, fx, quality, claims } = state;

  const fin = projects.map((p) => ({ p, f: projectFinance(p, fx) }));
  const totalRevenue = fin.reduce((s, x) => s + x.f.revenue, 0);
  const totalProfit = fin.reduce((s, x) => s + x.f.profit, 0);
  const avgMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;
  const active = fin.filter((x) => ACTIVE_STAGES.includes(x.p.stage));
  const backlog = active.reduce((s, x) => s + x.f.revenue, 0);
  const receivable = fin.reduce(
    (s, x) => s + (x.f.revenue * (x.p.billedRatio - x.p.receivedRatio)) / 100,
    0,
  );
  const thisMonthSales = MONTHLY_TREND[MONTHLY_TREND.length - 1].매출; // 억

  // 국가별 매출 비중
  const byCountry: Record<string, number> = { 국내: 0, 일본: 0, 호주: 0 };
  fin.forEach((x) => (byCountry[x.p.country] += x.f.revenue));
  const countryColor: Record<string, string> = { 국내: C.primary, 일본: C.dark, 호주: C.accent };
  const donutSegs = Object.entries(byCountry).map(([label, value]) => ({ label, value, color: countryColor[label] }));

  // 프로젝트별 예상 손익 (내림차순)
  const profitBars = [...fin]
    .sort((a, b) => b.f.profit - a.f.profit)
    .map((x) => ({ name: x.p.code, value: Math.round(x.f.profit / 100_000_000 * 10) / 10 }));

  // 품질 요약
  const passCount = quality.filter((q) => q.result === "합격").length;
  const passRate = quality.length ? (passCount / quality.length) * 100 : 0;
  const avgDefect = claims.length ? claims.reduce((s, c) => s + c.defectRate, 0) / claims.length : 0;
  const openClaims = claims.filter((c) => c.status !== "종결").length;

  // 납기 임박 (미완료, dueDate 오름차순)
  const dueSoon = fin
    .filter((x) => x.p.stage !== "수금완료")
    .sort((a, b) => a.p.dueDate.localeCompare(b.p.dueDate))
    .slice(0, 4);

  return (
    <div className="space-y-5">
      <PageHeader
        title="경영 대시보드"
        right={<span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">● LIVE 집계</span>}
      />

      {/* KPI 5 */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard icon={Briefcase} label="수주잔고 (진행)" value={fmtEok(backlog)} sub={`진행 프로젝트 ${active.length}건`} tone="dark" />
        <KpiCard icon={TrendingUp} label="당월 매출 (7월)" value={`${thisMonthSales}억`} trend={{ dir: "down", text: "9.4%" }} sub="전월 64억" />
        <KpiCard icon={Percent} label="평균 이익률" value={`${avgMargin.toFixed(1)}%`} trend={{ dir: "up", text: "1.8%p" }} sub={`총 손익 ${fmtEok(totalProfit)}`} tone="accent" />
        <KpiCard icon={Wallet} label="미수금 총액" value={fmtEok(receivable)} sub="환율 반영 · 청구-수금" />
        <KpiCard icon={ShieldCheck} label="품질 합격률" value={`${passRate.toFixed(0)}%`} sub={`성적서 ${quality.length}건 발행`} />
      </div>

      {/* 추이 + 국가 비중 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle right={<span className="text-[11px] text-muted">단위: 억원</span>}>월별 수주 · 매출 추이</SectionTitle>
          <GroupBars
            points={MONTHLY_TREND.map((m) => ({ label: m.label }))}
            series={[
              { key: "order", name: "수주", color: C.primary, values: MONTHLY_TREND.map((m) => m.수주) },
              { key: "sales", name: "매출", color: C.accent, values: MONTHLY_TREND.map((m) => m.매출) },
            ]}
          />
        </Card>
        <Card>
          <SectionTitle>국가별 매출 비중</SectionTitle>
          <div className="flex items-center gap-4">
            <SegmentDonut segments={donutSegs} centerTop="총 매출" centerBottom={fmtEok(totalRevenue)} />
            <div className="flex-1 space-y-2">
              {donutSegs.map((s) => (
                <LegendDot key={s.label} color={s.color} value={`${((s.value / (totalRevenue || 1)) * 100).toFixed(0)}%`}>
                  {s.label}
                </LegendDot>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* 손익 랭킹 + 환율 + 품질 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle right={<span className="text-[11px] text-muted">단위: 억원</span>}>프로젝트별 예상 손익</SectionTitle>
          <HBarList data={profitBars} color={C.primary} fmt={(v) => `${v}억`} />
        </Card>
        <div className="space-y-4">
          <Card>
            <SectionTitle right={<Globe className="h-3.5 w-3.5 text-muted" />}>실시간 환율</SectionTitle>
            <div className="space-y-2">
              {fx.map((f) => (
                <div key={f.code} className="flex items-center justify-between rounded-[5px] bg-[#F5F5F5] px-3 py-2">
                  <span className="text-[12px] font-semibold text-ink">{f.code}<span className="ml-1 text-[10px] font-normal text-muted">{f.label}</span></span>
                  <span className="flex items-center gap-2">
                    <span className="text-[13px] font-bold tabular-nums text-ink">₩{f.rate.toFixed(1)}</span>
                    <span className={f.change >= 0 ? "text-[11px] font-semibold text-rose-500" : "text-[11px] font-semibold text-sky-600"}>{f.change >= 0 ? "▲" : "▼"}{Math.abs(f.change).toFixed(2)}%</span>
                  </span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <SectionTitle>품질 요약</SectionTitle>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-[5px] bg-emerald-50 py-2.5">
                <p className="text-lg font-bold text-emerald-700">{passRate.toFixed(0)}%</p>
                <p className="text-[10px] text-emerald-700/70">합격률</p>
              </div>
              <div className="rounded-[5px] bg-amber-50 py-2.5">
                <p className="text-lg font-bold text-amber-700">{avgDefect.toFixed(1)}%</p>
                <p className="text-[10px] text-amber-700/70">평균 불량률</p>
              </div>
              <div className="rounded-[5px] bg-rose-50 py-2.5">
                <p className="text-lg font-bold text-rose-600">{openClaims}</p>
                <p className="text-[10px] text-rose-600/70">진행 클레임</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* 납기 임박 */}
      <Card>
        <SectionTitle right={<span className="flex items-center gap-1 text-[11px] text-amber-600"><CalendarClock className="h-3.5 w-3.5" />기준일 2026-07-15</span>}>납기 임박 프로젝트</SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dueSoon.map(({ p, f }) => (
            <DueCard key={p.id} p={p} margin={f.margin} />
          ))}
        </div>
      </Card>
    </div>
  );
}

function DueCard({ p, margin }: { p: Project; margin: number }) {
  const days = Math.round((new Date(p.dueDate).getTime() - new Date("2026-07-15").getTime()) / 86400000);
  const tone = days <= 14 ? "danger" : days <= 30 ? "wait" : "progress";
  return (
    <div className="rounded-[5px] border border-line bg-[#F5F5F5]/60 p-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-muted">{p.code}</span>
        <StatusBadge tone={tone as "danger" | "wait" | "progress"}>D{days >= 0 ? "-" : "+"}{Math.abs(days)}</StatusBadge>
      </div>
      <p className="mb-2 line-clamp-1 text-[12px] font-medium text-ink">{p.name}</p>
      <ProgressBar value={p.progress} />
      <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted">
        <span>{p.stage} · {p.progress}%</span>
        <span className="font-semibold text-ink">이익률 {margin.toFixed(1)}%</span>
      </div>
    </div>
  );
}
