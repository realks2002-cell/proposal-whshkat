"use client";

import { BarChart3, TrendingUp, Target, Gauge, PackageX, Eye } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { ADMIN_STATS } from "@/lib/demo/data";
import { wonFormat } from "@/components/demo/ui";

export default function AdminPage() {
  const { state, hydrated } = useDemo();
  const requests = hydrated ? state.requests : ADMIN_STATS.requests7d;
  const maxDaily = Math.max(...ADMIN_STATS.daily);

  const kpis = [
    { label: "추천 요청수 (7일)", value: wonFormat(requests), sub: "위젯 노출→분석", icon: TrendingUp, tone: "var(--primary)" },
    { label: "구매 전환율", value: `${ADMIN_STATS.conversion}%`, sub: "추천→구매 클릭", icon: Target, tone: "var(--good)" },
    { label: "평균 핏 점수", value: `${ADMIN_STATS.avgScore}점`, sub: "추천 결과 평균", icon: Gauge, tone: "var(--mid)" },
    { label: "반품률 변화", value: `${ADMIN_STATS.returnRateDelta}%`, sub: "도입 전 대비", icon: PackageX, tone: "var(--good)" },
  ];

  return (
    <div className="flex flex-1 flex-col bg-page">
      <header className="border-b border-line bg-surface px-4 pb-3 pt-4">
        <div className="flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <BarChart3 className="h-5 w-5 text-primary" /> 브랜드 어드민
          </h1>
          <span className="flex items-center gap-1 rounded-full bg-soft px-2 py-1 text-[10px] font-bold text-muted">
            <Eye className="h-3 w-3" /> 읽기전용
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted">{ADMIN_STATS ? "MONO LABEL" : ""} · 위젯 사용 지표 집계</p>
      </header>

      {/* KPI */}
      <section className="grid grid-cols-2 gap-2.5 px-4 pt-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="rounded-md border border-line bg-surface p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-muted">{k.label}</span>
                <Icon className="h-4 w-4" style={{ color: k.tone }} />
              </div>
              <p className="mt-1.5 text-xl font-black text-ink" style={{ color: k.tone }}>{k.value}</p>
              <p className="mt-0.5 text-[10px] text-muted">{k.sub}</p>
            </div>
          );
        })}
      </section>

      {/* 최근 7일 추천요청 */}
      <section className="px-4 pt-4">
        <div className="rounded-md border border-line bg-surface p-3.5 shadow-sm">
          <p className="text-xs font-bold text-ink">최근 7일 추천 요청</p>
          <div className="mt-3 flex h-28 items-stretch justify-between gap-1.5">
            {ADMIN_STATS.daily.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-[4px] bg-primary/85"
                    style={{ height: `${(v / maxDaily) * 100}%` }}
                  />
                </div>
                <span className="text-[9px] text-muted">{i + 1}일</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 추천 사이즈 분포 */}
      <section className="px-4 pb-4 pt-4">
        <div className="rounded-md border border-line bg-surface p-3.5 shadow-sm">
          <p className="text-xs font-bold text-ink">추천 사이즈 분포</p>
          <div className="mt-3 flex flex-col gap-2.5">
            {ADMIN_STATS.sizeDist.map((s) => (
              <div key={s.size} className="flex items-center gap-2">
                <span className="w-7 text-sm font-bold text-ink">{s.size}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${s.pct}%` }} />
                </div>
                <span className="w-9 text-right text-xs font-bold text-muted">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
