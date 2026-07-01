import {
  LayoutDashboard, Ship, FileText, Mail, Wallet, Boxes,
  ArrowRight, Check, AlertTriangle, Bell, Sparkles, Languages, Search,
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
  { Ic: Boxes, l: "선번 · 발주" },
  { Ic: Ship, l: "선적 스케줄" },
  { Ic: FileText, l: "견적 · 인보이스" },
  { Ic: Mail, l: "AI 메일함" },
  { Ic: Wallet, l: "재무 · 정산" },
];

const KPI = [
  { k: "이번달 선적", v: "37건", d: "진행 21 · 완료 16" },
  { k: "진행 발주(PO)", v: "52건", d: "납기 임박 6" },
  { k: "매출 / 매입", v: "$1.84M", d: "미지급 $213K" },
  { k: "미회신 메일", v: "8건", d: "AI 리마인드 대기" },
];

// 월별 선적 캘린더 (요일×주)
const CAL = [
  0, 1, 0, 2, 0, 0, 1,
  0, 0, 3, 0, 1, 0, 0,
  2, 0, 0, 1, 0, 2, 0,
  0, 1, 0, 0, 3, 0, 1,
];
const CAL_COLOR = ["", "bg-primary/30", "bg-primary/60", "bg-accent"];

const BARS = [
  { in: 58, out: 72 }, { in: 64, out: 61 }, { in: 52, out: 80 },
  { in: 71, out: 68 }, { in: 60, out: 88 }, { in: 76, out: 94 },
];

const DUE = [
  { n: "OSAKA-2406 · 강관 12T", s: "D-2", warn: true },
  { n: "SHANGHAI-2406 · 밸브류", s: "D-4", warn: true },
  { n: "LA-2405 · 플랜지 세트", s: "D-9", warn: false },
];

const MAILS = [
  { lang: "JP", flag: "🇯🇵", from: "marubeni-trade.co.jp", subj: "クレーム：入荷品の寸法不良について", tag: "클레임", tone: "red" as const, sum: "수입품 치수 불량 클레임 — 선번 OSAKA-2406 관련, 긴급 회신 필요" },
  { lang: "EN", flag: "🇺🇸", from: "westport-supply.com", subj: "RFQ — Stainless flange 300 units", tag: "견적요청", tone: "blue" as const, sum: "스테인리스 플랜지 300개 견적 요청 → 견적 초안 자동 생성됨" },
  { lang: "CN", flag: "🇨🇳", from: "sino-steel.cn", subj: "关于交货期的确认", tag: "일반", tone: "gray" as const, sum: "납기일 확인 요청 — 선적 스케줄과 자동 대조" },
];
const TONE: Record<string, string> = {
  red: "bg-red-50 text-red-700",
  blue: "bg-primary/10 text-primary",
  gray: "bg-soft text-muted",
};

const PACK = [
  { no: "1", desc: "SUS304 Flange 4\"", qty: "120", net: "840", gross: "905" },
  { no: "2", desc: "SUS304 Flange 6\"", qty: "90", net: "1,080", gross: "1,150" },
  { no: "3", desc: "Gasket Set", qty: "300", net: "45", gross: "60" },
];

