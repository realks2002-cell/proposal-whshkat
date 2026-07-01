import {
  LayoutDashboard, Boxes, SlidersHorizontal, FileSpreadsheet, Building2, Package,
  ArrowRight, Check, Upload, Download, Bell,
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
  { Ic: Building2, l: "병원 승인" },
  { Ic: Package, l: "상품 마스터" },
  { Ic: SlidersHorizontal, l: "맞춤 단가" },
  { Ic: Boxes, l: "발주 관리" },
  { Ic: FileSpreadsheet, l: "ERP 연동" },
];

const KPI = [
  { k: "당월 총발주액", v: "₩184,920,000", d: "전월 대비 +12%" },
  { k: "가입대기 병원", v: "6곳", d: "승인 검토중" },
  { k: "맞춤단가 매핑 상품", v: "342종", d: "병원별 단가 적용" },
  { k: "당월 발주건수", v: "1,287건", d: "처리 완료 1,254" },
];

const RATE = [
  { n: "○○요양병원", s: "가동중 98%", v: 98 },
  { n: "햇살요양병원", s: "가동중 86%", v: 86 },
  { n: "참사랑요양병원", s: "가동중 74%", v: 74 },
  { n: "푸른숲요양병원", s: "가동중 61%", v: 61 },
  { n: "온누리요양병원", s: "휴면 12%", v: 12 },
];

const RANK = [
  { n: "성인용 기저귀 (대형)", q: "2,840박스" },
  { n: "고단백 요양식 (200ml)", q: "1,960박스" },
  { n: "일회용 위생장갑 (M)", q: "1,420박스" },
  { n: "방수 시트 (90×60)", q: "980매" },
  { n: "물티슈 (대용량)", q: "760팩" },
];

const PRICEMAP = [
  { n: "○○요양병원", base: "9,500", price: "8,300", rate: "-12.6%" },
  { n: "햇살요양병원", base: "9,500", price: "8,800", rate: "-7.4%" },
  { n: "참사랑요양병원", base: "9,500", price: "9,100", rate: "-4.2%" },
  { n: "푸른숲요양병원", base: "9,500", price: "9,500", rate: "기본가" },
];

const ERPROWS = [
  { no: "ORD-260612-018", h: "○○요양병원", ship: "출고완료", deli: "배송중", pay: "미정산", ok: true },
  { no: "ORD-260612-024", h: "햇살요양병원", ship: "출고완료", deli: "배송완료", pay: "정산완료", ok: true },
  { no: "ORD-260613-007", h: "참사랑요양병원", ship: "준비중", deli: "대기", pay: "미정산", ok: false },
  { no: "ORD-260613-011", h: "푸른숲요양병원", ship: "출고완료", deli: "배송완료", pay: "미정산", ok: true },
];

