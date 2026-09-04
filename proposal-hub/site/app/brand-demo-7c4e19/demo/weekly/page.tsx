"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Download, Share2, RotateCcw } from "lucide-react";
import { Btn, Card, Pill } from "@/components/demo-brand/ui";

const Q = [
  { q: "이번 주, 가장 자주 느낀 감정은 무엇이었나요?", a: ["차분했다", "지쳤다", "설렜다", "무덤덤했다"] },
  { q: "읽은 문장 중 오래 남은 것은 어떤 쪽이었나요?", a: ["관계에 대한 것", "나 자신에 대한 것", "시간에 대한 것", "선택에 대한 것"] },
  { q: "다음 주에 바라는 것은?", a: ["조금 더 쉬기", "미뤄둔 일 시작", "사람 만나기", "혼자 있기"] },
  { q: "이번 주 나에게 점수를 준다면?", a: ["잘했다", "그럭저럭", "아쉽다", "모르겠다"] },
];

export default function Weekly() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const done = picked.length === Q.length;

  const choose = (a: string) => {
    setPicked([...picked, a]);
    if (i < Q.length - 1) setI(i + 1);
  };
  const reset = () => { setI(0); setPicked([]); };

  return (
    <main className="bg-[var(--soft)] py-14">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <Pill tone="grad"><Sparkles className="h-3.5 w-3.5" /> 주 1회 · 위클리 리포트</Pill>
          <h1 className="mt-4 text-[31px] font-extrabold tracking-[-.03em]">
            이번 주의 나를 <span className="gt">한 문장으로</span>
          </h1>
          <p className="mt-2.5 text-[16px] text-[var(--muted)]">4개 질문에 답하면 AI가 이번 주를 정리해 드립니다.</p>
        </div>

        {!done ? (
          <Card className="mt-10 p-8">
            <div className="flex gap-1.5">
              {Q.map((_, k) => (
                <span key={k} className={`h-[3px] flex-1 rounded-full ${k <= i ? "bg-[var(--brand)]" : "bg-[var(--line)]"}`} />
              ))}
            </div>
            <p className="mt-2 text-[13px] font-semibold text-[var(--muted)]">{i + 1} / {Q.length}</p>
            <h2 key={i} className="fade mt-6 text-[22px] font-bold leading-snug tracking-[-.02em]">{Q[i].q}</h2>
            <div className="mt-6 grid gap-2.5">
              {Q[i].a.map((a) => (
                <button key={a} onClick={() => choose(a)}
                  className="lift rounded-xl border border-[var(--line)] bg-white px-5 py-4 text-left text-[16px] font-medium hover:border-[var(--brand)]">
                  {a}
                </button>
              ))}
            </div>
          </Card>
        ) : (
          <div className="fade mt-10">
            <div className="grad-bg overflow-hidden rounded-2xl p-9 text-center">
              <Sparkles className="mx-auto h-6 w-6 text-white/70" />
              <p className="mt-4 text-[13px] font-semibold text-white/75">AI 위클리 코멘트</p>
              <p className="mt-3 text-[21px] font-extrabold leading-[1.6] tracking-[-.01em] text-white">
                이번 주 당신은 <b className="underline decoration-white/40 underline-offset-4">관계</b>를 오래 들여다봤습니다.<br />
                지친 마음으로도 사람을 놓지 않았다는 뜻입니다.<br />
                다음 주엔 조금 쉬어가도 괜찮습니다.
              </p>
              <p className="mt-6 text-[12px] font-semibold text-white/60">2026년 8월 4주차 · 오늘의 고전</p>
            </div>

            <Card className="mt-4 p-6">
              <p className="text-[15px] font-bold">내가 고른 답</p>
              <div className="mt-4 grid gap-3">
                {Q.map((q, k) => (
                  <div key={k} className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-3 last:border-0 last:pb-0">
                    <p className="text-[14px] text-[var(--muted)]">{q.q}</p>
                    <span className="shrink-0 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[13px] font-semibold text-[var(--brand)]">{picked[k]}</span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <Btn className="flex-1"><Download className="h-4 w-4" /> 카드로 저장</Btn>
              <Btn variant="out" className="flex-1"><Share2 className="h-4 w-4" /> 공유</Btn>
              <Btn variant="out" onClick={reset}><RotateCcw className="h-4 w-4" /> 다시</Btn>
            </div>
          </div>
        )}

        {!done && (
          <p className="mt-6 text-center text-[14px] text-[var(--muted)]">
            매주 일요일 저녁에 알림이 도착합니다 <ArrowRight className="inline h-3.5 w-3.5" />
          </p>
        )}
      </div>
    </main>
  );
}