export function AppScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 통합 대시보드 (와이드) */}
      <Win label="무역 ERP 통합 대시보드 — 선적·발주·재무 한눈에" url="trade-erp.app/dashboard">
        <div className="flex">
          {/* 사이드바 */}
          <aside className="hidden sm:flex w-[136px] shrink-0 flex-col gap-1 bg-ink px-3 py-3.5">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-primary text-[9px] font-black text-white">TR</span>
              <span className="text-[11px] font-bold text-white">무역센터</span>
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
                <h4 className="text-[14px] font-bold text-ink">2026년 6월 운영 현황</h4>
                <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[9px] font-semibold text-accent">실시간</span>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 text-muted" />
                <span className="rounded-[5px] bg-primary px-2.5 py-1 text-[10px] font-semibold text-white">월 마감</span>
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

            <div className="mt-2.5 grid lg:grid-cols-[1.1fr_1fr] gap-2.5">
              {/* 선적 캘린더 */}
              <div className="rounded-[5px] border border-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-ink">월별 선적 스케줄</p>
                  <span className="text-[8px] text-muted">선적일 기준</span>
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1">
                  {["S","M","T","W","T","F","S"].map((d, i) => (
                    <span key={i} className="text-center text-[7px] text-muted">{d}</span>
                  ))}
                  {CAL.map((v, i) => (
                    <span key={i} className={`aspect-square rounded-[3px] ${v ? CAL_COLOR[v] : "bg-soft"}`} />
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-2 text-[7px] text-muted">
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-primary/30" />예정</span>
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-primary/60" />선적중</span>
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-accent" />완료</span>
                </div>
              </div>

              {/* 매입/매출 추이 */}
              <div className="rounded-[5px] border border-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-ink">매입 / 매출 추이</p>
                  <span className="text-[8px] text-muted">최근 6개월</span>
                </div>
                <div className="mt-3 flex h-[60px] items-end justify-between gap-1.5">
                  {BARS.map((b, i) => (
                    <div key={i} className="flex flex-1 items-end gap-0.5">
                      <div className="flex-1 rounded-t-[2px] bg-line" style={{ height: `${b.in}%` }} />
                      <div className="flex-1 rounded-t-[2px] bg-primary" style={{ height: `${b.out}%` }} />
                    </div>
                  ))}
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[7px] text-muted">
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-line" />매입</span>
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-primary" />매출</span>
                </div>
              </div>
            </div>

            {/* 납기 임박 */}
            <div className="mt-2.5 rounded-[5px] border border-line bg-white p-3">
              <p className="text-[10px] font-bold text-ink">납기 임박 알림</p>
              <div className="mt-2 grid sm:grid-cols-3 gap-1.5">
                {DUE.map((d) => (
                  <div key={d.n} className="flex items-center justify-between rounded-[5px] bg-soft px-2 py-1.5">
                    <span className="truncate text-[9px] text-ink">{d.n}</span>
                    <span className={`ml-1.5 shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-bold ${d.warn ? "bg-red-50 text-red-600" : "bg-white text-muted"}`}>{d.s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">

        {/* 2. AI 다국어 메일 분석 */}
        <Win label="AI 메일함 — 다국어 자동 분석 · 클레임 선별" url="trade-erp.app/mailbox/ai">
          <div className="bg-bg p-4">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-ink">
                <Languages className="h-3.5 w-3.5 text-primary" /> 수신함 자동 분류
              </p>
              <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[8px] font-semibold text-primary">
                <Sparkles className="h-2.5 w-2.5" /> OpenAI 분석
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {MAILS.map((m) => (
                <div key={m.subj} className="rounded-[5px] border border-line bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[9px] text-muted">
                      <span>{m.flag}</span>
                      <span className="rounded-[3px] bg-soft px-1 py-0.5 font-mono text-[7px] text-muted">{m.lang}</span>
                      {m.from}
                    </span>
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${TONE[m.tone]}`}>{m.tag}</span>
                  </div>
                  <p className="mt-1 truncate text-[10px] font-semibold text-ink">{m.subj}</p>
                  <p className="mt-1 flex gap-1 text-[8px] text-muted leading-snug">
                    <Sparkles className="h-2.5 w-2.5 shrink-0 text-accent" /> {m.sum}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 rounded-[5px] bg-soft px-2.5 py-1.5">
              <Search className="h-3 w-3 text-primary" />
              <span className="text-[8px] text-muted">자연어 검색: “지난달 오사카向 미지급 건 보여줘”</span>
            </div>
          </div>
        </Win>

        {/* 3. 견적 → 인보이스/패킹리스트 자동 생성 */}
        <Win label="견적 → Commercial Invoice · Packing List 자동 생성" url="trade-erp.app/documents/auto">
          <div className="bg-bg p-4">
            <div className="flex items-center gap-1.5 text-[9px]">
              <span className="rounded-[5px] bg-soft px-2 py-1 font-semibold text-muted">견적서 #Q-2406-018</span>
              <ArrowRight className="h-3 w-3 text-muted" />
              <span className="rounded-[5px] bg-primary/10 px-2 py-1 font-semibold text-primary">PO 발주</span>
              <ArrowRight className="h-3 w-3 text-muted" />
              <span className="rounded-[5px] bg-accent/10 px-2 py-1 font-semibold text-accent">선적 문서</span>
            </div>

            <div className="mt-3 overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[0.4fr_1.4fr_0.6fr_0.7fr_0.7fr] bg-soft px-2 py-1.5 text-[8px] font-semibold text-muted">
                <span>No</span><span>Description</span><span className="text-right">Q&apos;ty</span><span className="text-right">N.W</span><span className="text-right">G.W</span>
              </div>
              {PACK.map((p) => (
                <div key={p.no} className="grid grid-cols-[0.4fr_1.4fr_0.6fr_0.7fr_0.7fr] items-center border-t border-line bg-white px-2 py-1.5 text-[9px]">
                  <span className="text-muted">{p.no}</span>
                  <span className="font-medium text-ink">{p.desc}</span>
                  <span className="text-right tabular-nums text-muted">{p.qty}</span>
                  <span className="text-right tabular-nums text-muted">{p.net}</span>
                  <span className="text-right tabular-nums text-muted">{p.gross}</span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[9px] font-medium text-accent">
                <Check className="h-3 w-3" /> 발주 데이터에서 자동 매핑 완료
              </span>
              <span className="flex items-center gap-1 rounded-[5px] bg-primary px-2.5 py-1 text-[9px] font-semibold text-white">
                PDF 생성 <ArrowRight className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[8px] text-muted">
              <AlertTriangle className="h-2.5 w-2.5 text-amber-500" /> 수기 재입력 0회 — 견적·발주 데이터를 그대로 인보이스/패킹리스트로 변환합니다.
            </p>
          </div>
        </Win>
      </div>
    </div>
  );
}
