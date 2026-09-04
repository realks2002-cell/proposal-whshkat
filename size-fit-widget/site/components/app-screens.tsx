import { Ruler, ChevronDown, Shirt, Link2, Plus, Check } from "lucide-react";

// 사이즈·핏 추천 위젯 화면 예시 — 폰 프레임 목업 3종 (상품페이지 임베드 위젯 · 추천 결과 · 내 옷장)
// 디자인 토큰만 사용(border-line·bg-soft·text-muted 등). 실제 화면은 제공된 19화면 목업·공통 CSS에 맞춰 구현.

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

export function AppScreens() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      {/* 1. 상품 페이지에 붙은 임베드 위젯 */}
      <PhoneFrame label="① 상품페이지 임베드 위젯">
        <div className="flex items-center gap-1.5 border-b border-line bg-soft px-3 pt-6 pb-2">
          <span className="rounded-[4px] border border-line bg-white px-2 py-0.5 text-[9px] text-muted">shop.example.com</span>
        </div>
        <div className="p-3">
          <div className="aspect-[4/3] w-full rounded-[8px] bg-gradient-to-br from-primary/25 to-accent/20 grid place-items-center">
            <Shirt className="h-10 w-10 text-primary/60" />
          </div>
          <p className="mt-2 text-[13px] font-bold text-ink">오버핏 코튼 셔츠</p>
          <p className="text-[11px] text-muted">₩ 39,000</p>
          {/* 격리형 위젯 (펼침) */}
          <div className="mt-3 rounded-[8px] border-2 border-primary/40 bg-bg p-2.5">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-primary text-white"><Ruler className="h-3.5 w-3.5" /></span>
              <span className="text-[11px] font-bold text-ink">내 사이즈 확인</span>
              <ChevronDown className="ml-auto h-3.5 w-3.5 text-muted" />
            </div>
            <button className="mt-2 w-full rounded-[6px] bg-primary py-2 text-[11px] font-bold text-white">
              핏 추천 받기
            </button>
            <p className="mt-1.5 text-center text-[9px] text-muted">script 한 줄로 삽입된 격리형 위젯</p>
          </div>
        </div>
      </PhoneFrame>

      {/* 2. 사이즈 추천 결과 (핏 점수) */}
      <PhoneFrame label="② 사이즈 추천 결과 · 핏 점수">
        <div className="flex items-center gap-2 border-b border-line bg-soft px-4 pt-6 pb-3">
          <Ruler className="h-4 w-4 text-primary" />
          <span className="text-base font-bold text-ink">추천 결과</span>
        </div>
        <div className="p-3">
          <div className="rounded-[8px] border-2 border-primary/40 bg-soft p-3 text-center">
            <p className="text-[11px] font-semibold text-muted">추천 사이즈</p>
            <p className="text-3xl font-extrabold text-primary leading-tight">M</p>
            <div className="mx-auto mt-2 h-2 w-full max-w-[150px] rounded-full bg-line/70 overflow-hidden">
              <div className="h-full w-[86%] rounded-full bg-accent" />
            </div>
            <p className="mt-1 text-[11px] font-bold text-ink">핏 점수 86 / 100</p>
          </div>
          <div className="mt-3 space-y-1.5">
            {[
              { k: "어깨", v: "딱 맞음" },
              { k: "가슴", v: "약간 여유" },
              { k: "총장", v: "딱 맞음" },
            ].map((r) => (
              <div key={r.k} className="flex items-center gap-2 rounded-[6px] border border-line bg-bg px-2.5 py-1.5">
                <span className="text-[11px] font-bold text-ink">{r.k}</span>
                <span className="ml-auto text-[11px] text-muted">{r.v}</span>
                <Check className="h-3.5 w-3.5 text-accent" />
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-[9px] text-muted">데이터사전 + 계산식 기반 룰 핏스코어</p>
        </div>
      </PhoneFrame>

      {/* 3. 내 옷장 · 옷 추가 */}
      <PhoneFrame label="③ 내 옷장 · 옷 추가(URL/수동)">
        <div className="flex items-center gap-2 border-b border-line bg-soft px-4 pt-6 pb-3">
          <Shirt className="h-4 w-4 text-primary" />
          <span className="text-base font-bold text-ink">내 옷장</span>
        </div>
        <div className="space-y-2.5 p-3">
          {[
            { t: "네이비 슬랙스", s: "사이즈 30 · 핏 좋음" },
            { t: "화이트 티셔츠", s: "사이즈 L · 약간 큼" },
          ].map((c) => (
            <div key={c.t} className="flex items-center gap-2.5 rounded-[8px] border-2 border-line bg-bg p-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[5px] bg-gradient-to-br from-primary/25 to-accent/20">
                <Shirt className="h-4 w-4 text-primary/70" />
              </span>
              <div>
                <p className="text-[12px] font-bold text-ink">{c.t}</p>
                <p className="text-[10px] text-muted">{c.s}</p>
              </div>
            </div>
          ))}
          <div className="rounded-[8px] border-2 border-dashed border-line bg-soft/60 p-2.5">
            <div className="flex items-center gap-2 rounded-[6px] border border-line bg-white px-2.5 py-1.5">
              <Link2 className="h-3.5 w-3.5 text-accent" />
              <span className="text-[10px] text-muted">상품 URL 붙여넣기…</span>
            </div>
            <button className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-[6px] bg-primary py-2 text-[11px] font-bold text-white">
              <Plus className="h-3.5 w-3.5" /> 옷장에 추가
            </button>
            <p className="mt-1.5 text-center text-[9px] text-muted">URL · 수동 · 상세 입력 3방식</p>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
