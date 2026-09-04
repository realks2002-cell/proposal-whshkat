"use client";

import { useState } from "react";
import {
  Home, BookOpen, Sparkles, User, Play, Flame, ChevronRight, Bell,
  Quote, Download, Share2, Check, Settings, CreditCard, Moon, LogOut, Search,
} from "lucide-react";
import { Phone, Pill, Btn, Card } from "@/components/demo-brand/ui";

type Tab = "home" | "today" | "library" | "my";

const TABS: { k: Tab; l: string; i: typeof Home }[] = [
  { k: "home", l: "홈", i: Home },
  { k: "today", l: "오늘", i: Sparkles },
  { k: "library", l: "서재", i: BookOpen },
  { k: "my", l: "마이", i: User },
];

const CONTINUE = [
  { t: "월든", a: "헨리 데이비드 소로", p: 62 },
  { t: "군주론", a: "마키아벨리", p: 100 },
  { t: "노인과 바다", a: "헤밍웨이", p: 100 },
];

const BOOKS = ["오만과 편견", "월든", "군주론", "노인과 바다", "이방인", "죄와 벌", "데미안", "변신", "1984"];

const SENTENCE = "우리가 틀린 건 그 사람이 아니라,\n그 사람을 바라보는 방식일지도 모른다.";

