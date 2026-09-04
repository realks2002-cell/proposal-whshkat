import { Factory, Activity, TrendingUp, CircleDollarSign } from "lucide-react";

const KPIS = [
  { k: "진행 프로젝트", v: "17", d: "▲ 3" },
  { k: "수주잔고", v: "82.4억", d: "▲ 6.1억" },
  { k: "평균 예상이익률", v: "18.6%", d: "▲ 1.2%p" },
  { k: "품질 불량률", v: "0.7%", d: "▼ 0.3%p" },
  { k: "미수금(환산)", v: "11.3억", d: "▼ 0.8억" },
];

const TOP_PROJECTS = [
  { k: "일본 T사 물류창고 BH", v: 92 },
  { k: "호주 W사 플랜트 철골", v: 74 },
  { k: "국내 P사 물류센터", v: 61 },
  { k: "국내 S사 공장 증축", v: 48 },
  { k: "일본 M사 교량 부재", v: 37 },
];

const DONUT = [
  { k: "BH 제작", v: 46, color: "#1D4ED8" },
  { k: "철강 유통", v: 27, color: "#0F766E" },
  { k: "수출 프로젝트", v: 18, color: "#14B8A6" },
  { k: "기타 가공", v: 9, color: "#93C5FD" },
];

const ROWS = [
  { name: "일본 T사 물류창고 BH", div: "수출·제작", rate: 21, margin: "+4.8억", good: true },
  { name: "국내 P사 물류센터", div: "제작", rate: 17, margin: "+2.9억", good: true },
  { name: "국내 S사 공장 증축", div: "유통", rate: 9, margin: "+0.7억", good: false },
];

export function EdenScreens() {
  // 도넛 conic-gradient 세그먼트 계산
  let acc = 0;
  const seg = DONUT.map((d) => {
    const start = acc;
    acc += d.v;
    return `${d.color} ${start}% ${acc}%`;
  }).join(", ");

  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-[8px] border border-line bg-surface shadow-sm">
        {/* 브라우저 바 */}
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">eden-os.app · 경영 대시보드</span>
        </div>

        <div className="p-4 sm:p-5">
          {/* KPI 행 */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {KPIS.map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-bg p-3">
                <p className="text-[11px] text-muted">{s.k}</p>
                <p className="mt-1 text-lg font-extrabold text-ink tabular-nums leading-none">{s.v}</p>
                <p className="mt-1 text-[10px] font-semibold text-accent">{s.d} 전월 대비</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid lg:grid-cols-5 gap-4">
            {/* 프로젝트별 예상이익 (가로 바) */}
            <div className="lg:col-span-3 rounded-[5px] border border-line bg-bg p-4">
              <div className="flex items-center gap-2 text-[12px] font-bold text-ink">
                <Factory className="h-4 w-4 text-primary" /> 프로젝트별 예상이익 Top 5
              </div>
              <ul className="mt-3 space-y-2.5">
                {TOP_PROJECTS.map((g) => (
                  <li key={g.k} className="flex items-center gap-3">
                    <span className="w-40 shrink-0 truncate text-[11px] text-muted">{g.k}</span>
                    <div className="flex-1 h-2.5 rounded-full bg-soft overflow-hidden">
                      <div style={{ width: `${g.v}%` }} className="h-full rounded-full bg-primary/80" />
                    </div>
                    <span className="w-7 shrink-0 text-right text-[11px] font-semibold text-ink tabular-nums">{g.v}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 매출 구성 비중 (도넛) */}
            <div className="lg:col-span-2 rounded-[5px] border border-line bg-bg p-4">
              <div className="flex items-center gap-2 text-[12px] font-bold text-ink">
                <Activity className="h-4 w-4 text-primary" /> 사업부별 매출 비중
              </div>
              <div className="mt-3 flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0 rounded-full" style={{ background: `conic-gradient(${seg})` }}>
                  <div className="absolute inset-[13px] rounded-full bg-bg grid place-items-center">
                    <span className="text-[11px] font-bold text-ink">매출</span>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {DONUT.map((d) => (
                    <li key={d.k} className="flex items-center gap-2 text-[11px] text-muted">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                      {d.k} <span className="font-semibold text-ink tabular-nums">{d.v}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 프로젝트별 손익 현황 테이블 */}
          <div className="mt-4 rounded-[5px] border border-line bg-bg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[12px] font-bold text-ink">
                <CircleDollarSign className="h-4 w-4 text-primary" /> 프로젝트별 손익 현황
              </div>
              <span className="rounded-[5px] border border-line bg-white px-2 py-0.5 text-[10px] font-semibold text-muted">엑셀 다운로드</span>
            </div>
            <div className="mt-3 space-y-2">
              {ROWS.map((r) => (
                <div key={r.name} className="flex items-center gap-3 rounded-[5px] border border-line bg-surface px-3 py-2">
                  <span className="w-40 shrink-0 truncate text-[12px] font-semibold text-ink">{r.name}</span>
                  <span className="w-16 shrink-0 text-[10px] text-muted">{r.div}</span>
                  <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden">
                    <div style={{ width: `${r.rate * 3}%` }} className="h-full rounded-full bg-accent" />
                  </div>
                  <span className="w-12 shrink-0 text-right text-[11px] font-semibold text-ink tabular-nums">{r.rate}%</span>
                  <span className={`w-12 shrink-0 text-right text-[11px] font-semibold tabular-nums ${r.good ? "text-primary" : "text-muted"}`}>{r.margin}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
            <TrendingUp className="h-3.5 w-3.5 text-accent" /> 환율(엔·달러·호주달러) 실시간 반영으로 미수금·예상이익이 자동 환산되며, 기성·수금 추이는 라인 차트로 함께 제공됩니다.
          </div>
        </div>
      </div>
    </div>
  );
}
