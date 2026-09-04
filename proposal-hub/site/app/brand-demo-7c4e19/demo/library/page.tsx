"use client";

import { useState } from "react";
import { Share2, Download, Flame, BookOpen } from "lucide-react";
import { Btn, Card, Pill } from "@/components/demo-brand/ui";

const MONTHS = ["2026.08", "2026.07", "2026.06"];
const BOOKS: Record<string, { t: string; a: string; d: string }[]> = {
  "2026.08": [
    { t: "오만과 편견", a: "제인 오스틴", d: "08.29" },
    { t: "월든", a: "헨리 데이비드 소로", d: "08.28" },
    { t: "군주론", a: "마키아벨리", d: "08.27" },
    { t: "노인과 바다", a: "헤밍웨이", d: "08.26" },
    { t: "이방인", a: "알베르 카뮈", d: "08.25" },
    { t: "죄와 벌", a: "도스토옙스키", d: "08.24" },
    { t: "위대한 개츠비", a: "피츠제럴드", d: "08.23" },
    { t: "데미안", a: "헤르만 헤세", d: "08.22" },
  ],
  "2026.07": [
    { t: "변신", a: "카프카", d: "07.31" },
    { t: "동물농장", a: "조지 오웰", d: "07.30" },
    { t: "인간실격", a: "다자이 오사무", d: "07.29" },
    { t: "파우스트", a: "괴테", d: "07.28" },
    { t: "안나 카레니나", a: "톨스토이", d: "07.27" },
  ],
  "2026.06": [
    { t: "햄릿", a: "셰익스피어", d: "06.30" },
    { t: "그리스인 조르바", a: "카잔차키스", d: "06.29" },
    { t: "1984", a: "조지 오웰", d: "06.28" },
  ],
};

export default function Library() {
  const [m, setM] = useState(MONTHS[0]);
  const list = BOOKS[m];
  const total = Object.values(BOOKS).flat().length;

  return (
    <main className="bg-white py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Pill tone="brand"><BookOpen className="h-3.5 w-3.5" /> 나의 서재</Pill>
            <h1 className="mt-3 text-[31px] font-extrabold tracking-[-.03em]">
              지금까지 <span className="gt">{total}편</span>을 읽었습니다
            </h1>
            <p className="mt-2 text-[16px] text-[var(--muted)]">읽은 만큼 책장이 채워집니다.</p>
          </div>
          <div className="flex gap-2">
            <Btn size="sm" variant="out"><Download className="h-3.5 w-3.5" /> 이미지로 저장</Btn>
            <Btn size="sm"><Share2 className="h-3.5 w-3.5" /> 공유</Btn>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { l: "연속 기록", v: "12일", i: Flame },
            { l: "이번 달", v: `${BOOKS["2026.08"].length}편`, i: BookOpen },
            { l: "저장한 문장", v: "27개", i: Share2 },
          ].map((s) => (
            <Card key={s.l} className="flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                <s.i className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[14px] text-[var(--muted)]">{s.l}</p>
                <p className="text-[25px] font-extrabold leading-tight tracking-[-.02em]">{s.v}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex gap-2">
          {MONTHS.map((x) => (
            <button key={x} onClick={() => setM(x)}
              className={`rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors ${
                m === x ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]" : "border-[var(--line)] text-[var(--muted)] hover:bg-[var(--soft)]"
              }`}>{x}</button>
          ))}
        </div>

        {/* 책장 */}
        <div className="mt-6 rounded-2xl bg-[var(--soft)] p-6 sm:p-8">
          <div key={m} className="fade grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {list.map((b, i) => (
              <div key={b.t} className="lift">
                <div className="grad-bg relative flex aspect-[3/4] items-end overflow-hidden rounded-lg p-2.5"
                  style={{ opacity: 0.5 + (i % 6) * 0.09 }}>
                  <p className="text-[11px] font-bold leading-tight text-white">{b.t}</p>
                </div>
                <p className="mt-2 truncate text-[13px] font-semibold">{b.t}</p>
                <p className="truncate text-[12px] text-[var(--muted)]">{b.a} · {b.d}</p>
              </div>
            ))}
            {Array.from({ length: Math.max(0, 8 - list.length) }).map((_, i) => (
              <div key={`e${i}`} className="aspect-[3/4] rounded-lg border-2 border-dashed border-[var(--line)]" />
            ))}
          </div>
          <div className="mt-6 h-[6px] rounded-full bg-[var(--line)]" />
          <p className="mt-3 text-center text-[13px] text-[var(--muted)]">
            {m} · {list.length}편 · 점선 칸은 아직 채우지 않은 자리입니다
          </p>
        </div>
      </div>
    </main>
  );
}
