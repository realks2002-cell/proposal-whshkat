// 화면 예시 — 관리자 통계 대시보드 목업 (졸업생 취업지원·포트폴리오 아카이빙 플랫폼)
// 디자인 토큰만 사용(raw hex 금지). 상태 배지만 의미색(emerald/amber) 소량 허용.
import {
  GraduationCap, LayoutDashboard, Users, Boxes,
  ClipboardList, MessageSquare, BarChart3, Search,
} from "lucide-react";

const NAV = [
  { label: "대시보드", icon: LayoutDashboard, active: true },
  { label: "회원관리", icon: Users },
  { label: "포트폴리오", icon: Boxes },
  { label: "취업현황", icon: ClipboardList },
  { label: "커뮤니티", icon: MessageSquare },
  { label: "통계", icon: BarChart3 },
];

const KPIS = [
  { k: "전체 회원", v: "1,284", u: "명" },
  { k: "포트폴리오 등록률", v: "76", u: "%" },
  { k: "이번 달 제출률", v: "68", u: "%" },
  { k: "미제출자", v: "41", u: "명" },
];

// 월별 취업현황 제출 추이 (%)
const MONTH_BARS = [
  { m: "1월", v: 48 },
  { m: "2월", v: 55 },
  { m: "3월", v: 61 },
  { m: "4월", v: 59 },
  { m: "5월", v: 70 },
  { m: "6월", v: 68 },
  { m: "7월", v: 76 },
];

// 취업 상태 분포 (합계 100)
const STATUS = [
  { k: "취업 확정", v: 42, color: "var(--primary)" },
  { k: "진행 중", v: 33, color: "var(--accent)" },
  { k: "미정 · 준비", v: 25, color: "var(--soft)" },
];

const ROWS = [
  { name: "김서연", job: "프론트엔드 개발", status: "취업 확정", tone: "emerald", tutor: "이현우 교수", date: "07.05" },
  { name: "박준호", job: "UX/UI 디자인", status: "진행 중", tone: "amber", tutor: "정민아 교수", date: "07.04" },
  { name: "최유진", job: "데이터 분석", status: "취업 확정", tone: "emerald", tutor: "이현우 교수", date: "07.03" },
  { name: "정다은", job: "마케팅 기획", status: "진행 중", tone: "amber", tutor: "정민아 교수", date: "07.02" },
  { name: "한지훈", job: "백엔드 개발", status: "취업 확정", tone: "emerald", tutor: "김태호 교수", date: "07.01" },
];

const toneMap: Record<string, string> = {
  emerald: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
};

// 도넛(파이) — conic-gradient 누적
const donutStops = (() => {
  let acc = 0;
  return STATUS.map((s) => {
    const from = acc;
    acc += s.v;
    return `${s.color} ${from}% ${acc}%`;
  }).join(", ");
})();

