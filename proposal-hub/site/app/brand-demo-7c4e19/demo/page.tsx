"use client";

import Link from "next/link";
import { Play, Bookmark, Share2, Check, Sparkles, ArrowRight, Quote } from "lucide-react";
import { Btn, Card, Pill, BASE } from "@/components/demo-brand/ui";

const FEATURES = [
  { n: "01", t: "하루 5분", d: "출근길 한 편이면 충분합니다. 길지 않게, 대신 매일.", icon: Play },
  { n: "02", t: "문장으로 남기기", d: "마음에 닿은 문장을 카드로 저장하고 공유합니다.", icon: Quote },
  { n: "03", t: "나의 서재", d: "읽은 만큼 책장이 채워집니다. 기록이 곧 동기가 됩니다.", icon: Bookmark },
];

const PLANS = [
  { n: "월간", p: "9,900", u: "원 / 월", d: ["매일 한 편", "문장 카드 무제한", "나의 서재"], hot: false },
  { n: "연간", p: "79,000", u: "원 / 년", d: ["매일 한 편", "문장 카드 무제한", "나의 서재", "위클리 리포트", "2개월 무료"], hot: true },
];

const CLASSICS = ["오만과 편견", "군주론", "월든", "노인과 바다", "죄와 벌", "이방인"];

export default function Landing() {
  return (
    <main>
      {/* 히어로 */}
      <section className="relative overflow-hidden">
        <span className="pointer-events-none absolute -right-24 -top-36 h-[380px] w-[380px] rounded-full opacity-25 blur-[72px]" style={{ background: "var(--brand)" }} />
        <span className="pointer-events-none absolute -bottom-40 -left-20 h-[320px] w-[320px] rounded-full opacity-25 blur-[72px]" style={{ background: "var(--brand-2)" }} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="rise"><Pill tone="brand"><Sparkles className="h-3.5 w-3.5" /> 매일 아침 7시 발송</Pill></div>
            <h1 className="rise mt-5 text-[39px] font-extrabold leading-[1.18] tracking-[-.03em]" style={{ animationDelay: "80ms" }}>
              매일 하나씩,<br /><span className="gt">깊어지는 시간</span>
            </h1>
            <p className="rise mt-5 max-w-[430px] text-[18px] text-[var(--muted)]" style={{ animationDelay: "160ms" }}>
              고전 인문학 5분 영상을 매일 한 편씩. 짧은 서사로 시작해 오늘의 문장으로 남습니다.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
              <Link href={`${BASE}/today`}><Btn>7일 무료로 시작 <ArrowRight className="h-4 w-4" /></Btn></Link>
              <Link href={`${BASE}/library`}><Btn variant="out">어떤 내용인가요</Btn></Link>
            </div>
            <p className="rise mt-5 text-[14px] text-[var(--faint)]" style={{ animationDelay: "320ms" }}>
              언제든 해지 가능 · 카드 등록 없이 체험
            </p>
          </div>

          <div className="rise" style={{ animationDelay: "200ms" }}>
            <div className="grad-bg relative aspect-[4/5] overflow-hidden rounded-2xl">
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Play className="h-7 w-7 translate-x-[2px] fill-white text-white" />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-6">
                <p className="text-[13px] font-semibold text-white/75">오늘의 고전 · 08.29</p>
                <p className="mt-1 text-[22px] font-extrabold text-white">오만과 편견</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 */}
      <section className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-[31px] font-bold tracking-[-.02em]">읽는 게 아니라, <span className="gt">쌓는 것</span></h2>
          <p className="mt-3 text-[16px] text-[var(--muted)]">부담 없이 시작해서 습관이 되도록 설계했습니다.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.n} className="lift rounded-2xl border border-[var(--line)] p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[18px] font-bold">{f.t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 라이브러리 */}
      <section className="border-t border-[var(--line)] bg-[var(--soft)]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-[25px] font-bold tracking-[-.02em]">1,000편의 고전이 준비되어 있습니다</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CLASSICS.map((c, i) => (
              <div key={c} className="lift overflow-hidden rounded-xl bg-white">
                <div className="grad-bg aspect-[3/4]" style={{ opacity: 0.55 + i * 0.07 }} />
                <p className="px-3 py-2.5 text-[13px] font-semibold">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 요금제 */}
      <section className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-[31px] font-bold tracking-[-.02em]">요금제</h2>
          <p className="mt-3 text-[16px] text-[var(--muted)]">7일 체험 후 결제됩니다. 체험 중 해지하면 요금이 청구되지 않습니다.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:max-w-3xl">
            {PLANS.map((p) => (
              <Card key={p.n} className={p.hot ? "relative border-2 border-[var(--brand)] p-7" : "p-7"}>
                {p.hot && <span className="grad-bg absolute -top-3 left-7 rounded-full px-3 py-1 text-[12px] font-bold text-white">가장 많이 선택</span>}
                <p className="text-[15px] font-semibold text-[var(--muted)]">{p.n}</p>
                <p className="mt-2 text-[39px] font-extrabold leading-none tracking-[-.03em]">
                  {p.p}<span className="ml-1 text-[15px] font-semibold text-[var(--muted)]">{p.u}</span>
                </p>
                <ul className="mt-6 space-y-2.5">
                  {p.d.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-[15px] text-[var(--ink-2)]">
                      <Check className="h-4 w-4 text-[var(--brand)]" /> {d}
                    </li>
                  ))}
                </ul>
                <Link href={`${BASE}/today`} className="mt-7 block">
                  <Btn variant={p.hot ? "grad" : "out"} className="w-full">시작하기</Btn>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-[var(--line)]">
        <span className="pointer-events-none absolute -right-20 -top-28 h-[300px] w-[300px] rounded-full opacity-20 blur-[72px]" style={{ background: "var(--brand-2)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="text-[31px] font-extrabold tracking-[-.03em]">오늘 한 편, <span className="gt">지금 시작해 보세요</span></h2>
          <p className="mx-auto mt-4 max-w-md text-[16px] text-[var(--muted)]">5분이면 됩니다. 내일도 같은 시간에 알려드릴게요.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href={`${BASE}/today`}><Btn>오늘의 고전 보기 <ArrowRight className="h-4 w-4" /></Btn></Link>
            <Btn variant="out"><Share2 className="h-4 w-4" /> 친구에게 추천</Btn>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-8 text-[14px] text-[var(--muted)] sm:flex-row">
          <p>오늘의 고전 · 브랜드 디자인 시스템(Modern Light) 데모</p>
          <p>실제 서비스가 아닌 디자인 샘플입니다.</p>
        </div>
      </footer>
    </main>
  );
}
