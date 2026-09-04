import { Calendar, Star, Wallet, ArrowRight, FileText } from "lucide-react";

const TEACHERS = [
  {
    name: "김서연 물리치료사",
    spec: "도수치료 · 재활필라테스",
    price: "55,000원",
    rating: "4.9",
    reviews: "리뷰 132",
    slots: [
      { t: "10:00", active: false },
      { t: "14:00", active: true },
      { t: "16:30", active: false },
    ],
  },
  {
    name: "박준혁 운동처방사",
    spec: "재활PT · 기능성운동",
    price: "60,000원",
    rating: "4.8",
    reviews: "리뷰 87",
    slots: [
      { t: "09:30", active: false },
      { t: "13:00", active: false },
    ],
  },
];

const SETTLEMENT_ROWS = [
  { date: "07/18", client: "이수민", amount: "55,000", status: "정산완료" as const },
  { date: "07/16", client: "정하늘", amount: "55,000", status: "정산완료" as const },
  { date: "07/14", client: "김도윤", amount: "55,000", status: "정산예정" as const },
  { date: "07/11", client: "박서준", amount: "55,000", status: "정산완료" as const },
];

const KPIS = [
  { k: "이번 달 예약", v: "128건" },
  { k: "정산 대상 선생님", v: "14명" },
  { k: "정산 합계", v: "7,150,000원" },
  { k: "입금 확인 대기", v: "6건" },
];

const ADMIN_ROWS = [
  { name: "김서연", role: "물리치료사", cnt: "18건", price: "55,000", total: "990,000", pay: "확인완료", status: "정산완료", tone: "accent" as const },
  { name: "박준혁", role: "운동처방사", cnt: "22건", price: "60,000", total: "1,320,000", pay: "확인완료", status: "정산완료", tone: "accent" as const },
  { name: "이하은", role: "필라테스강사", cnt: "15건", price: "50,000", total: "750,000", pay: "대기", status: "승인대기", tone: "primary" as const },
  { name: "최민재", role: "스포츠트레이너", cnt: "20건", price: "58,000", total: "1,160,000", pay: "확인완료", status: "정산완료", tone: "accent" as const },
];

const toneClass = {
  accent: "bg-accent/15 text-accent",
  primary: "bg-primary/15 text-primary",
};

const statusToneClass = {
  정산완료: "bg-accent/15 text-accent",
  정산예정: "bg-soft text-muted",
};

