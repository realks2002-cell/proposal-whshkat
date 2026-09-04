import { ChevronLeft, Search, MapPin, CreditCard, Flower2, Share2 } from "lucide-react";

// 장례식장 예약 및 용품 견적 플랫폼 — 화면 예시 폰 프레임 목업 3종
// (① 검색·빈소현황 · ② 예약·결제 · ③ 용품견적·모바일부고장)
// 톤: 도메인 특성상 차분하고 정중하게 — 정본 팔레트(primary/accent) 안에서 여백 넉넉히, 채도 낮은 톤 유지.

const HALLS = [
  { name: "서울추모의집", area: "서울 · 강남구", status: "예약가능" },
  { name: "한빛장례식장", area: "서울 · 송파구", status: "예약가능" },
  { name: "청솔장례문화원", area: "경기 · 성남시", status: "마감" },
];

const ITEMS = [
  { l: "관 (오동나무)", p: "800,000원" },
  { l: "수의 (전통 삼베)", p: "1,200,000원" },
  { l: "제단 장식 (기본형)", p: "500,000원" },
];

function PhoneFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[240px] rounded-[28px] border-[6px] border-ink/85 bg-surface shadow-lg overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-24 rounded-b-2xl bg-ink/85 z-10" />
        <div className="h-[440px] overflow-hidden">{children}</div>
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

function StatusBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-soft px-4 pt-6 pb-3">
      <ChevronLeft className="h-4 w-4 text-muted" />
      <span className="text-base font-bold text-ink">{title}</span>
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      {/* 1. 지역별 검색 + 빈소현황 */}
      <PhoneFrame label="① 장례식장 검색 · 빈소현황">
        <StatusBar title="장례식장 찾기" />
        <div className="p-3">
          <div className="flex items-center gap-2 rounded-[8px] border border-line bg-soft px-3 py-2">
            <Search className="h-4 w-4 text-muted" />
            <span className="text-[12px] text-muted">지역 · 장례식장명 검색</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {HALLS.map((h) => (
              <div key={h.name} className="rounded-[8px] border border-line bg-bg p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-bold text-ink">{h.name}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted"><MapPin className="h-3 w-3" /> {h.area}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${h.status === "예약가능" ? "bg-accent/15 text-accent" : "bg-line/60 text-muted"}`}>{h.status}</span>
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <span key={i} className={`h-4 rounded-[3px] ${i === 2 || i === 3 ? "bg-line/50" : "bg-primary/25"}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>

      {/* 2. 예약 신청 + PG 결제 */}
      <PhoneFrame label="② 예약 신청 · PG 결제">
        <StatusBar title="예약 정보 확인" />
        <div className="p-3">
          <div className="rounded-[8px] border border-primary/30 bg-soft p-3">
            <p className="text-[13px] font-bold text-ink">서울추모의집 · 3빈소</p>
            <p className="mt-1 text-[11px] text-muted">2026.08.16(일) 09:00 입실</p>
          </div>
          <p className="mt-4 text-[11px] font-semibold text-muted">결제 방식</p>
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between rounded-[8px] border-2 border-primary bg-bg px-3 py-2.5">
              <span className="text-[12px] font-bold text-ink">예약금 결제</span>
              <span className="text-[12px] font-bold text-primary">500,000원</span>
            </div>
            <div className="flex items-center justify-between rounded-[8px] border border-line bg-bg px-3 py-2.5 opacity-60">
              <span className="text-[12px] text-muted">전액 결제</span>
              <span className="text-[12px] text-muted">3,200,000원</span>
            </div>
          </div>
          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-[8px] bg-primary py-3 text-sm font-bold text-white">
            <CreditCard className="h-4 w-4" /> 결제하기
          </button>
          <p className="mt-2 text-center text-[10px] text-muted">결제 후 장례식장 승인이 진행됩니다</p>
        </div>
      </PhoneFrame>

      {/* 3. 용품 견적 산출기 + 모바일 부고장 */}
      <PhoneFrame label="③ 용품 견적 · 모바일 부고장">
        <StatusBar title="용품 견적서" />
        <div className="p-3">
          <div className="space-y-2">
            {ITEMS.map((it) => (
              <div key={it.l} className="flex items-center justify-between rounded-[8px] border border-line bg-bg px-3 py-2">
                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-ink"><Flower2 className="h-3.5 w-3.5 text-accent" /> {it.l}</span>
                <span className="text-[12px] font-bold text-ink">{it.p}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between rounded-[8px] bg-soft px-3 py-2.5">
            <span className="text-[12px] font-bold text-ink">견적 합계</span>
            <span className="text-[13px] font-extrabold text-primary">2,500,000원</span>
          </div>
          <div className="mt-4 rounded-[8px] border-2 border-dashed border-line bg-soft/60 p-3 text-center">
            <p className="text-[12px] font-bold text-ink">故 김○○ 님 부고</p>
            <p className="mt-1 text-[10px] text-muted">서울추모의집 3빈소 · 발인 08.18(화)</p>
          </div>
          <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#FEE500] py-2.5 text-[12px] font-bold text-[#3C1E1E]">
            <Share2 className="h-4 w-4" /> 카카오톡으로 부고 공유
          </button>
        </div>
      </PhoneFrame>
    </div>
  );
}
