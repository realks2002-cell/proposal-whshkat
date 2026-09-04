import {
  LayoutDashboard, Boxes, ShoppingCart, Warehouse, TrendingUp, Bot,
  ArrowRight, Bell, AlertTriangle, Sparkles, Send,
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
  { Ic: Boxes, l: "BOM 관리" },
  { Ic: ShoppingCart, l: "구매·발주" },
  { Ic: Warehouse, l: "재고 관리" },
  { Ic: TrendingUp, l: "MC 원가분석" },
  { Ic: Bot, l: "AI 질의" },
];

const KPI = [
  { k: "이달 구매금액", v: "₩1,284,600,000", d: "전월 대비 +6.2%" },
  { k: "안전재고 미달", v: "17개 자재", d: "긴급 발주 필요" },
  { k: "발주 대기", v: "9건", d: "승인 대기중" },
  { k: "표준 대비 실행MC", v: "+3.8%", d: "상승" },
];

const LOWSTOCK = [
  { n: "커넥터 모듈 CN-224", s: "재고 8 / 안전 40", v: 20 },
  { n: "RF 필터 RF-091", s: "재고 22 / 안전 60", v: 37 },
  { n: "PCB 기판 PB-A17", s: "재고 55 / 안전 80", v: 69 },
  { n: "전원 IC PW-773", s: "재고 71 / 안전 90", v: 79 },
];

const BARS = [58, 64, 61, 70, 82, 96];

const MC = [
  { n: "5G 중계기 RU-500", std: "1,240,000", act: "1,287,600", diff: "+47,600", ok: false },
  { n: "광트랜시버 OT-10G", std: "382,000", act: "382,000", diff: "0", ok: true },
  { n: "스위치 모듈 SW-24P", std: "915,000", act: "958,300", diff: "+43,300", ok: false },
  { n: "안테나 유닛 AT-330", std: "204,500", act: "204,500", diff: "0", ok: true },
];

const FACTORS = [
  { k: "단가 상승", v: 42, c: "var(--primary)" },
  { k: "환율·원자재", v: 28, c: "var(--accent)" },
  { k: "공급업체 변경", v: 18, c: "#d43e76" },
  { k: "BOM 변경", v: 12, c: "var(--line)" },
];

