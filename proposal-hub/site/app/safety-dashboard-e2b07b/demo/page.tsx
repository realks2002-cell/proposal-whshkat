"use client";

import { useMemo, useState } from "react";
import { Lock, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { CURRENT_YEAR, MY_SITE, YEARS, type SiteKind } from "@/lib/demo-safety/data";
import { useDemo } from "@/lib/demo-safety/store";
import {
  achieve,
  adoptRate,
  eduRate,
  effectiveRecords,
  kindCompare,
  monthlySeries,
  rate,
  scope,
  siteRows,
  typeDist,
  type Filters,
} from "@/lib/demo-safety/aggregate";
import {
  AlertChart,
  DonutChart,
  EduChart,
  KindCompareChart,
  TopSitesChart,
  TrendChart,
  WorkStopChart,
} from "@/components/demo-safety/charts";
import { Card, Delta, EmptyState, NUM, PageHeader, Select, StatusPill, TD, TH, fmt } from "@/components/demo-safety/ui";

const MONTHS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

function Kpi({
  label,
  value,
  unit,
  sub,
  delta,
  deltaSuffix,
  invert,
  compareLabel,
}: {
  label: string;
  value: string;
  unit: string;
  sub: string;
  delta: number;
  deltaSuffix?: string;
  invert?: boolean;
  compareLabel: string;
}) {
  return (
    <div className="rounded-[5px] border border-line bg-surface px-4 py-3.5">
      <p className="text-[11px] font-semibold text-muted">{label}</p>
      <p className="mt-1.5 flex items-baseline gap-1">
        <span className="text-[30px] font-bold leading-none tracking-tight tabular-nums text-ink">{value}</span>
        <span className="text-[12px] font-medium text-muted">{unit}</span>
      </p>
      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-line pt-2">
        <span className="text-[11px] text-muted">{sub}</span>
        <span className="flex items-center gap-1">
          <span className="text-[10px] text-muted/80">{compareLabel}</span>
          <Delta value={delta} invert={invert} suffix={deltaSuffix} />
        </span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { state, hydrated } = useDemo();
  const [filters, setFilters] = useState<Filters>({ year: CURRENT_YEAR, kind: "전체", site: "전체", month: 0 });

  const locked = state.role === "site";
  const eff = useMemo(() => effectiveRecords(state), [state]);
  const active = useMemo<Filters>(
    () => (locked ? { ...filters, kind: "전체", site: MY_SITE } : filters),
    [filters, locked],
  );
  const s = useMemo(() => scope(state, active, eff), [state, active, eff]);

  const series = useMemo(() => monthlySeries(s.yearRecs), [s.yearRecs]);
  const rows = useMemo(() => siteRows(s.periodRecs, s.sites), [s.periodRecs, s.sites]);
  const top = useMemo(
    () =>
      [...rows]
        .sort((a, b) => b.irrational - a.irrational)
        .slice(0, 10)
        .reverse()
        .map((r) => ({ name: r.name, 건수: r.irrational })),
    [rows],
  );
  const types = useMemo(() => typeDist(s.current), [s.current]);
  const kinds = useMemo(() => kindCompare(s.periodRecs, state.sites), [s.periodRecs, state.sites]);

  const siteOptions = useMemo(
    () => state.sites.filter((x) => active.kind === "전체" || x.kind === active.kind),
    [state.sites, active.kind],
  );

  const cur = s.current;
  const prev = s.previous;
  const periodLabel = `${active.year}년 ${active.month ? `${active.month}월` : "누계"}`;
  const empty = cur.inspections === 0 && cur.irrational === 0;

  const adopt = [
    { name: "채택", value: cur.suggestionsAdopted },
    { name: "미채택·검토중", value: Math.max(0, cur.suggestions - cur.suggestionsAdopted) },
  ].filter((d) => d.value > 0);

  return (
    <>
      <PageHeader
        title="안전관리 종합 현황"
        right={
          <>
            <StatusPill tone="primary">{periodLabel}</StatusPill>
            <StatusPill tone="neutral">현장 {s.sites.length}개</StatusPill>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-end gap-2 rounded-[5px] border border-line bg-surface px-4 py-3">
        <label className="w-28">
          <span className="mb-1 block text-[11px] font-semibold text-muted">연도</span>
          <Select value={filters.year} onChange={(e) => setFilters((f) => ({ ...f, year: Number(e.target.value) }))}>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}년
              </option>
            ))}
          </Select>
        </label>

        <label className="w-32">
          <span className="mb-1 block text-[11px] font-semibold text-muted">구분</span>
          <Select
            value={active.kind}
            disabled={locked}
            onChange={(e) =>
              setFilters((f) => ({ ...f, kind: e.target.value as "전체" | SiteKind, site: "전체" }))
            }
          >
            <option value="전체">전체</option>
            <option value="일반현장">일반현장</option>
            <option value="하이테크">하이테크</option>
          </Select>
        </label>

        <label className="w-60">
          <span className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-muted">
            현장
            {locked ? <Lock className="size-3 text-accent" /> : null}
          </span>
          <Select
            value={active.site}
            disabled={locked}
            onChange={(e) => setFilters((f) => ({ ...f, site: e.target.value }))}
          >
            <option value="전체">전체 현장</option>
            {siteOptions.map((x) => (
              <option key={x.code} value={x.code}>
                {x.name}
              </option>
            ))}
          </Select>
        </label>

        <label className="w-28">
          <span className="mb-1 block text-[11px] font-semibold text-muted">월</span>
          <Select value={filters.month} onChange={(e) => setFilters((f) => ({ ...f, month: Number(e.target.value) }))}>
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {m === 0 ? "전체" : `${m}월`}
              </option>
            ))}
          </Select>
        </label>
      </div>

      {empty ? (
        <Card>
          <EmptyState icon={TrendingDown} text={`${periodLabel} 조건에 해당하는 집계 자료가 없습니다.`} />
        </Card>
      ) : (
        <>
          <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Kpi
              label="불합리 발생율"
              value={fmt(rate(cur), 2)}
              unit="%"
              sub={`목표 ${fmt(cur.targetRate, 1)}% · 달성률 ${fmt(achieve(cur), 0)}%`}
              delta={Number((rate(cur) - rate(prev)).toFixed(2))}
              deltaSuffix="%p"
              invert
              compareLabel={s.compareLabel}
            />
            <Kpi
              label="작업중지 접수"
              value={fmt(cur.workStopReceived)}
              unit="건"
              sub={`해제 ${fmt(cur.workStopReleased)}건 · 미해제 ${fmt(Math.max(0, cur.workStopReceived - cur.workStopReleased))}건`}
              delta={cur.workStopReceived - prev.workStopReceived}
              deltaSuffix="건"
              invert
              compareLabel={s.compareLabel}
            />
            <Kpi
              label="위험성평가 교육 이수율"
              value={fmt(eduRate(cur), 1)}
              unit="%"
              sub={`이수 ${fmt(cur.eduDone)}명 / 대상 ${fmt(cur.eduTarget)}명`}
              delta={Number((eduRate(cur) - eduRate(prev)).toFixed(1))}
              deltaSuffix="%p"
              compareLabel={s.compareLabel}
            />
            <Kpi
              label="개선제안 채택"
              value={fmt(cur.suggestionsAdopted)}
              unit="건"
              sub={`제출 ${fmt(cur.suggestions)}건 · 채택률 ${fmt(adoptRate(cur), 1)}%`}
              delta={cur.suggestionsAdopted - prev.suggestionsAdopted}
              deltaSuffix="건"
              compareLabel={s.compareLabel}
            />
          </div>

          {hydrated ? (
            <div className="grid gap-3 lg:grid-cols-3">
              <Card title="월별 불합리 발생 추이" className="lg:col-span-2">
                <TrendChart data={series} focus={s.focusMonth} />
              </Card>
              <Card title="유형별 분포">
                {types.length ? (
                  <DonutChart data={types} center={fmt(cur.irrational)} centerLabel="총 불합리 건수" />
                ) : (
                  <EmptyState text="집계된 불합리 건이 없습니다." />
                )}
              </Card>

              <Card title="현장별 불합리 발생 TOP 10">
                {top.length ? <TopSitesChart data={top} /> : <EmptyState text="표시할 현장이 없습니다." />}
              </Card>
              <Card title="일반현장 · 하이테크 비교">
                {kinds.length ? <KindCompareChart data={kinds} /> : <EmptyState text="비교할 자료가 없습니다." />}
              </Card>
              <Card title="개선제안 채택률">
                {adopt.length ? (
                  <DonutChart data={adopt} center={`${fmt(adoptRate(cur), 1)}%`} centerLabel="채택률" />
                ) : (
                  <EmptyState text="접수된 개선제안이 없습니다." />
                )}
              </Card>

              <Card title="위험성평가 교육 이수율 추이">
                <EduChart data={series} focus={s.focusMonth} />
              </Card>
              <Card title="작업중지 접수 · 해제 현황">
                <WorkStopChart data={series} focus={s.focusMonth} />
              </Card>
              <Card title="자체위험경보 발행 추이">
                <AlertChart data={series} focus={s.focusMonth} />
              </Card>
            </div>
          ) : (
            <div className="grid gap-3 lg:grid-cols-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-[286px] animate-pulse rounded-[5px] border border-line bg-surface",
                    i === 0 && "lg:col-span-2",
                  )}
                />
              ))}
            </div>
          )}

          <Card title="현장별 요약" className="mt-4" bodyClassName="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] border-collapse">
                <thead>
                  <tr className="border-b border-line bg-soft/50 text-left">
                    <th className={TH}>현장명</th>
                    <th className={TH}>구분</th>
                    <th className={cn(TH, NUM)}>점검 항목</th>
                    <th className={cn(TH, NUM)}>불합리 건수</th>
                    <th className={cn(TH, NUM)}>발생율</th>
                    <th className={cn(TH, NUM)}>목표</th>
                    <th className={cn(TH, NUM)}>목표 달성률</th>
                    <th className={cn(TH, NUM)}>작업중지</th>
                    <th className={cn(TH, NUM)}>개선제안</th>
                  </tr>
                </thead>
                <tbody>
                  {rows
                    .slice()
                    .sort((a, b) => b.irrational - a.irrational)
                    .map((r) => (
                      <tr key={r.code} className="border-b border-line/70 transition-colors duration-150 last:border-0 hover:bg-soft/50">
                        <td className={cn(TD, "font-medium")}>{r.name}</td>
                        <td className={TD}>
                          <StatusPill tone={r.kind === "하이테크" ? "primary" : "neutral"}>{r.kind}</StatusPill>
                        </td>
                        <td className={cn(TD, NUM, "text-muted")}>{fmt(r.inspections)}</td>
                        <td className={cn(TD, NUM, "font-semibold")}>{fmt(r.irrational)}</td>
                        <td className={cn(TD, NUM)}>{fmt(r.rate, 2)}%</td>
                        <td className={cn(TD, NUM, "text-muted")}>{fmt(r.target, 1)}%</td>
                        <td className={cn(TD, NUM)}>
                          <span
                            className={cn(
                              "font-semibold",
                              r.achieve >= 100 ? "text-emerald-600" : r.achieve >= 85 ? "text-amber-600" : "text-red-600",
                            )}
                          >
                            {fmt(r.achieve, 0)}%
                          </span>
                        </td>
                        <td className={cn(TD, NUM)}>{fmt(r.workStop)}</td>
                        <td className={cn(TD, NUM)}>
                          {fmt(r.adopted)} / {fmt(r.suggestions)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </>
  );
}
