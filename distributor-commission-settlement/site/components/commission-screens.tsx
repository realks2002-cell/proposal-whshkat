import {
  LayoutDashboard, Users, SlidersHorizontal, Upload, FileText, Wallet, ShieldAlert,
  ArrowRight, Check, AlertTriangle, Lock,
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
  { Ic: Users, l: "조직 관리" },
  { Ic: SlidersHorizontal, l: "상품·수당정책" },
  { Ic: Upload, l: "ERP 업로드" },
  { Ic: FileText, l: "거래원장" },
  { Ic: Lock, l: "월정산" },
  { Ic: Wallet, l: "지급관리" },
  { Ic: ShieldAlert, l: "감사로그" },
];

const KPI = [
  { k: "이번달 정산 총액", v: "₩412,800,000", d: "총판 18 · 대리점 96" },
  { k: "총판 수", v: "18개", d: "전월 대비 +1" },
  { k: "대리점 수", v: "96개", d: "정산 대상" },
  { k: "정산 확정 대기", v: "3건", d: "마감 전 검토 필요" },
];

const RECV = [
  { n: "서울중부총판", s: "확정 완료", v: 100 },
  { n: "경기남부총판", s: "확정 완료", v: 100 },
  { n: "인천총판", s: "검토중 72%", v: 72 },
  { n: "부산경남총판", s: "검토중 45%", v: 45 },
  { n: "대전충청총판", s: "대기", v: 10 },
];

const BARS = [58, 64, 61, 77, 85, 96];

const MAPCOLS = [
  { src: "출고번호", dst: "shipment_no" },
  { src: "거래처코드", dst: "dealer_code" },
  { src: "출고수량", dst: "qty" },
  { src: "출고일자", dst: "shipped_at" },
];

const SETTLE = [
  { n: "강남대리점", qty: "2,480", unit: "1,200", amt: "2,976,000" },
  { n: "송파대리점", qty: "1,920", unit: "1,200", amt: "2,304,000" },
  { n: "분당대리점", qty: "3,150", unit: "1,150", amt: "3,622,500" },
  { n: "일산대리점", qty: "1,540", unit: "1,150", amt: "1,771,000" },
];

export function CommissionScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 관리자 정산 대시보드 (와이드) */}
      <Win label="관리자 대시보드 — 총판·대리점 정산 현황" url="settlement.app/admin/dashboard">
        <div className="flex">
          {/* 사이드바 */}
          <aside className="hidden sm:flex w-[136px] shrink-0 flex-col gap-1 bg-ink px-3 py-3.5">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-primary text-[9px] font-black text-white">D</span>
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
                <h4 className="text-[14px] font-bold text-ink">2026년 7월 정산</h4>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-amber-700">마감 전</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-[5px] bg-primary px-2.5 py-1 text-[10px] font-semibold text-white">정산 확정</span>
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
                <p className="text-[10px] font-bold text-ink">총판별 정산 검토 현황</p>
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
                  <p className="text-[10px] font-bold text-ink">월별 정산 총액 추이</p>
                  <span className="text-[8px] text-muted">최근 6개월</span>
                </div>
                <div className="mt-3 flex h-[78px] items-end justify-between gap-2">
                  {BARS.map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: i === 5 ? "var(--primary)" : "var(--line)" }} />
                  ))}
                </div>
                <div className="mt-1 flex justify-between text-[7px] text-muted">
                  <span>2월</span><span>3월</span><span>4월</span><span>5월</span><span>6월</span><span>7월</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">

        {/* 2. ERP 엑셀 업로드 · 중복 검증 */}
        <Win label="ERP 출고데이터 업로드 — 고유키 중복 검증" url="settlement.app/admin/erp-upload">
          <div className="bg-bg p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-ink">7월 3주차 · 출고내역.csv</p>
              <span className="rounded-full bg-soft px-2 py-0.5 text-[9px] font-semibold text-primary">필드 매핑됨</span>
            </div>

            <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-x-2 gap-y-1.5">
              <p className="text-[8px] font-semibold uppercase tracking-wider text-muted">원본 컬럼</p>
              <span className="w-3.5" />
              <p className="text-[8px] font-semibold uppercase tracking-wider text-muted">시스템 필드</p>
              {MAPCOLS.map((c) => (
                <FragmentRow key={c.dst} src={c.src} dst={c.dst} />
              ))}
            </div>

            <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-medium text-ink">출고 고유키 중복 검증</span>
                <span className="text-muted tabular-nums">8,240 / 8,412행</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-soft overflow-hidden">
                <div className="h-full w-[98%] rounded-full bg-primary" />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[9px] font-medium text-accent">
                <Check className="h-3 w-3" /> 중복 172건 자동 스킵 · 신규 8,240건 등록
              </p>
            </div>
          </div>
        </Win>

        {/* 3. 월정산 확정 (마감) */}
        <Win label="월정산 확정 — 스냅샷 기준 자동계산" url="settlement.app/admin/settlement/close">
          <div className="bg-bg p-4">
            <div className="overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[1.1fr_0.8fr_0.8fr_1fr] bg-soft px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                <span>대리점</span><span className="text-right">출고수량</span><span className="text-right">수당단가</span><span className="text-right">정산금액</span>
              </div>
              {SETTLE.map((s) => (
                <div key={s.n} className="grid grid-cols-[1.1fr_0.8fr_0.8fr_1fr] items-center border-t border-line bg-white px-2.5 py-1.5 text-[9px]">
                  <span className="font-medium text-ink">{s.n}</span>
                  <span className="text-right tabular-nums text-muted">{s.qty}</span>
                  <span className="text-right tabular-nums text-muted">{s.unit}</span>
                  <span className="text-right tabular-nums font-bold text-ink">{s.amt}</span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[9px] font-medium text-amber-700">
                <AlertTriangle className="h-3 w-3" /> 확정 후 소속·단가 스냅샷은 불변 처리됩니다
              </span>
              <span className="flex items-center gap-1 rounded-[5px] bg-primary px-2.5 py-1 text-[9px] font-semibold text-white">
                정산 확정 <ArrowRight className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[8px] text-muted">
              <Lock className="h-2.5 w-2.5 text-accent" /> 확정 이후 변경은 정정 이력으로만 반영되며 감사로그에 기록됩니다.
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