export function MfgPurchaseScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 구매·재고 통합 대시보드 (와이드) */}
      <Win label="구매·재고 통합 대시보드" url="mfg-purchase.app/dashboard">
        <div className="flex">
          <aside className="hidden sm:flex w-[136px] shrink-0 flex-col gap-1 bg-ink px-3 py-3.5">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-primary text-[9px] font-black text-white">PO</span>
              <span className="text-[11px] font-bold text-white">구매관리</span>
            </div>
            {NAV.map((m) => (
              <div key={m.l} className={`flex items-center gap-2 rounded-[5px] px-2 py-1.5 text-[10px] ${m.on ? "bg-white/12 font-semibold text-white" : "text-white/55"}`}>
                <m.Ic className="h-3.5 w-3.5" /> {m.l}
              </div>
            ))}
          </aside>

          <div className="flex-1 min-w-0 bg-bg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h4 className="text-[14px] font-bold text-ink">2026년 8월 구매·재고 현황</h4>
                <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-red-600">미달 17건</span>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 text-muted" />
                <span className="rounded-[5px] bg-primary px-2.5 py-1 text-[10px] font-semibold text-white">자동 발주 확인</span>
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
                <p className="text-[10px] font-bold text-ink">안전재고 미달 자재</p>
                <div className="mt-2 space-y-1.5">
                  {LOWSTOCK.map((r) => (
                    <div key={r.n}>
                      <div className="flex items-center justify-between text-[9px]">
                        <span className="font-medium text-ink">{r.n}</span>
                        <span className="text-red-600">{r.s}</span>
                      </div>
                      <div className="mt-0.5 h-1.5 rounded-full bg-soft overflow-hidden">
                        <div className="h-full rounded-full bg-red-500" style={{ width: `${r.v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[5px] border border-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-ink">월별 구매금액 추이</p>
                  <span className="text-[8px] text-muted">최근 6개월</span>
                </div>
                <div className="mt-3 flex h-[78px] items-end justify-between gap-2">
                  {BARS.map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: i === 5 ? "var(--primary)" : "var(--line)" }} />
                  ))}
                </div>
                <div className="mt-1 flex justify-between text-[7px] text-muted">
                  <span>3월</span><span>4월</span><span>5월</span><span>6월</span><span>7월</span><span>8월</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">

        {/* 2. MC(원가) 변동 분석 */}
        <Win label="MC 원가 변동 분석 — 표준 ↔ 실행 차액" url="mfg-purchase.app/mc-analysis">
          <div className="bg-bg p-4">
            <div className="overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[1.2fr_1fr_1fr_0.9fr] bg-soft px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                <span>모델</span><span className="text-right">표준 MC</span><span className="text-right">실행 MC</span><span className="text-right">차액</span>
              </div>
              {MC.map((m) => (
                <div key={m.n} className="grid grid-cols-[1.2fr_1fr_1fr_0.9fr] items-center border-t border-line bg-white px-2.5 py-1.5 text-[9px]">
                  <span className="font-medium text-ink">{m.n}</span>
                  <span className="text-right tabular-nums text-muted">{m.std}</span>
                  <span className="text-right tabular-nums text-muted">{m.act}</span>
                  <span className={`text-right tabular-nums font-bold ${m.ok ? "text-accent" : "text-red-600"}`}>{m.diff}</span>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[9px] font-bold text-ink">원가 상승 4요인 귀속</p>
            <div className="mt-1.5 space-y-1.5">
              {FACTORS.map((f) => (
                <div key={f.k}>
                  <div className="flex items-center justify-between text-[9px]">
                    <span className="font-medium text-ink">{f.k}</span>
                    <span className="tabular-nums text-muted">{f.v}%</span>
                  </div>
                  <div className="mt-0.5 h-1.5 rounded-full bg-soft overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${f.v}%`, background: f.c }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2.5 flex items-center gap-1.5 text-[8px] text-red-600">
              <AlertTriangle className="h-2.5 w-2.5" /> RU-500 모델 차액 상위 — 단가 상승 요인 42%
            </p>
          </div>
        </Win>

        {/* 3. AI 자연어 질의 */}
        <Win label="AI 통계 대시보드 — 자연어 질의" url="mfg-purchase.app/ai-query">
          <div className="bg-bg p-4">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <p className="text-[10px] font-bold text-ink">AI 구매 데이터 질의</p>
            </div>

            <div className="mt-2.5 flex items-center gap-2 rounded-[5px] border border-line bg-white px-2.5 py-2">
              <span className="text-[9px] text-ink">"이번 분기 공급업체별 구매금액 상위 5개 보여줘"</span>
              <Send className="ml-auto h-3 w-3 text-primary shrink-0" />
            </div>

            <div className="mt-2.5 rounded-[5px] border border-line bg-white p-2.5">
              <p className="text-[8px] font-semibold uppercase tracking-wider text-muted">템플릿 매칭 · 공급업체별 구매금액 TOP5</p>
              <div className="mt-2 space-y-1.5">
                {[
                  { n: "㈜대성전자", v: 100, t: "₩312M" },
                  { n: "한빛RF", v: 78, t: "₩244M" },
                  { n: "성진커넥터", v: 61, t: "₩190M" },
                  { n: "우진PCB", v: 44, t: "₩137M" },
                ].map((b) => (
                  <div key={b.n}>
                    <div className="flex items-center justify-between text-[9px]"><span className="font-medium text-ink">{b.n}</span><span className="font-bold text-ink tabular-nums">{b.t}</span></div>
                    <div className="mt-0.5 h-1.5 rounded-full bg-soft overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: `${b.v}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-[8px] text-muted">정형 템플릿 매핑 방식 · 자유형 SQL 생성 제외</span>
              <span className="flex items-center gap-1 rounded-[5px] bg-primary px-2.5 py-1 text-[9px] font-semibold text-white">
                리포트 PDF <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </Win>
      </div>
    </div>
  );
}
