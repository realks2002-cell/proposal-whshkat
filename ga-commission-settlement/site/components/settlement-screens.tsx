import {
  LayoutDashboard, Upload, SlidersHorizontal, Scale, FileText, Building2,
  ArrowRight, Check, AlertTriangle, Bell,
} from "lucide-react";

function Win({ label, url, children }: { label: string; url: string; children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-[8px] border border-line bg-white shadow-md">
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">{url}</span>
        </div>
        {children}
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

const NAV = [
  { Ic: LayoutDashboard, l: "대시보드", on: true },
  { Ic: Upload, l: "엑셀 업로드" },
  { Ic: SlidersHorizontal, l: "시책 룰" },
  { Ic: Scale, l: "대사 검증" },
  { Ic: FileText, l: "지급내역서" },
  { Ic: Building2, l: "조직 관리" },
];

const KPI = [
  { k: "6월 정산 총액", v: "₩2,847,200,000", d: "원수사 28사 합산" },
  { k: "원수사 수신", v: "28 / 30", d: "2사 처리중" },
  { k: "대사 차액", v: "3건", d: "보정 필요" },
  { k: "대상 설계사", v: "1,284명", d: "본부 4 · 팀 37" },
];

const RECV = [
  { n: "삼성생명", s: "완료", v: 100 },
  { n: "한화생명", s: "완료", v: 100 },
  { n: "교보생명", s: "완료", v: 100 },
  { n: "메리츠화재", s: "처리중 67%", v: 67 },
  { n: "DB손해보험", s: "대기", v: 12 },
];

const BARS = [52, 61, 58, 73, 80, 94];

const MATCH = [
  { n: "삼성생명", paid: "412,300,000", calc: "412,300,000", diff: "0", ok: true },
  { n: "한화생명", paid: "388,100,000", calc: "388,100,000", diff: "0", ok: true },
  { n: "메리츠화재", paid: "124,500,000", calc: "124,487,600", diff: "+12,400", ok: false },
  { n: "교보생명", paid: "201,900,000", calc: "201,900,000", diff: "0", ok: true },
];

const MAPCOLS = [
  { src: "증권번호", dst: "policy_no" },
  { src: "수수료금액", dst: "commission" },
  { src: "설계사명", dst: "planner_name" },
  { src: "시책(프로모션)", dst: "incentive" },
];

export function SettlementScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 정산 대시보드 (와이드) */}
      <Win label="정산 대시보드 — 월별 정산 현황" url="ga-settlement.app/dashboard">
        <div className="flex">
          {/* 사이드바 */}
          <aside className="hidden sm:flex w-[136px] shrink-0 flex-col gap-1 bg-ink px-3 py-3.5">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-primary text-[9px] font-black text-white">GA</span>
              <span className="text-[11px] font-bold text-white">정산센터</span>
            </div>
            {NAV.map((m) => (
              <div key={m.l} className={`flex items-center gap-2 rounded-[5px] px-2 py-1.5 text-[10px] ${m.on ? "bg-white/12 font-semibold text-white" : "text-white/55"}`}>
                <m.Ic className="h-3.5 w-3.5" /> {m.l}
              </div>
            ))}
          </aside>

          {/* 메인 */}
          <div className="flex-1 min-w-0 bg-bg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h4 className="text-[14px] font-bold text-ink">2026년 6월 정산</h4>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-amber-700">마감 전</span>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 text-muted" />
                <span className="rounded-[5px] bg-primary px-2.5 py-1 text-[10px] font-semibold text-white">정산 마감</span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
              {KPI.map((s) => (
                <div key={s.k} className="rounded-[5px] border border-line bg-white p-2.5">
                  <p className="text-[9px] text-muted">{s.k}</p>
                  <p className="mt-0.5 text-[14px] font-extrabold text-ink tabular-nums leading-tight">{s.v}</p>
                  <p className="text-[8px] text-accent">{s.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid lg:grid-cols-2 gap-2.5">
              <div className="rounded-[5px] border border-line bg-white p-3">
                <p className="text-[10px] font-bold text-ink">원수사 엑셀 수신 현황</p>
                <div className="mt-2 space-y-1.5">
                  {RECV.map((r) => (
                    <div key={r.n}>
                      <div className="flex items-center justify-between text-[9px]">
                        <span className="font-medium text-ink">{r.n}</span>
                        <span className={r.v === 100 ? "text-accent" : "text-muted"}>{r.s}</span>
                      </div>
                      <div className="mt-0.5 h-1.5 rounded-full bg-soft overflow-hidden">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${r.v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[5px] border border-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-ink">월별 정산 추이</p>
                  <span className="text-[8px] text-muted">최근 6개월</span>
                </div>
                <div className="mt-3 flex h-[78px] items-end justify-between gap-2">
                  {BARS.map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: i === 5 ? "var(--primary)" : "var(--line)" }} />
                  ))}
                </div>
                <div className="mt-1 flex justify-between text-[7px] text-muted">
                  <span>1월</span><span>2월</span><span>3월</span><span>4월</span><span>5월</span><span>6월</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">

        {/* 2. 원수사 엑셀 매핑 */}
        <Win label="원수사 엑셀 동적 매핑 — 템플릿 등록" url="ga-settlement.app/upload/mapping">
          <div className="bg-bg p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-ink">한화생명 · 6월 수수료.xlsx</p>
              <span className="rounded-full bg-soft px-2 py-0.5 text-[9px] font-semibold text-primary">템플릿 매칭됨</span>
            </div>

            <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-x-2 gap-y-1.5">
              <p className="text-[8px] font-semibold uppercase tracking-wider text-muted">원본 컬럼</p>
              <span className="w-3.5" />
              <p className="text-[8px] font-semibold uppercase tracking-wider text-muted">마스터 필드</p>
              {MAPCOLS.map((c) => (
                <FragmentRow key={c.dst} src={c.src} dst={c.dst} />
              ))}
            </div>

            <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-medium text-ink">행 변환 진행</span>
                <span className="text-muted tabular-nums">12,480 / 18,200</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-soft overflow-hidden">
                <div className="h-full w-[67%] rounded-full bg-primary" />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[9px] font-medium text-red-600">
                <AlertTriangle className="h-3 w-3" /> 3개 행 형식 오류 — 정산 전 검토 필요
              </p>
            </div>
          </div>
        </Win>

        {/* 3. 대사 · 차액 검증 */}
        <Win label="대사 검증 — 원수사 지급 ↔ 시스템 계산" url="ga-settlement.app/reconcile">
          <div className="bg-bg p-4">
            <div className="overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[1.1fr_1fr_1fr_0.9fr] bg-soft px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                <span>원수사</span><span className="text-right">원수사 지급</span><span className="text-right">시스템 계산</span><span className="text-right">차액</span>
              </div>
              {MATCH.map((m) => (
                <div key={m.n} className="grid grid-cols-[1.1fr_1fr_1fr_0.9fr] items-center border-t border-line bg-white px-2.5 py-1.5 text-[9px]">
                  <span className="font-medium text-ink">{m.n}</span>
                  <span className="text-right tabular-nums text-muted">{m.paid}</span>
                  <span className="text-right tabular-nums text-muted">{m.calc}</span>
                  <span className={`text-right tabular-nums font-bold ${m.ok ? "text-accent" : "text-red-600"}`}>{m.diff}</span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[9px] font-medium text-red-600">
                <AlertTriangle className="h-3 w-3" /> 차액 1건 · 수동 보정 필요
              </span>
              <span className="flex items-center gap-1 rounded-[5px] bg-primary px-2.5 py-1 text-[9px] font-semibold text-white">
                보정 후 마감 <ArrowRight className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[8px] text-muted">
              <Check className="h-2.5 w-2.5 text-accent" /> 모든 보정 내역은 감사 로그에 기록됩니다.
            </p>
          </div>
        </Win>
      </div>
    </div>
  );
}

function FragmentRow({ src, dst }: { src: string; dst: string }) {
  return (
    <>
      <span className="rounded-[5px] border border-line bg-white px-2.5 py-1.5 text-[9px] text-ink">{src}</span>
      <ArrowRight className="h-3 w-3 text-muted" />
      <span className="rounded-[5px] bg-soft px-2.5 py-1.5 font-mono text-[9px] text-primary">{dst}</span>
    </>
  );
}
