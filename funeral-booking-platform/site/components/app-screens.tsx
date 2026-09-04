import { Search, MapPin, CreditCard, Flower2, Share2, ChevronRight } from "lucide-react";

// 장례식장 예약 및 용품 견적 플랫폼 — 화면 예시 데스크톱 브라우저 목업 3종
// (① 검색·빈소현황 · ② 예약·결제 · ③ 용품견적·모바일부고장)
// 웹(반응형)이므로 폰 목업이 아니라 브라우저 목업 사용. 톤은 도메인 특성상 차분하고 정중하게 — 정본 팔레트 안에서 여백 넉넉히, 채도 낮은 톤 유지.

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

function SiteHeader({ current }: { current: string }) {
  const nav = ["장례식장 찾기", "용품 견적", "부고장", "마이페이지"];
  return (
    <div className="flex items-center gap-6 border-b border-line bg-white px-5 py-3">
      <span className="text-[13px] font-extrabold text-ink">가온마루</span>
      <div className="flex items-center gap-4">
        {nav.map((n) => (
          <span key={n} className={`text-[11px] font-semibold ${n === current ? "text-primary" : "text-muted"}`}>{n}</span>
        ))}
      </div>
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* 1. 지역별 검색 + 빈소현황 */}
      <Win label="① 장례식장 검색 · 빈소현황" url="gaonmaru.co.kr/search">
        <SiteHeader current="장례식장 찾기" />
        <div className="h-[300px] overflow-hidden bg-bg p-4">
          <div className="flex items-center gap-2 rounded-[8px] border border-line bg-white px-3 py-2 shadow-sm">
            <Search className="h-4 w-4 text-muted" />
            <span className="text-[11px] text-muted">지역 · 장례식장명 검색</span>
          </div>
          <div className="mt-3 space-y-2">
            {HALLS.map((h) => (
              <div key={h.name} className="flex items-center justify-between rounded-[8px] border border-line bg-white p-2.5 shadow-sm">
                <div>
                  <p className="text-[12px] font-bold text-ink">{h.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted"><MapPin className="h-3 w-3" /> {h.area}</p>
                  <div className="mt-1.5 grid grid-cols-7 gap-1">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <span key={i} className={`h-3 w-4 rounded-[2px] ${i === 2 || i === 3 ? "bg-line/50" : "bg-primary/25"}`} />
                    ))}
                  </div>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${h.status === "예약가능" ? "bg-accent/15 text-accent" : "bg-line/60 text-muted"}`}>{h.status}</span>
              </div>
            ))}
          </div>
        </div>
      </Win>

      {/* 2. 예약 신청 + PG 결제 */}
      <Win label="② 예약 신청 · PG 결제" url="gaonmaru.co.kr/booking/pay">
        <SiteHeader current="장례식장 찾기" />
        <div className="h-[300px] overflow-hidden bg-bg p-4">
          <div className="rounded-[8px] border border-primary/30 bg-white p-3 shadow-sm">
            <p className="text-[12px] font-bold text-ink">서울추모의집 · 3빈소</p>
            <p className="mt-1 text-[10px] text-muted">2026.08.16(일) 09:00 입실</p>
          </div>
          <p className="mt-3 text-[10px] font-semibold text-muted">결제 방식</p>
          <div className="mt-2 space-y-1.5">
            <div className="flex items-center justify-between rounded-[8px] border-2 border-primary bg-white px-3 py-2">
              <span className="text-[11px] font-bold text-ink">예약금 결제</span>
              <span className="text-[11px] font-bold text-primary">500,000원</span>
            </div>
            <div className="flex items-center justify-between rounded-[8px] border border-line bg-white px-3 py-2 opacity-60">
              <span className="text-[11px] text-muted">전액 결제</span>
              <span className="text-[11px] text-muted">3,200,000원</span>
            </div>
          </div>
          <button className="mt-3 flex w-full max-w-[220px] items-center justify-center gap-2 rounded-[8px] bg-primary py-2.5 text-[12px] font-bold text-white">
            <CreditCard className="h-3.5 w-3.5" /> 결제하기
          </button>
          <p className="mt-2 text-[10px] text-muted">결제 후 장례식장 승인이 진행됩니다</p>
        </div>
      </Win>

      {/* 3. 용품 견적 산출기 + 모바일 부고장 */}
      <Win label="③ 용품 견적 · 부고장 공유" url="gaonmaru.co.kr/quote">
        <SiteHeader current="용품 견적" />
        <div className="h-[300px] overflow-hidden bg-bg p-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="space-y-1.5">
                {ITEMS.map((it) => (
                  <div key={it.l} className="flex items-center justify-between rounded-[8px] border border-line bg-white px-2.5 py-1.5 shadow-sm">
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-ink"><Flower2 className="h-3 w-3 text-accent" /> {it.l}</span>
                    <span className="text-[10px] font-bold text-ink">{it.p}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between rounded-[8px] bg-soft px-2.5 py-2">
                <span className="text-[10px] font-bold text-ink">견적 합계</span>
                <span className="text-[12px] font-extrabold text-primary">2,500,000원</span>
              </div>
            </div>
            <div className="rounded-[8px] border-2 border-dashed border-line bg-white p-3 text-center shadow-sm">
              <p className="text-[11px] font-bold text-ink">故 김○○ 님 부고</p>
              <p className="mt-1 text-[9px] text-muted">서울추모의집 3빈소</p>
              <p className="text-[9px] text-muted">발인 08.18(화)</p>
              <button className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-[7px] bg-[#FEE500] py-2 text-[10px] font-bold text-[#3C1E1E]">
                <Share2 className="h-3.5 w-3.5" /> 카카오톡 공유
              </button>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1 text-[10px] text-muted">견적서를 바로 부고장에 첨부할 수 있습니다 <ChevronRight className="h-3 w-3" /></p>
        </div>
      </Win>
    </div>
  );
}