export function AppScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 관리자 대시보드 (와이드) */}
      <Win label="관리자 대시보드 — 발주 현황 한눈에" url="nursing-order.app/dashboard">
        <div className="flex">
          {/* 사이드바 */}
          <aside className="hidden sm:flex w-[140px] shrink-0 flex-col gap-1 bg-ink px-3 py-3.5">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-primary text-[8px] font-black text-white">B2B</span>
              <span className="text-[11px] font-bold text-white">발주센터</span>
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
                <h4 className="text-[14px] font-bold text-ink">2026년 6월 발주 현황</h4>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">실시간</span>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 text-muted" />
                <span className="rounded-[5px] bg-primary px-2.5 py-1 text-[10px] font-semibold text-white">ERP 엑셀 내보내기</span>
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
                <p className="text-[10px] font-bold text-ink">병원별 가동률</p>
                <div className="mt-2 space-y-1.5">
                  {RATE.map((r) => (
                    <div key={r.n}>
                      <div className="flex items-center justify-between text-[9px]">
                        <span className="font-medium text-ink">{r.n}</span>
                        <span className={r.v >= 60 ? "text-accent" : "text-muted"}>{r.s}</span>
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
                  <p className="text-[10px] font-bold text-ink">상품 인기순위</p>
                  <span className="text-[8px] text-muted">당월 누적</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {RANK.map((r, i) => (
                    <div key={r.n} className="flex items-center justify-between text-[9px]">
                      <span className="flex items-center gap-1.5 font-medium text-ink">
                        <span className="grid h-4 w-4 place-items-center rounded-[4px] bg-soft text-[8px] font-bold text-primary tabular-nums">{i + 1}</span>
                        {r.n}
                      </span>
                      <span className="tabular-nums text-muted">{r.q}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">

        {/* 2. 병원별 맞춤 단가 매핑 */}
        <Win label="병원별 맞춤 단가 매핑 — 상품별 개별 단가" url="nursing-order.app/price-mapping">
          <div className="bg-bg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-soft text-primary"><Package className="h-3.5 w-3.5" /></span>
                <div>
                  <p className="text-[11px] font-bold text-ink leading-tight">성인용 기저귀 (대형)</p>
                  <p className="text-[8px] text-muted">기본가 ₩9,500 · 카테고리 위생용품</p>
                </div>
              </div>
              <span className="flex items-center gap-1 rounded-[5px] border border-line bg-white px-2 py-1 text-[9px] font-semibold text-primary">
                <Upload className="h-3 w-3" /> 엑셀 일괄 업로드
              </span>
            </div>

            <div className="mt-3 overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[1.3fr_0.8fr_0.9fr_0.7fr] bg-soft px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                <span>병원</span><span className="text-right">기본가</span><span className="text-right">맞춤 단가</span><span className="text-right">할인율</span>
              </div>
              {PRICEMAP.map((p) => (
                <div key={p.n} className="grid grid-cols-[1.3fr_0.8fr_0.9fr_0.7fr] items-center border-t border-line bg-white px-2.5 py-1.5 text-[9px]">
                  <span className="font-medium text-ink">{p.n}</span>
                  <span className="text-right tabular-nums text-muted line-through">{p.base}</span>
                  <span className="text-right">
                    <span className="rounded-[4px] bg-soft px-1.5 py-0.5 font-mono font-semibold text-primary tabular-nums">{p.price}</span>
                  </span>
                  <span className={`text-right tabular-nums font-bold ${p.rate === "기본가" ? "text-muted" : "text-accent"}`}>{p.rate}</span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[8px] text-muted">
                <Check className="h-2.5 w-2.5 text-accent" /> 병원 로그인 시 자기 단가만 자동 노출됩니다.
              </span>
              <span className="flex items-center gap-1 rounded-[5px] bg-primary px-2.5 py-1 text-[9px] font-semibold text-white">
                단가 저장 <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </Win>

        {/* 3. ERP 엑셀 양방향 연동 */}
        <Win label="ERP 엑셀 연동 — 결과 업로드 → 상태 자동 갱신" url="nursing-order.app/erp-sync">
          <div className="bg-bg p-4">
            <div className="flex items-center gap-1.5">
              <span className="flex flex-1 items-center justify-center gap-1 rounded-[5px] border border-line bg-white px-2 py-1.5 text-[9px] font-semibold text-primary">
                <Download className="h-3 w-3" /> ERP 양식 다운로드
              </span>
              <span className="flex flex-1 items-center justify-center gap-1 rounded-[5px] bg-primary px-2 py-1.5 text-[9px] font-semibold text-white">
                <Upload className="h-3 w-3" /> 결과 엑셀 업로드
              </span>
            </div>

            <div className="mt-2.5 rounded-[5px] border border-line bg-white p-2.5">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-medium text-ink">본사 결과 엑셀 분석 — 6월_출고결과.xlsx</span>
                <span className="text-muted tabular-nums">1,254 / 1,287</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-soft overflow-hidden">
                <div className="h-full w-[97%] rounded-full bg-primary" />
              </div>
              <p className="mt-1.5 text-[8px] text-accent">주문번호 매칭 → 배송·출고·결제 상태 일괄 자동 갱신</p>
            </div>

            <div className="mt-2.5 overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] bg-soft px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                <span>주문번호 / 병원</span><span className="text-right">출고</span><span className="text-right">배송</span><span className="text-right">결제</span>
              </div>
              {ERPROWS.map((r) => (
                <div key={r.no} className="grid grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] items-center border-t border-line bg-white px-2.5 py-1.5 text-[8px]">
                  <span className="min-w-0">
                    <span className="block font-mono font-semibold text-ink leading-tight">{r.no}</span>
                    <span className="block text-muted leading-tight">{r.h}</span>
                  </span>
                  <span className={`text-right font-semibold ${r.ship === "출고완료" ? "text-emerald-700" : "text-amber-700"}`}>{r.ship}</span>
                  <span className={`text-right font-semibold ${r.deli === "배송완료" ? "text-emerald-700" : r.deli === "대기" ? "text-muted" : "text-primary"}`}>{r.deli}</span>
                  <span className={`text-right font-semibold ${r.pay === "정산완료" ? "text-emerald-700" : "text-muted"}`}>{r.pay}</span>
                </div>
              ))}
            </div>
          </div>
        </Win>
      </div>
    </div>
  );
}
