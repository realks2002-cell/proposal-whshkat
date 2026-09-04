import { Users, Target, Activity, TrendingUp, CheckCircle2 } from "lucide-react";

const KPIS = [
  { k: "전체 참여자", v: "128", d: "▲ 6" },
  { k: "코칭목표", v: "342", d: "▲ 18" },
  { k: "행동지표", v: "911", d: "▲ 41" },
  { k: "평균 진행률", v: "68%", d: "▲ 4%p" },
  { k: "이번주 체크인율", v: "82%", d: "▲ 7%p" },
];

const TOP_GOALS = [
  { k: "경청과 공감으로 신뢰 쌓기", v: 92 },
  { k: "명확한 목표 정렬", v: 78 },
  { k: "피드백을 성장 기회로", v: 64 },
  { k: "실행 우선순위 정하기", v: 51 },
  { k: "회고로 학습 습관화", v: 43 },
];

const DONUT = [
  { k: "대인", v: 45, color: "#6D5AE0" },
  { k: "개인", v: 25, color: "#8B5CF6" },
  { k: "사고", v: 18, color: "#B5A8F5" },
  { k: "결과", v: 12, color: "#E0DAFB" },
];

const ROWS = [
  { name: "김서연", grp: "리더십 A", goals: 4, rate: 84, checkin: true },
  { name: "이준호", grp: "리더십 A", goals: 3, rate: 61, checkin: true },
  { name: "박민지", grp: "실무 B", goals: 5, rate: 47, checkin: false },
];

export function CoachingScreens() {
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
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">coachhub.app · 성과 대시보드</span>
        </div>

        <div className="p-4 sm:p-5">
          {/* KPI 행 */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {KPIS.map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-bg p-3">
                <p className="text-[11px] text-muted">{s.k}</p>
                <p className="mt-1 text-lg font-extrabold text-ink tabular-nums leading-none">{s.v}</p>
                <p className="mt-1 text-[10px] font-semibold text-accent">{s.d} 지난주 대비</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid lg:grid-cols-5 gap-4">
            {/* Top 코칭목표 (가로 바) */}
            <div className="lg:col-span-3 rounded-[5px] border border-line bg-bg p-4">
              <div className="flex items-center gap-2 text-[12px] font-bold text-ink">
                <Target className="h-4 w-4 text-primary" /> 많이 설정한 코칭목표 Top 5
              </div>
              <ul className="mt-3 space-y-2.5">
                {TOP_GOALS.map((g) => (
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

            {/* 역량 분류별 비중 (도넛) */}
            <div className="lg:col-span-2 rounded-[5px] border border-line bg-bg p-4">
              <div className="flex items-center gap-2 text-[12px] font-bold text-ink">
                <Activity className="h-4 w-4 text-primary" /> 역량 분류별 비중
              </div>
              <div className="mt-3 flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0 rounded-full" style={{ background: `conic-gradient(${seg})` }}>
                  <div className="absolute inset-[13px] rounded-full bg-bg grid place-items-center">
                    <span className="text-[11px] font-bold text-ink">역량</span>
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

          {/* 참여자별 현황 테이블 */}
          <div className="mt-4 rounded-[5px] border border-line bg-bg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[12px] font-bold text-ink">
                <Users className="h-4 w-4 text-primary" /> 참여자별 목표 입력 현황
              </div>
              <span className="rounded-[5px] border border-line bg-white px-2 py-0.5 text-[10px] font-semibold text-muted">엑셀 다운로드</span>
            </div>
            <div className="mt-3 space-y-2">
              {ROWS.map((r) => (
                <div key={r.name} className="flex items-center gap-3 rounded-[5px] border border-line bg-surface px-3 py-2">
                  <span className="w-14 shrink-0 text-[12px] font-semibold text-ink">{r.name}</span>
                  <span className="w-16 shrink-0 text-[10px] text-muted">{r.grp}</span>
                  <span className="w-12 shrink-0 text-[10px] text-muted">목표 {r.goals}</span>
                  <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden">
                    <div style={{ width: `${r.rate}%` }} className="h-full rounded-full bg-accent" />
                  </div>
                  <span className="w-9 shrink-0 text-right text-[11px] font-semibold text-ink tabular-nums">{r.rate}%</span>
                  {r.checkin
                    ? <span className="flex items-center gap-0.5 text-[10px] font-semibold text-primary"><CheckCircle2 className="h-3 w-3" /> 완료</span>
                    : <span className="text-[10px] font-semibold text-muted">미완료</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
            <TrendingUp className="h-3.5 w-3.5 text-accent" /> 주간 체크인·실행 추이는 라인 차트로, 목표–행동지표 연결은 히트맵으로 함께 제공됩니다.
          </div>
        </div>
      </div>
    </div>
  );
}
