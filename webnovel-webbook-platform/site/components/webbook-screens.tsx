import {
  Music2, Play, Image as ImageIcon, Lock, Bookmark, ChevronRight,
  Wallet, Receipt, Quote,
} from "lucide-react";

function Phone({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[236px]">
      <div className="rounded-[34px] border-[6px] border-ink bg-ink p-1.5 shadow-xl">
        <div className="relative overflow-hidden rounded-[27px] bg-bg">
          <div className="absolute left-1/2 top-0 z-10 h-4 w-20 -translate-x-1/2 rounded-b-[10px] bg-ink" />
          {children}
        </div>
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

export function WebbookScreens() {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 items-start">

      {/* 1. 인터랙티브 웹북 뷰어 (차별화) */}
      <Phone label="인터랙티브 웹북 뷰어 — 삽화·BGM·포인트컬러 동기화">
        <div className="flex flex-col bg-bg">
          {/* 헤더 */}
          <div className="flex items-center justify-between px-4 pt-6 pb-2.5">
            <div>
              <p className="text-[8px] text-muted">달빛 아래, 세 번째 밤</p>
              <p className="text-[11px] font-bold text-ink">제 12화 · 재회</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[8px] font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> 포인트컬러
            </span>
          </div>

          {/* 삽화 */}
          <div className="mx-4 flex h-24 items-center justify-center rounded-[8px]" style={{ background: "linear-gradient(140deg,#1D4ED8,#0F766E)" }}>
            <ImageIcon className="h-6 w-6 text-white/80" />
          </div>
          <p className="px-4 pt-1.5 text-[7px] text-muted">스크롤 위치 · 삽화 #3 노출 중</p>

          {/* 본문 */}
          <div className="px-4 py-2.5 space-y-1.5">
            <p className="text-[9px] leading-[1.7] text-ink">
              문이 열리자 익숙한 향이 번졌다. 오래 참아온 말들이 목 끝에서 흩어졌고,
            </p>
            <p className="rounded-[4px] bg-primary/10 px-1.5 py-1 text-[9px] leading-[1.7] text-ink underline decoration-primary/60 decoration-2 underline-offset-2">
              나는 그 밤을 오래도록 잊지 못할 것 같았다.
            </p>
            <p className="text-[9px] leading-[1.7] text-muted">
              창밖으로 옅은 달빛이 스몄다. 우리는 아무 말 없이 서로를 바라보았다.
            </p>
          </div>

          {/* BGM 바 */}
          <div className="mt-auto flex items-center gap-2 border-t border-line bg-surface px-3 py-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-white"><Play className="h-3 w-3" /></span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-[8px] font-semibold text-ink"><Music2 className="h-2.5 w-2.5 text-accent" /> 재회의 테마</p>
              <div className="mt-1 flex items-end gap-[2px] h-3">
                {[40, 70, 55, 90, 60, 80, 45, 72, 50, 85, 62].map((h, i) => (
                  <span key={i} className="w-[2px] rounded-full bg-accent/70" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Phone>

      {/* 2. 작품 · 회차 (무료/유료 분리) */}
      <Phone label="작품 소개 · 회차 목록 — 무료/유료·이어보기">
        <div className="flex flex-col bg-bg">
          <div className="px-4 pt-6 pb-3">
            <div className="flex gap-2.5">
              <div className="h-16 w-12 shrink-0 rounded-[6px]" style={{ background: "linear-gradient(150deg,#0F766E,#1D4ED8)" }} />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-ink leading-tight">달빛 아래, 세 번째 밤</p>
                <p className="mt-0.5 text-[8px] text-muted">한여울 · 로맨스 · 전 24화</p>
                <span className="mt-1.5 inline-block rounded-full bg-accent/12 px-2 py-0.5 text-[8px] font-semibold text-accent">완결</span>
              </div>
            </div>
          </div>

          <div className="border-t border-line">
            {[
              { n: "11화 · 엇갈린 우산", tag: "이어보기", free: true },
              { n: "12화 · 재회", tag: "무료", free: true },
              { n: "13화 · 두 사람의 거리", tag: "100원", free: false },
              { n: "14화 · 남겨진 편지", tag: "100원", free: false },
              { n: "15화 · 마지막 밤", tag: "100원", free: false },
            ].map((c, i) => (
              <div key={c.n} className={`flex items-center justify-between px-4 py-2.5 ${i > 0 ? "border-t border-line" : ""}`}>
                <div className="flex items-center gap-2 min-w-0">
                  {!c.free && <Lock className="h-3 w-3 shrink-0 text-muted" />}
                  <p className="truncate text-[9px] text-ink">{c.n}</p>
                </div>
                <span className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-[8px] font-semibold ${
                  c.tag === "이어보기" ? "bg-primary/12 text-primary"
                  : c.free ? "bg-accent/12 text-accent"
                  : "bg-soft text-muted"}`}>{c.tag}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-line px-4 py-2.5">
            <span className="flex items-center justify-center gap-1 rounded-[5px] bg-primary py-2 text-[9px] font-semibold text-white">
              12화부터 이어보기 <ChevronRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </Phone>

      {/* 3. 마이페이지 */}
      <Phone label="마이페이지 — 이용권·결제내역·저장한 문장">
        <div className="flex flex-col bg-bg">
          <div className="flex items-center gap-2.5 px-4 pt-6 pb-3">
            <span className="grid h-9 w-9 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: "#FEE500", color: "#3A2929" }}>K</span>
            <div>
              <p className="text-[10px] font-bold text-ink">독자님 (카카오 연동)</p>
              <p className="text-[8px] text-muted">reader****@kakao</p>
            </div>
          </div>

          <div className="mx-4 flex items-center justify-between rounded-[6px] border border-line bg-surface px-3 py-2">
            <span className="flex items-center gap-1.5 text-[9px] font-medium text-ink"><Wallet className="h-3 w-3 text-accent" /> 보유 이용권</span>
            <span className="text-[11px] font-extrabold text-primary tabular-nums">1,200원</span>
          </div>

          <div className="px-4 pt-3">
            <p className="flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wider text-muted"><Receipt className="h-2.5 w-2.5" /> 결제 내역</p>
            <div className="mt-1.5 space-y-1">
              {[
                { d: "13화 · 두 사람의 거리", p: "100원" },
                { d: "이용권 충전", p: "1,000원" },
                { d: "14화 · 남겨진 편지", p: "100원" },
              ].map((r) => (
                <div key={r.d} className="flex items-center justify-between text-[8.5px]">
                  <span className="truncate text-ink">{r.d}</span>
                  <span className="ml-2 shrink-0 tabular-nums text-muted">{r.p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="px-4 pt-3 pb-4">
            <p className="flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wider text-muted"><Bookmark className="h-2.5 w-2.5" /> 저장한 문장</p>
            <div className="mt-1.5 rounded-[6px] border border-line bg-surface px-2.5 py-2">
              <p className="flex gap-1 text-[8.5px] leading-[1.6] text-ink">
                <Quote className="h-2.5 w-2.5 shrink-0 text-accent" />
                나는 그 밤을 오래도록 잊지 못할 것 같았다.
              </p>
              <p className="mt-1 text-[7px] text-muted">12화 · 재회 · 밑줄 저장</p>
            </div>
          </div>
        </div>
      </Phone>
    </div>
  );
}
