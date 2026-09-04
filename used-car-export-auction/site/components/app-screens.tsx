import { Car, Search, ArrowRight } from "lucide-react";

const KPIS = [
  { k: "진행 중 경매", v: "24건" },
  { k: "오늘 입찰", v: "132건" },
  { k: "평균 낙찰가", v: "18,240,000원" },
  { k: "매입 확정", v: "8건" },
];

const ROWS = [
  { no: "12가 3456", model: "그랜저 IG 3.0", year: "2019", bid1: "21,500,000", insp: "-1,200,000", bid2: "20,300,000", offer: "19,850,000", status: "매입확정", tone: "accent" as const },
  { no: "34나 5678", model: "카니발 4세대", year: "2020", bid1: "26,800,000", insp: "-800,000", bid2: "26,000,000", offer: "25,400,000", status: "검수대기", tone: "muted" as const },
  { no: "56다 7890", model: "쏘렌토 MQ4", year: "2021", bid1: "31,200,000", insp: "-1,500,000", bid2: "29,700,000", offer: "29,100,000", status: "매입확정", tone: "accent" as const },
  { no: "78라 9012", model: "아반떼 CN7", year: "2022", bid1: "15,600,000", insp: "-600,000", bid2: "15,000,000", offer: "14,700,000", status: "입찰중", tone: "primary" as const },
];

const toneClass = {
  accent: "bg-accent/15 text-accent",
  primary: "bg-primary/15 text-primary",
  muted: "bg-soft text-muted",
};

export function AppScreens() {
  return (
    <div className="w-full space-y-8">
      {/* Desktop — 어드민 견적 자동화 */}
      <div>
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-accent">Desktop · 어드민 — 견적 자동화</p>
        <div className="overflow-hidden rounded-[8px] border border-line bg-surface shadow-[0_1rem_2rem_-1rem_black]">
          <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
            </span>
            <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">admin.export-auction.app/auctions</span>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {KPIS.map((k) => (
                <div key={k.k} className="rounded-[5px] border border-line p-3">
                  <p className="text-[10px] text-muted">{k.k}</p>
                  <p className="mt-1 text-base font-bold text-ink tabular-nums">{k.v}</p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid lg:grid-cols-[1fr_220px] gap-2.5 items-start">
              <div className="rounded-[5px] border border-line overflow-x-auto">
                <table className="w-full text-[11px] whitespace-nowrap">
                  <thead>
                    <tr className="bg-soft text-muted">
                      <th className="px-2.5 py-2 text-left font-semibold">차량번호</th>
                      <th className="px-2.5 py-2 text-left font-semibold">차종</th>
                      <th className="px-2.5 py-2 text-right font-semibold">연식</th>
                      <th className="px-2.5 py-2 text-right font-semibold">1차 최고가</th>
                      <th className="px-2.5 py-2 text-right font-semibold">검수 감가</th>
                      <th className="px-2.5 py-2 text-right font-semibold">최종 입찰가</th>
                      <th className="px-2.5 py-2 text-right font-semibold">소비자 제시가</th>
                      <th className="px-2.5 py-2 text-center font-semibold">상태</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r.no} className="border-t border-line">
                        <td className="px-2.5 py-2 text-ink font-medium">{r.no}</td>
                        <td className="px-2.5 py-2 text-muted">{r.model}</td>
                        <td className="px-2.5 py-2 text-right text-muted tabular-nums">{r.year}</td>
                        <td className="px-2.5 py-2 text-right text-ink tabular-nums">{r.bid1}</td>
                        <td className="px-2.5 py-2 text-right text-muted tabular-nums">{r.insp}</td>
                        <td className="px-2.5 py-2 text-right text-ink font-semibold tabular-nums">{r.bid2}</td>
                        <td className="px-2.5 py-2 text-right text-primary font-semibold tabular-nums">{r.offer}</td>
                        <td className="px-2.5 py-2 text-center">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneClass[r.tone]}`}>{r.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-[5px] border border-line bg-soft/60 p-3 space-y-3">
                <p className="text-[11px] font-bold text-ink">마진 설정</p>
                <div className="rounded-[5px] border border-line bg-white p-2.5">
                  <p className="text-[10px] text-muted">플랫폼 수익률</p>
                  <p className="mt-0.5 text-lg font-bold text-primary tabular-nums">3.5%</p>
                </div>
                <div className="rounded-[5px] border border-line bg-white p-2.5">
                  <p className="text-[10px] text-muted">수수료</p>
                  <p className="mt-0.5 text-lg font-bold text-primary tabular-nums">150,000원</p>
                </div>
                <div className="rounded-[5px] bg-white border border-line p-2.5 text-[10px] text-muted leading-relaxed">
                  최종 입찰가 − 플랫폼 수익 − 수수료<br />= <span className="text-ink font-semibold">소비자 최종 매입가</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile — 소비자 예상 수출가 조회 */}
      <div>
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-accent">Mobile · 소비자 — 예상 수출가 조회</p>
        <div className="w-[260px] overflow-hidden rounded-[24px] border-[6px] border-ink bg-surface shadow-[0_1rem_2rem_-1rem_black]">
          <div className="flex h-5 items-center justify-center bg-ink">
            <span className="h-1 w-10 rounded-full bg-white/40" />
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary/15 text-primary"><Car className="h-4 w-4" /></span>
              <div>
                <p className="text-[12px] font-bold text-ink leading-none">AI 자동 견적</p>
                <p className="mt-1 text-[10px] text-muted leading-none">차량번호로 예상 수출가 확인</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="rounded-[5px] border border-line px-2.5 py-2">
                <p className="text-[9px] text-muted">이름</p>
                <p className="text-[12px] font-medium text-ink">김도현</p>
              </div>
              <div className="rounded-[5px] border border-line px-2.5 py-2">
                <p className="text-[9px] text-muted">차량번호</p>
                <p className="text-[12px] font-medium text-ink">12가 3456</p>
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-[5px] bg-primary py-2 text-[12px] font-semibold text-white">
                <Search className="h-3.5 w-3.5" /> 조회하기
              </div>
            </div>

            <div className="rounded-[5px] border border-line bg-soft/60 p-3">
              <p className="text-[10px] text-muted">그랜저 IG 3.0 · 2019년식 · 84,000km</p>
              <p className="mt-2 text-[9px] text-muted">예상 수출가 범위</p>
              <p className="text-[15px] font-extrabold text-primary tabular-nums">19,500,000 ~ 22,000,000원</p>
            </div>

            <div className="flex items-center justify-center gap-1.5 rounded-[5px] bg-ink py-2.5 text-[12px] font-semibold text-white">
              사진 넣고 견적 신청하기 <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