export function AppScreens() {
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
          <span className="ml-1.5 flex items-center gap-1.5 rounded-[5px] border border-line bg-surface px-2.5 py-0.5 text-[10px] text-muted">
            <Search className="h-2.5 w-2.5" /> career.univ.ac.kr/admin
          </span>
        </div>

        <div className="flex">
          {/* 사이드바 */}
          <aside className="hidden sm:flex w-[152px] shrink-0 flex-col border-r border-line bg-soft/50">
            <div className="flex items-center gap-2 px-4 h-12 border-b border-line">
              <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-primary text-white">
                <GraduationCap className="h-3.5 w-3.5" />
              </span>
              <span className="text-[12px] font-bold text-ink">취업지원</span>
            </div>
            <nav className="flex flex-col gap-0.5 p-2.5">
              {NAV.map((n) => {
                const Icon = n.icon;
                return (
                  <span
                    key={n.label}
                    className={`flex items-center gap-2 rounded-[5px] px-2.5 py-1.5 text-[12px] ${
                      n.active ? "bg-primary/15 font-semibold text-primary" : "text-muted"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" /> {n.label}
                  </span>
                );
              })}
            </nav>
          </aside>

          {/* 본문 */}
          <div className="flex-1 min-w-0 p-4">
            <div className="flex items-baseline justify-between">
              <h4 className="text-[15px] font-bold text-ink">취업지원 현황 대시보드</h4>
              <span className="hidden sm:inline text-[11px] text-muted">2026년 7월 기준</span>
            </div>

            {/* KPI 카드 4 */}
            <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {KPIS.map((c) => (
                <div key={c.k} className="rounded-[5px] border border-line bg-bg p-3">
                  <p className="text-[11px] text-muted leading-tight">{c.k}</p>
                  <p className="mt-1.5 text-[20px] font-extrabold text-ink tabular-nums leading-none">
                    {c.v}<span className="ml-0.5 text-[12px] font-semibold text-muted">{c.u}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* 차트 영역 */}
            <div className="mt-2.5 grid lg:grid-cols-3 gap-2.5">
              {/* 막대: 월별 제출 추이 */}
              <div className="lg:col-span-2 rounded-[5px] border border-line bg-bg p-3">
                <p className="text-[12px] font-semibold text-ink">월별 취업현황 제출 추이</p>
                <div className="mt-4 flex items-end gap-2 h-[104px]">
                  {MONTH_BARS.map((b) => (
                    <div key={b.m} className="flex flex-1 flex-col items-center gap-1.5">
                      <div className="flex w-full items-end justify-center" style={{ height: 84 }}>
                        <div
                          className="w-full max-w-[18px] rounded-t-[3px] bg-primary/80"
                          style={{ height: `${b.v}%` }}
                        />
                      </div>
                      <span className="text-[9px] text-muted">{b.m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 도넛: 취업 상태 분포 */}
              <div className="rounded-[5px] border border-line bg-bg p-3">
                <p className="text-[12px] font-semibold text-ink">취업 상태 분포</p>
                <div className="mt-3 flex items-center gap-3">
                  <div
                    className="relative h-[72px] w-[72px] shrink-0 rounded-full"
                    style={{ background: `conic-gradient(${donutStops})` }}
                  >
                    <div className="absolute inset-[13px] rounded-full bg-bg grid place-items-center">
                      <span className="text-[13px] font-extrabold text-ink tabular-nums">76%</span>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {STATUS.map((s) => (
                      <li key={s.k} className="flex items-center gap-1.5 text-[10px] text-muted">
                        <span className="h-2 w-2 rounded-[2px]" style={{ background: s.color }} />
                        {s.k} <span className="font-semibold text-ink tabular-nums">{s.v}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 하단 표: 최근 취업현황 입력 */}
            <div className="mt-2.5 rounded-[5px] border border-line bg-bg overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2 border-b border-line">
                <p className="text-[12px] font-semibold text-ink">최근 취업현황 입력</p>
                <span className="text-[10px] text-muted">전담교원 지정 완료</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] text-[11px]">
                  <thead>
                    <tr className="bg-soft/60 text-muted">
                      <th className="px-3 py-1.5 text-left font-medium">학생명</th>
                      <th className="px-3 py-1.5 text-left font-medium">직무</th>
                      <th className="px-3 py-1.5 text-left font-medium">상태</th>
                      <th className="px-3 py-1.5 text-left font-medium">전담교원</th>
                      <th className="px-3 py-1.5 text-right font-medium">제출일</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r.name} className="border-t border-line">
                        <td className="px-3 py-1.5 font-semibold text-ink whitespace-nowrap">{r.name}</td>
                        <td className="px-3 py-1.5 text-muted whitespace-nowrap">{r.job}</td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneMap[r.tone]}`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="px-3 py-1.5 text-muted whitespace-nowrap">{r.tutor}</td>
                        <td className="px-3 py-1.5 text-right text-muted tabular-nums whitespace-nowrap">{r.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
