import {
  LayoutDashboard, ShieldAlert, TrendingUp, Users2, Tags, FileSpreadsheet,
  ChevronDown, CircleCheck, TriangleAlert,
} from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "전사 종합 현황", on: true },
  { icon: ShieldAlert, label: "위험경보제 · 준수도평가" },
  { icon: TrendingUp, label: "현장별 불합리 추이" },
  { icon: Users2, label: "위험성평가 교육·발굴" },
  { icon: TriangleAlert, label: "작업중지권 · 개선제안" },
];

const KPI = [
  { k: "불합리 발생율", v: "3.2%", d: "↓ 0.4%p", up: false },
  { k: "작업중지 접수", v: "18건", d: "↑ 2건", up: true },
  { k: "교육 이수율", v: "94.6%", d: "↑ 1.8%p", up: true },
  { k: "개선제안 채택", v: "61건", d: "↑ 12건", up: true },
];

const SITE_BARS = [
  { k: "포항 3공구", v: 82 },
  { k: "평택 하이테크 2현장", v: 64 },
  { k: "여수 화학단지 2공구", v: 100 },
  { k: "울산 1공구", v: 47 },
  { k: "당진 하이테크 1현장", v: 71 },
];

const TABLE_ROWS = [
  { site: "포항 3공구", irr: 6, stop: 2, edu: "96.1%", adopt: 9 },
  { site: "평택 하이테크 2현장", irr: 4, stop: 1, edu: "93.4%", adopt: 7 },
  { site: "여수 화학단지 2공구", irr: 11, stop: 5, edu: "88.9%", adopt: 14 },
  { site: "울산 1공구", irr: 3, stop: 0, edu: "97.2%", adopt: 5 },
  { site: "당진 하이테크 1현장", irr: 7, stop: 3, edu: "91.0%", adopt: 8 },
];

const ERROR_ROWS = [
  { row: 24, col: "현장코드", reason: "미등록 코드값 — '평택하이텍2현장' (표준코드 '평택 하이테크 2현장'과 불일치)" },
  { row: 31, col: "발생일자", reason: "필수값 누락" },
  { row: 58, col: "분류", reason: "표준 분류 목록에 없는 값 — '기타2'" },
  { row: 77, col: "위험등급", reason: "허용 범위(상/중/하) 외 값 — '보통'" },
];

const ALIAS_MAP = [
  { alias: "평택하이텍2현장", std: "평택 하이테크 2현장" },
  { alias: "여수화학2공구", std: "여수 화학단지 2공구" },
  { alias: "울산1공구 ", std: "울산 1공구" },
];

function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
      <span className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
      </span>
      <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[11px] text-muted">{url}</span>
    </div>
  );
}

