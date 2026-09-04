import {
  LayoutDashboard, Users, PhoneCall, Unlock, FileSignature, BarChart3, Settings,
  ArrowRight, MousePointerClick, History,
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
  { Ic: Users, l: "고객DB 관리" },
  { Ic: PhoneCall, l: "상담 관리" },
  { Ic: Unlock, l: "오픈DB 관리" },
  { Ic: FileSignature, l: "계약·출고" },
  { Ic: BarChart3, l: "매체·직원 통계" },
  { Ic: Settings, l: "시스템 관리" },
];

const FUNNEL = [
  { k: "신규DB", v: "1,482", w: 100 },
  { k: "유효DB", v: "1,196", w: 81 },
  { k: "통화", v: "864", w: 58 },
  { k: "견적", v: "402", w: 27 },
  { k: "계약", v: "118", w: 8 },
];

const MEDIA_RANK = [
  { n: "Meta(인스타)", db: 612, rate: "9.6%", cpa: "184,200" },
  { n: "Google", db: 388, rate: "8.1%", cpa: "221,000" },
  { n: "네이버", db: 260, rate: "5.8%", cpa: "266,500" },
  { n: "블로그·엔카(UTM)", db: 222, rate: "4.3%", cpa: "—" },
];

const TIMELINE = [
  { t: "09.02 14:12", e: "신규 DB 등록", d: "Meta 인스타그램 광고 · 캠페인 \"장기렌트_9월\" 유입", who: "시스템 자동" },
  { t: "09.02 14:13", e: "최초 배정", d: "순번제 자동배정", who: "→ 김선영 담당" },
  { t: "09.02 16:40", e: "상담", d: "통화 성공 · 견적 관심 확인", who: "김선영" },
  { t: "09.05 10:02", e: "상담", d: "3차 부재 처리", who: "김선영" },
  { t: "09.06 09:00", e: "오픈DB 전환", d: "배정 후 4일 무접촉 조건 충족 · 자동 오픈 (1회차)", who: "시스템 자동" },
  { t: "09.06 09:14", e: "재배정 (Pick)", d: "오픈DB 선착순 획득", who: "→ 박준혁 담당" },
  { t: "09.07 11:30", e: "견적 발송", d: "그랜저 하이브리드 48개월", who: "박준혁" },
  { t: "09.12 15:20", e: "계약 완료", d: "계약금 입금 확인 · 출고 대기 전환", who: "박준혁" },
];