export function AppScreens() {
  return (
    <div className="w-full space-y-8">
      {/* Mobile — 고객: 선생님 검색 · 예약 */}
      <div className="flex flex-wrap gap-8">
        <div>
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-accent">Mobile · 고객 — 선생님 검색 · 예약</p>
          <div className="w-[260px] overflow-hidden rounded-[24px] border-[6px] border-ink bg-surface shadow-[0_1rem_2rem_-1rem_black]">
            <div className="flex h-5 items-center justify-center bg-ink">
              <span className="h-1 w-10 rounded-full bg-white/40" />
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary/15 text-primary"><Calendar className="h-4 w-4" /></span>
                <div>
                  <p className="text-[12px] font-bold text-ink leading-none">선생님 예약하기</p>
                  <p className="mt-1 text-[10px] text-muted leading-none">종목 · 시간대로 검색</p>
                </div>
              </div>

              {TEACHERS.map((t) => (
                <div key={t.name} className="rounded-[5px] border border-line p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-soft text-[10px] font-bold text-muted">
                      {t.name.slice(0, 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold text-ink">{t.name}</p>
                      <p className="truncate text-[9px] text-muted">{t.spec}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-ink">
                      <Star className="h-3 w-3 fill-primary text-primary" /> {t.rating}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-primary tabular-nums">{t.price}</span>
                    <span className="text-[9px] text-muted">{t.reviews}</span>
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    {t.slots.map((s) => (
                      <span
                        key={s.t}
                        className={`rounded-[5px] px-2 py-1 text-[9px] font-semibold tabular-nums ${
                          s.active ? "bg-primary text-white" : "border border-line text-muted"
                        }`}
                      >
                        {s.t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-center gap-1.5 rounded-[5px] bg-ink py-2.5 text-[12px] font-semibold text-white">
                예약 신청하기 <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile — 선생님: 정산 내역 */}
        <div>
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-accent">Mobile · 선생님 — 정산 내역</p>
          <div className="w-[260px] overflow-hidden rounded-[24px] border-[6px] border-ink bg-surface shadow-[0_1rem_2rem_-1rem_black]">
            <div className="flex h-5 items-center justify-center bg-ink">
              <span className="h-1 w-10 rounded-full bg-white/40" />
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary/15 text-primary"><Wallet className="h-4 w-4" /></span>
                <div>
                  <p className="text-[12px] font-bold text-ink leading-none">이번 달 정산</p>
                  <p className="mt-1 text-[10px] text-muted leading-none">2026년 7월</p>
                </div>
              </div>

              <div className="rounded-[5px] border border-line bg-soft/60 p-3">
                <div className="flex items-center justify-between text-[10px] text-muted">
                  <span>예약 건수</span><span className="text-ink font-semibold tabular-nums">18건</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted">
                  <span>건당 단가</span><span className="text-ink font-semibold tabular-nums">55,000원</span>
                </div>
                <div className="mt-2 border-t border-line pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-muted">정산 합계</span>
                  <span className="text-[16px] font-extrabold text-primary tabular-nums">990,000원</span>
                </div>
              </div>

              <div className="space-y-1.5">
                {SETTLEMENT_ROWS.map((r) => (
                  <div key={r.date + r.client} className="flex items-center justify-between rounded-[5px] border border-line px-2.5 py-1.5">
                    <div>
                      <p className="text-[10px] font-medium text-ink">{r.client}</p>
                      <p className="text-[9px] text-muted tabular-nums">{r.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-semibold text-ink tabular-nums">{r.amount}원</p>
                      <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${statusToneClass[r.status]}`}>{r.status}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-1.5 rounded-[5px] border border-line py-2 text-[11px] font-semibold text-ink">
                <FileText className="h-3.5 w-3.5 text-accent" /> 정산 내역 엑셀 다운로드
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop — 관리자: 정산 승인 */}
      <div>
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-accent">Desktop · 관리자 — 정산 승인</p>
        <div className="overflow-hidden rounded-[8px] border border-line bg-surface shadow-[0_1rem_2rem_-1rem_black]">
          <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
            </span>
            <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">admin.rehab-booking.app/settlements</span>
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
                      <th className="px-2.5 py-2 text-left font-semibold">선생님</th>
                      <th className="px-2.5 py-2 text-left font-semibold">종목</th>
                      <th className="px-2.5 py-2 text-right font-semibold">예약건수</th>
                      <th className="px-2.5 py-2 text-right font-semibold">단가</th>
                      <th className="px-2.5 py-2 text-right font-semibold">정산액</th>
                      <th className="px-2.5 py-2 text-center font-semibold">무통장입금</th>
                      <th className="px-2.5 py-2 text-center font-semibold">상태</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ADMIN_ROWS.map((r) => (
                      <tr key={r.name} className="border-t border-line">
                        <td className="px-2.5 py-2 text-ink font-medium">{r.name}</td>
                        <td className="px-2.5 py-2 text-muted">{r.role}</td>
                        <td className="px-2.5 py-2 text-right text-muted tabular-nums">{r.cnt}</td>
                        <td className="px-2.5 py-2 text-right text-muted tabular-nums">{r.price}</td>
                        <td className="px-2.5 py-2 text-right text-ink font-semibold tabular-nums">{r.total}</td>
                        <td className="px-2.5 py-2 text-center text-muted">{r.pay}</td>
                        <td className="px-2.5 py-2 text-center">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneClass[r.tone]}`}>{r.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-[5px] border border-line bg-soft/60 p-3 space-y-3">
                <p className="text-[11px] font-bold text-ink">구글 스프레드시트 전송</p>
                <div className="rounded-[5px] border border-line bg-white p-2.5 text-[10px] text-muted leading-relaxed">
                  선생님별 예약 건수 × 단가 정산 데이터를<br />월/주 단위로 자동 전송합니다.
                </div>
                <div className="flex items-center justify-center gap-1.5 rounded-[5px] bg-primary py-2 text-[11px] font-semibold text-white">
                  <FileText className="h-3.5 w-3.5" /> 구글시트로 전송
                </div>
                <p className="text-[9px] text-muted">최근 전송 2026.07.20 09:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