export default function Mobile() {
  const [tab, setTab] = useState<Tab>("home");
  const [saved, setSaved] = useState(false);

  return (
    <main className="bg-[var(--soft)] py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 text-center">
          <Pill tone="brand">Modern Light · 모바일</Pill>
          <h1 className="mt-3 text-[25px] font-extrabold tracking-[-.02em]">
            앱 화면 — <span className="gt">하단 탭으로 이동합니다</span>
          </h1>
          <p className="mt-1.5 text-[15px] text-[var(--muted)]">아래 폰 안에서 직접 눌러 보세요</p>
        </div>

        <Phone>
          <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto">

              {/* 홈 */}
              {tab === "home" && (
                <div className="fade p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[13px] text-[var(--muted)]">2026년 8월 29일 금요일</p>
                      <h2 className="mt-1 text-[22px] font-extrabold tracking-[-.02em]">
                        지현님,<br />오늘도 한 편 어떠세요?
                      </h2>
                    </div>
                    <button className="relative grid h-9 w-9 place-items-center rounded-full bg-[var(--soft)]">
                      <Bell className="h-4 w-4 text-[var(--ink-2)]" />
                      <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[var(--brand-2)]" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[var(--brand-soft)] px-4 py-3">
                    <Flame className="h-4 w-4 text-[var(--brand)]" />
                    <p className="flex-1 text-[13px] font-semibold text-[var(--brand)]">연속 12일째 이어가고 있어요</p>
                    <span className="text-[11px] font-bold text-[var(--brand)]">🔥</span>
                  </div>

                  <button onClick={() => setTab("today")} className="lift mt-5 block w-full text-left">
                    <div className="grad-bg relative aspect-[4/5] overflow-hidden rounded-2xl">
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="grid h-16 w-16 place-items-center rounded-full bg-white/25 backdrop-blur-sm">
                          <Play className="h-6 w-6 translate-x-[2px] fill-white text-white" />
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4">
                        <p className="text-[11px] font-semibold text-white/75">오늘의 고전 · 5분</p>
                        <p className="mt-0.5 text-[20px] font-extrabold text-white">오만과 편견</p>
                        <p className="mt-0.5 text-[12px] text-white/70">제인 오스틴</p>
                      </div>
                    </div>
                  </button>

                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-[15px] font-bold">이어서 보기</p>
                    <button onClick={() => setTab("library")} className="flex items-center text-[13px] text-[var(--muted)]">
                      전체 <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {CONTINUE.map((c) => (
                      <div key={c.t} className="flex items-center gap-3 rounded-xl border border-[var(--line)] p-2.5">
                        <div className="grad-bg h-14 w-11 shrink-0 rounded-lg" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-semibold">{c.t}</p>
                          <p className="truncate text-[12px] text-[var(--muted)]">{c.a}</p>
                          <div className="mt-1.5 h-[3px] rounded-full bg-[var(--line)]">
                            <div className="h-full rounded-full bg-[var(--brand)]" style={{ width: `${c.p}%` }} />
                          </div>
                        </div>
                        {c.p === 100
                          ? <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                          : <span className="shrink-0 text-[11px] font-bold text-[var(--brand)]">{c.p}%</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 오늘 */}
              {tab === "today" && (
                <div className="fade p-5">
                  <p className="text-[13px] font-semibold text-[var(--muted)]">오늘의 문장</p>
                  <div className="grad-bg mt-2.5 flex aspect-[9/14] items-center justify-center overflow-hidden rounded-2xl p-7">
                    <div className="text-center">
                      <Quote className="mx-auto h-6 w-6 text-white/60" />
                      <p className="mt-4 whitespace-pre-line text-[18px] font-extrabold leading-[1.6] tracking-[-.01em] text-white">{SENTENCE}</p>
                      <p className="mt-5 text-[11px] font-semibold text-white/70">『오만과 편견』</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Btn size="sm" variant="out" className="flex-1" onClick={() => setSaved(true)}>
                      {saved ? <><Check className="h-3.5 w-3.5" /> 저장됨</> : <><Download className="h-3.5 w-3.5" /> 저장</>}
                    </Btn>
                    <Btn size="sm" variant="out" className="flex-1"><Share2 className="h-3.5 w-3.5" /> 공유</Btn>
                  </div>
                  <div className="mt-5 rounded-2xl bg-[var(--soft)] p-4">
                    <p className="text-[13px] font-bold">이번 주 위클리 띵크가 도착했어요</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">4개 질문에 답하면 AI가 이번 주를 정리해 드립니다.</p>
                    <Btn size="sm" className="mt-3 w-full">시작하기</Btn>
                  </div>
                </div>
              )}

              {/* 서재 */}
              {tab === "library" && (
                <div className="fade p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[20px] font-extrabold tracking-[-.02em]">나의 서재</h2>
                    <button className="grid h-9 w-9 place-items-center rounded-full bg-[var(--soft)]">
                      <Search className="h-4 w-4 text-[var(--ink-2)]" />
                    </button>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {[
                      { l: "총 읽음", v: "16" },
                      { l: "연속", v: "12일" },
                      { l: "문장", v: "27" },
                    ].map((s) => (
                      <div key={s.l} className="rounded-xl bg-[var(--soft)] px-3 py-2.5 text-center">
                        <p className="text-[11px] text-[var(--muted)]">{s.l}</p>
                        <p className="mt-0.5 text-[18px] font-extrabold tracking-[-.02em]">{s.v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
                    {["2026.08", "2026.07", "2026.06"].map((m, i) => (
                      <span key={m} className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold ${
                        i === 0 ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]" : "border-[var(--line)] text-[var(--muted)]"}`}>{m}</span>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {BOOKS.map((b, i) => (
                      <div key={b}>
                        <div className="grad-bg flex aspect-[3/4] items-end rounded-lg p-2" style={{ opacity: 0.5 + (i % 5) * 0.1 }}>
                          <p className="text-[10px] font-bold leading-tight text-white">{b}</p>
                        </div>
                        <p className="mt-1.5 truncate text-[11px] font-semibold">{b}</p>
                      </div>
                    ))}
                    {[0, 1, 2].map((i) => (
                      <div key={`e${i}`} className="aspect-[3/4] rounded-lg border-2 border-dashed border-[var(--line)]" />
                    ))}
                  </div>
                  <div className="mt-5 h-[5px] rounded-full bg-[var(--line)]" />
                  <p className="mt-2.5 text-center text-[12px] text-[var(--muted)]">점선 칸은 아직 채우지 않은 자리입니다</p>
                </div>
              )}

              {/* 마이 */}
              {tab === "my" && (
                <div className="fade p-5">
                  <div className="flex items-center gap-3.5">
                    <span className="grad-btn grid h-14 w-14 place-items-center rounded-full text-[18px] font-black text-white">지현</span>
                    <div>
                      <p className="text-[18px] font-extrabold tracking-[-.02em]">김지현</p>
                      <p className="text-[13px] text-[var(--muted)]">jihyun@example.com</p>
                    </div>
                  </div>

                  <Card className="mt-5 overflow-hidden p-0">
                    <div className="grad-bg p-5">
                      <p className="text-[12px] font-semibold text-white/75">현재 이용 중</p>
                      <p className="mt-1 text-[20px] font-extrabold text-white">연간 구독</p>
                      <p className="mt-0.5 text-[12px] text-white/75">2027년 8월 28일까지</p>
                    </div>
                    <div className="flex items-center justify-between px-5 py-3.5">
                      <span className="text-[13px] text-[var(--muted)]">다음 결제</span>
                      <span className="text-[14px] font-bold tabular-nums">79,000원</span>
                    </div>
                  </Card>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--line)]">
                    {[
                      { i: Bell, l: "알림 설정", r: "매일 07:00" },
                      { i: CreditCard, l: "결제 수단", r: "신한 ****4821" },
                      { i: Moon, l: "다크 모드", r: "시스템" },
                      { i: Settings, l: "환경설정", r: "" },
                      { i: LogOut, l: "로그아웃", r: "" },
                    ].map((m, i, arr) => (
                      <button key={m.l} className={`flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-[var(--soft)] ${i < arr.length - 1 ? "border-b border-[var(--line)]" : ""}`}>
                        <m.i className="h-4 w-4 text-[var(--muted)]" />
                        <span className="flex-1 text-[14px] font-medium">{m.l}</span>
                        {m.r && <span className="text-[12px] text-[var(--muted)]">{m.r}</span>}
                        <ChevronRight className="h-4 w-4 text-[var(--faint)]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 하단 탭바 */}
            <nav className="sticky bottom-0 flex border-t border-[var(--line)] bg-white/95 backdrop-blur-md">
              {TABS.map((t) => {
                const on = tab === t.k;
                return (
                  <button key={t.k} onClick={() => setTab(t.k)}
                    className="flex flex-1 flex-col items-center gap-1 py-2.5 transition-colors">
                    <t.i className={`h-[19px] w-[19px] ${on ? "text-[var(--brand)]" : "text-[var(--faint)]"}`}
                      strokeWidth={on ? 2.4 : 1.9} />
                    <span className={`text-[10px] ${on ? "font-bold text-[var(--brand)]" : "text-[var(--faint)]"}`}>{t.l}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </Phone>
      </div>
    </main>
  );
}