export function CrmScreens() {
  return (
    <div className="flex flex-col items-center gap-8">
      {/* 1. 대시보드 — 퍼널 + 매체 순위 */}
      <Win label="대시보드 — 광고비 → DB → 계약 퍼널 한 줄 + 매체 순위" url="sales-crm.app/dashboard">
        <div className="flex">
          <aside className="hidden sm:flex w-[136px] shrink-0 flex-col gap-1 bg-ink px-3 py-3.5">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-primary text-[9px] font-black text-white">CRM</span>
              <span className="text-[11px] font-bold text-white">영업관리</span>
            </div>
            {NAV.map((m) => (
              <div key={m.l} className={`flex items-center gap-2 rounded-[5px] px-2 py-1.5 text-[10px] ${m.on ? "bg-white/12 font-semibold text-white" : "text-white/55"}`}>
                <m.Ic className="h-3.5 w-3.5" /> {m.l}
              </div>
            ))}
          </aside>

          <div className="flex-1 min-w-0 bg-bg p-4">
            <div className="flex items-center justify-between">
              <h4 className="text-[14px] font-bold text-ink">2026년 9월 · 전체 실적</h4>
              <span className="rounded-[5px] border border-line bg-white px-2 py-1 text-[9px] text-muted">기준: 계약일</span>
            </div>

            <div className="mt-3 rounded-[5px] border border-line bg-white p-3">
              <p className="text-[10px] font-bold text-ink">유입 → 계약 퍼널</p>
              <div className="mt-2.5 space-y-1.5">
                {FUNNEL.map((f) => (
                  <div key={f.k} className="flex items-center gap-2">
                    <span className="w-11 shrink-0 text-[9px] text-muted">{f.k}</span>
                    <div className="flex-1 h-3.5 rounded-[3px] bg-soft overflow-hidden">
                      <div className="h-full rounded-[3px] bg-primary/80" style={{ width: `${f.w}%` }} />
                    </div>
                    <span className="w-10 shrink-0 text-right text-[9px] font-bold tabular-nums text-ink">{f.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2.5 rounded-[5px] border border-line bg-white p-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-ink">광고매체별 순위</p>
                <span className="flex items-center gap-1 text-[8px] text-accent"><MousePointerClick className="h-2.5 w-2.5" /> 숫자 클릭 → 고객 목록</span>
              </div>
              <div className="mt-2 overflow-hidden rounded-[5px] border border-line">
                <div className="grid grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr] bg-soft px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                  <span>매체</span><span className="text-right">DB수</span><span className="text-right">계약률</span><span className="text-right">CPA</span>
                </div>
                {MEDIA_RANK.map((m) => (
                  <div key={m.n} className="grid grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr] items-center border-t border-line bg-white px-2.5 py-1.5 text-[9px]">
                    <span className="font-medium text-ink">{m.n}</span>
                    <span className="text-right tabular-nums text-primary underline decoration-dotted">{m.db}</span>
                    <span className="text-right tabular-nums text-ink">{m.rate}</span>
                    <span className="text-right tabular-nums text-muted">{m.cpa}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">
        {/* 2. 고객 이력 타임라인 */}
        <Win label="고객 상세 — 거쳐 간 담당자·상담 전체 이력" url="sales-crm.app/customers/LD-20260902-0417">
          <div className="bg-bg p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-ink">최○○ 고객 · LD-20260902-0417</p>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[9px] font-semibold text-accent">계약 완료</span>
            </div>
            <p className="mt-1 text-[9px] text-muted">최초 유입 Meta(인스타그램) · 최초 담당 김선영 · 현재 담당 박준혁</p>

            <div className="mt-3 relative border-l border-line ml-2 max-h-[190px] overflow-y-auto pr-1">
              {TIMELINE.map((e, i) => (
                <div key={i} className="relative pl-4 pb-2.5 last:pb-0">
                  <span className="absolute -left-[3.5px] top-1 h-1.5 w-1.5 rounded-full bg-primary" />
                  <div className="flex items-center justify-between">
                    <span className="text-[8.5px] font-semibold text-ink">{e.e}</span>
                    <span className="text-[8px] tabular-nums text-muted">{e.t}</span>
                  </div>
                  <p className="text-[8.5px] text-muted leading-snug">{e.d} <span className="text-primary">{e.who}</span></p>
                </div>
              ))}
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[8px] text-muted"><History className="h-2.5 w-2.5" /> 값은 덮어쓰지 않고 이벤트로 누적, 현재 상태는 계산해서 표시</p>
          </div>
        </Win>

        {/* 3. 광고매체 통계 드릴다운 */}
        <Win label="광고매체 통계 — 숫자 클릭 시 원본 고객 목록" url="sales-crm.app/stats/media?filter=meta">
          <div className="bg-bg p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-ink">Meta(인스타그램) · 9월 계약 32건</p>
              <span className="rounded-[5px] bg-primary px-2 py-1 text-[9px] font-semibold text-white">드릴다운 열림</span>
            </div>
            <div className="mt-2.5 overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[0.9fr_1fr_0.9fr_0.9fr] bg-soft px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                <span>고객</span><span>최초 담당 → 계약 담당</span><span className="text-right">경과일</span><span className="text-right">계약액</span>
              </div>
              {[
                { c: "최○○", flow: "김선영 → 박준혁", days: "10일", amt: "1,240,000" },
                { c: "정○○", flow: "이도현 (동일)", days: "3일", amt: "980,000" },
                { c: "한○○", flow: "박준혁 → 박준혁", days: "14일", amt: "1,560,000" },
                { c: "오○○", flow: "김선영 → 이도현", days: "21일", amt: "1,180,000" },
              ].map((r, i) => (
                <div key={i} className="grid grid-cols-[0.9fr_1fr_0.9fr_0.9fr] items-center border-t border-line bg-white px-2.5 py-1.5 text-[9px]">
                  <span className="font-medium text-ink">{r.c}</span>
                  <span className="text-muted">{r.flow}</span>
                  <span className="text-right tabular-nums text-muted">{r.days}</span>
                  <span className="text-right tabular-nums text-ink">{r.amt}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[9px] font-medium text-primary">
              모든 숫자는 저장값이 아닌 원본 이력에서 즉시 계산 <ArrowRight className="h-3 w-3" />
            </p>
          </div>
        </Win>
      </div>
    </div>
  );
}
