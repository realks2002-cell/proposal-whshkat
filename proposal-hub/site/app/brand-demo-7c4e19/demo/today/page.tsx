"use client";

import { useState } from "react";
import { Play, Pause, ArrowRight, Bookmark, Share2, Download, Check, Quote, Lock } from "lucide-react";
import { Btn, Pill, Phone, Card } from "@/components/demo-brand/ui";

const INTRO = [
  "누군가가 이유 없이 밉게 느껴질 때가 있습니다. 말투가 좀 차갑다거나, 어딘가 잘난 척하는 것 같다거나, 왠지 나랑은 안 맞을 것 같다거나.",
  "제인 오스틴의 『오만과 편견』은 사랑 이야기처럼 보이지만, 사실은 이 질문을 던집니다. 우리가 틀린 건 그 사람이 아니라, 그 사람을 바라보는 방식일지도 모른다고.",
  "당신 주변에, 아직 제대로 보지 못한 사람이 있지는 않습니까?\n\n오늘의 고전 5분, 『오만과 편견』입니다.",
];

const SENTENCE = "우리가 틀린 건 그 사람이 아니라,\n그 사람을 바라보는 방식일지도 모른다.";

type Stage = "intro" | "video" | "outro";

export default function Today() {
  const [stage, setStage] = useState<Stage>("intro");
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(false);
  const [ratio, setRatio] = useState<"9:16" | "1:1">("9:16");

  const next = () => (page < 2 ? setPage(page + 1) : setStage("video"));

  return (
    <main className="bg-[var(--soft)] py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 text-center">
          <Pill tone="brand">2026년 8월 29일 · 오늘의 고전</Pill>
          <h1 className="mt-3 text-[25px] font-extrabold tracking-[-.02em]">
            {stage === "intro" ? "서사형 인트로" : stage === "video" ? "5분 영상" : "아웃트로 · 문장 카드"}
          </h1>
          <p className="mt-1.5 text-[15px] text-[var(--muted)]">
            {stage === "intro" ? "3페이지를 순서대로 넘기면 영상으로 이어집니다" :
             stage === "video" ? "구독 여부에 따라 잠금/해제됩니다" :
             "마음에 닿은 문장을 카드로 저장하고 공유합니다"}
          </p>
        </div>

        <Phone>
          {/* 인트로 */}
          {stage === "intro" && (
            <div className="flex h-full flex-col p-6">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={`h-[3px] flex-1 rounded-full transition-colors ${i <= page ? "bg-[var(--brand)]" : "bg-[var(--line)]"}`} />
                ))}
              </div>
              <p key={page} className="fade mt-10 flex-1 whitespace-pre-line text-[19px] font-medium leading-[1.85] tracking-[-.01em]">
                {INTRO[page]}
              </p>
              <Btn onClick={next} className="mt-6 w-full">
                {page < 2 ? "다음" : "영상 보기"} <ArrowRight className="h-4 w-4" />
              </Btn>
              <p className="mt-3 text-center text-[13px] text-[var(--faint)]">{page + 1} / 3</p>
            </div>
          )}

          {/* 영상 */}
          {stage === "video" && (
            <div className="fade p-5">
              <div className="grad-bg relative aspect-[9/13] overflow-hidden rounded-2xl">
                <button onClick={() => setPlaying(!playing)} className="absolute inset-0 grid place-items-center">
                  <span className="grid h-[68px] w-[68px] place-items-center rounded-full bg-white/22 backdrop-blur-sm">
                    {playing ? <Pause className="h-6 w-6 fill-white text-white" /> : <Play className="h-6 w-6 translate-x-[2px] fill-white text-white" />}
                  </span>
                </button>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-[12px] font-semibold text-white/70">오만과 편견 · 제인 오스틴</p>
                  <p className="mt-0.5 text-[17px] font-extrabold text-white">우리가 틀린 건 무엇이었나</p>
                  <div className="mt-3 h-[3px] rounded-full bg-white/25">
                    <div className="h-full rounded-full bg-white transition-[width] duration-500" style={{ width: playing ? "38%" : "0%" }} />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-white/70">
                    <span>{playing ? "01:54" : "00:00"}</span><span>05:00</span>
                  </div>
                </div>
              </div>
              <Btn onClick={() => setStage("outro")} className="mt-5 w-full">시청 완료 <ArrowRight className="h-4 w-4" /></Btn>
              <button onClick={() => setStage("intro")} className="mt-2 w-full py-2 text-[13px] text-[var(--faint)]">인트로 다시 보기</button>
            </div>
          )}

          {/* 아웃트로 */}
          {stage === "outro" && (
            <div className="fade p-5">
              <p className="text-[13px] font-semibold text-[var(--muted)]">오늘의 문장</p>
              <div className={`grad-bg mt-2.5 flex items-center justify-center overflow-hidden rounded-2xl p-7 ${ratio === "9:16" ? "aspect-[9/16]" : "aspect-square"}`}>
                <div className="text-center">
                  <Quote className="mx-auto h-6 w-6 text-white/60" />
                  <p className="mt-4 whitespace-pre-line text-[19px] font-extrabold leading-[1.6] tracking-[-.01em] text-white">{SENTENCE}</p>
                  <p className="mt-5 text-[12px] font-semibold text-white/70">『오만과 편견』 · 오늘의 고전</p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                {(["9:16", "1:1"] as const).map((r) => (
                  <button key={r} onClick={() => setRatio(r)}
                    className={`flex-1 rounded-full border py-2 text-[13px] font-semibold transition-colors ${
                      ratio === r ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]" : "border-[var(--line)] text-[var(--muted)]"
                    }`}>
                    {r === "9:16" ? "스토리 9:16" : "피드 1:1"}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <Btn size="sm" variant="out" className="flex-1" onClick={() => setSaved(true)}>
                  {saved ? <><Check className="h-3.5 w-3.5" /> 저장됨</> : <><Download className="h-3.5 w-3.5" /> 저장</>}
                </Btn>
                <Btn size="sm" variant="out" className="flex-1"><Share2 className="h-3.5 w-3.5" /> 공유</Btn>
                <Btn size="sm" variant="out" className="flex-1"><Bookmark className="h-3.5 w-3.5" /> 서재</Btn>
              </div>

              <div className="mt-5 rounded-2xl bg-[var(--soft)] p-4">
                <p className="text-[13px] font-bold">내일 아침 7시에 다시 만나요</p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">연속 <b className="text-[var(--brand)]">12일째</b> 이어가고 있습니다.</p>
              </div>
              <button onClick={() => { setStage("intro"); setPage(0); setPlaying(false); setSaved(false); }}
                className="mt-3 w-full py-2 text-[13px] text-[var(--faint)]">처음부터 다시 보기</button>
            </div>
          )}
        </Phone>

        <div className="mx-auto mt-10 max-w-3xl">
          <Card className="p-6">
            <p className="flex items-center gap-2 text-[15px] font-bold"><Lock className="h-4 w-4 text-[var(--brand)]" /> 미구독 상태에서는 이렇게 보입니다</p>
            <div className="mt-4 flex items-center gap-4 rounded-xl border border-[var(--line)] p-4">
              <div className="grad-bg relative grid h-20 w-16 shrink-0 place-items-center overflow-hidden rounded-lg opacity-40">
                <Lock className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-[15px] font-bold">인트로는 누구나 볼 수 있습니다</p>
                <p className="mt-1 text-[14px] text-[var(--muted)]">영상 재생부터 구독이 필요합니다. 7일 체험 중에는 전부 열립니다.</p>
              </div>
              <Btn size="sm">구독하기</Btn>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