function Pill({ children, on }: { children: React.ReactNode; on?: boolean }) {
  return (
    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${on ? "border-primary bg-primary/10 text-primary" : "border-line text-muted"}`}>
      {children}
    </span>
  );
}

export function DashboardScreen() {
  return (
    <div className="relative overflow-hidden rounded-[8px] border border-line bg-surface text-[13px]">
      <BrowserChrome url="safety.internal/dashboard" />
      <div className="flex">
        <aside className="hidden sm:flex w-[168px] shrink-0 flex-col gap-1 border-r border-line bg-soft/60 p-3">
          <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">대시보드</p>
          {NAV.map((n) => (
            <div key={n.label} className={`flex items-center gap-2 rounded-[5px] px-2 py-1.5 text-[12px] ${n.on ? "bg-surface font-semibold text-ink shadow-sm" : "text-muted"}`}>
              <n.icon className={`h-3.5 w-3.5 shrink-0 ${n.on ? "text-accent" : "text-muted"}`} />
              <span className="truncate">{n.label}</span>
            </div>
          ))}
        </aside>

        <div className="min-w-0 flex-1 p-4">
          {/* 필터바 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 rounded-[5px] border border-line px-2.5 py-1.5 text-[12px] text-ink">전체 현장 (30) <ChevronDown className="h-3 w-3 text-muted" /></span>
            <span className="flex items-center gap-1 rounded-[5px] border border-line px-2.5 py-1.5 text-[12px] text-ink">유형 전체 <ChevronDown className="h-3 w-3 text-muted" /></span>
            <span className="flex items-center gap-1 rounded-[5px] border border-line px-2.5 py-1.5 text-[12px] text-ink">2026년 8월 <ChevronDown className="h-3 w-3 text-muted" /></span>
            <span className="ml-auto flex gap-1.5">
              <Pill on>일반현장</Pill>
              <Pill>하이테크</Pill>
            </span>
          </div>

          {/* KPI */}
          <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {KPI.map((k) => (
              <div key={k.k} className="rounded-[5px] border border-line p-3">
                <p className="text-[11px] text-muted">{k.k}</p>
                <p className="mt-1 text-[30px] font-bold leading-none tabular-nums text-ink">{k.v}</p>
                <p className={`mt-1.5 text-[11px] font-semibold tabular-nums ${k.up ? "text-accent" : "text-primary"}`}>{k.d}</p>
              </div>
            ))}
          </div>

          {/* 차트 */}
          <div className="mt-2.5 grid lg:grid-cols-[1.4fr_1fr] gap-2.5">
            <div className="rounded-[5px] border border-line p-3">
              <p className="text-[12px] font-semibold text-ink">현장별 불합리 발생 추이</p>
              <div className="mt-3 space-y-2">
                {SITE_BARS.map((s) => (
                  <div key={s.k} className="flex items-center gap-2">
                    <span className="w-[104px] shrink-0 truncate text-[11px] text-muted">{s.k}</span>
                    <div className="h-2.5 flex-1 rounded-full bg-soft overflow-hidden"><div style={{ width: `${s.v}%` }} className="h-full rounded-full bg-primary/70" /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[5px] border border-line p-3">
              <p className="text-[12px] font-semibold text-ink">위험성평가 등급 분포</p>
              <div className="mt-3 flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 rounded-full" style={{ background: "conic-gradient(var(--primary) 0% 62%, var(--accent) 62% 88%, var(--line) 88% 100%)" }} />
                <div className="space-y-1.5 text-[11px]">
                  <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" />안전 62%</p>
                  <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" />주의 26%</p>
                  <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-line" />위험 12%</p>
                </div>
              </div>
            </div>
          </div>

          {/* 표 */}
          <div className="mt-2.5 overflow-x-auto rounded-[5px] border border-line">
            <table className="w-full min-w-[560px] text-[12px]">
              <thead>
                <tr className="border-b border-line bg-soft/70 text-left text-muted">
                  <th className="px-3 py-2 font-medium">현장명</th>
                  <th className="px-3 py-2 font-medium text-right">불합리 발생</th>
                  <th className="px-3 py-2 font-medium text-right">작업중지 접수</th>
                  <th className="px-3 py-2 font-medium text-right">교육 이수율</th>
                  <th className="px-3 py-2 font-medium text-right">개선제안 채택</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_ROWS.map((r) => (
                  <tr key={r.site} className="border-b border-line last:border-0">
                    <td className="px-3 py-2 text-ink">{r.site}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-ink">{r.irr}건</td>
                    <td className="px-3 py-2 text-right tabular-nums text-ink">{r.stop}건</td>
                    <td className="px-3 py-2 text-right tabular-nums text-ink">{r.edu}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-ink">{r.adopt}건</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UploadValidationScreen() {
  return (
    <div className="relative overflow-hidden rounded-[8px] border border-line bg-surface text-[13px]">
      <BrowserChrome url="safety.internal/uploads/validate" />
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[5px] border border-line bg-soft/60 p-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><FileSpreadsheet className="h-5 w-5" /></span>
            <div>
              <p className="text-[12px] font-semibold text-ink">평택_하이테크2현장_2026-08.xlsx</p>
              <p className="text-[11px] text-muted">업로드 2026-08-20 09:41 · 평택 하이테크 2현장</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1 text-ink"><CircleCheck className="h-3.5 w-3.5 text-accent" /> 정상 121행</span>
            <span className="flex items-center gap-1 text-ink"><TriangleAlert className="h-3.5 w-3.5 text-primary" /> 오류 7행</span>
            <span className="text-muted">총 128행</span>
          </div>
        </div>

        <div className="mt-3 overflow-x-auto rounded-[5px] border border-line">
          <table className="w-full min-w-[480px] text-[12px]">
            <thead>
              <tr className="border-b border-line bg-soft/70 text-left text-muted">
                <th className="px-3 py-2 font-medium w-16">행번호</th>
                <th className="px-3 py-2 font-medium w-24">컬럼</th>
                <th className="px-3 py-2 font-medium">오류 사유</th>
              </tr>
            </thead>
            <tbody>
              {ERROR_ROWS.map((e) => (
                <tr key={e.row} className="border-b border-line last:border-0">
                  <td className="px-3 py-2 tabular-nums text-ink">{e.row}</td>
                  <td className="px-3 py-2 text-ink">{e.col}</td>
                  <td className="px-3 py-2 text-muted">{e.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 rounded-[5px] border border-line p-3">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink"><Tags className="h-3.5 w-3.5 text-accent" /> 별칭 → 표준코드 매핑</p>
          <div className="mt-2 space-y-1.5">
            {ALIAS_MAP.map((a) => (
              <div key={a.alias} className="flex items-center gap-2 text-[11px]">
                <span className="rounded-[5px] bg-soft px-2 py-1 text-muted">{a.alias}</span>
                <span className="text-muted">→</span>
                <span className="rounded-[5px] border border-line px-2 py-1 text-ink">{a.std}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="w-full space-y-6">
      <DashboardScreen />
      <UploadValidationScreen />
    </div>
  );
}
