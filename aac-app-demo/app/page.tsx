"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Volume2,
  Delete,
  X,
  ChevronLeft,
  Zap,
  Info,
} from "lucide-react";
import { CATEGORIES, getCategory, type WordCard } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { speak, ttsSupported } from "@/lib/demo/tts";
import { cn, tint } from "@/components/demo/ui";

interface Chip extends WordCard {
  key: string;
  hue: string;
}

export default function BoardPage() {
  const { state, hydrated, pushHistory } = useDemo();
  const [sentence, setSentence] = useState<Chip[]>([]);
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(ttsSupported());
  }, []);

  const category = activeCat ? getCategory(activeCat) : null;
  const rate = state.settings.rate;
  const sentenceText = useMemo(() => sentence.map((c) => c.label).join(" "), [sentence]);

  function addWord(word: WordCard, hue: string) {
    setSentence((prev) => [...prev, { ...word, hue, key: `${word.id}-${prev.length}-${Date.now()}` }]);
  }

  function speakText(text: string) {
    if (!text.trim()) return;
    const ok = speak(text, rate, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    });
    if (ok) pushHistory(text);
  }

  return (
    <div className="flex flex-1 flex-col bg-page">
      {/* ===== 상단 고정: 문장창 + 말하기 + 프리셋 힌트 ===== */}
      <div className="sticky top-0 z-20 border-b border-line bg-page/95 px-3 pb-3 pt-3 backdrop-blur">
        {/* 문장창 */}
        <div className="min-h-[68px] rounded-md border border-line bg-surface p-2.5 shadow-sm">
          {sentence.length === 0 ? (
            <div className="flex h-[52px] items-center justify-center px-2 text-center text-sm text-muted">
              그림 카드를 눌러 하고 싶은 말을 만들어요
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {sentence.map((c) => (
                <span
                  key={c.key}
                  className="inline-flex items-center gap-1 rounded-[8px] px-2 py-1 text-sm font-bold text-ink"
                  style={{ backgroundColor: tint(c.hue, 0.14), border: `1.5px solid ${tint(c.hue, 0.5)}` }}
                >
                  <span className="text-base leading-none">{c.emoji}</span>
                  {c.label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 컨트롤: 말하기(주) + 지우기 */}
        <div className="mt-2.5 flex items-stretch gap-2">
          <button
            type="button"
            onClick={() => speakText(sentenceText)}
            disabled={sentence.length === 0}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-md bg-primary py-3.5 text-base font-extrabold text-white shadow-sm transition-colors card-press",
              "hover:bg-primary-hover disabled:opacity-40 disabled:shadow-none",
              speaking && "is-speaking",
            )}
          >
            <Volume2 className="h-5 w-5" strokeWidth={2.4} />
            {speaking ? "말하는 중…" : "말하기"}
          </button>
          <button
            type="button"
            onClick={() => setSentence((p) => p.slice(0, -1))}
            disabled={sentence.length === 0}
            aria-label="한 칸 지우기"
            className="flex w-12 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors card-press hover:bg-soft disabled:opacity-40"
          >
            <Delete className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setSentence([])}
            disabled={sentence.length === 0}
            aria-label="전체 지우기"
            className="flex w-12 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors card-press hover:bg-soft disabled:opacity-40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 보호자 프리셋 힌트 */}
        {hydrated && state.settings.showHints && state.presets.length > 0 && (
          <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="flex shrink-0 items-center gap-1 pr-0.5 text-[11px] font-bold text-primary">
              <Zap className="h-3.5 w-3.5" /> 자주 쓰는 말
            </span>
            {state.presets.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => speakText(p.text)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary/25 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary transition-colors card-press hover:border-primary/50"
              >
                <span className="text-sm leading-none">{p.emoji}</span>
                {p.text}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TTS 미지원 안내 */}
      {!supported && (
        <div className="mx-3 mt-3 flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-800">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          이 브라우저는 음성 출력을 지원하지 않아요. Chrome/Safari 최신 버전에서 실제 발화를 확인하실 수 있어요.
        </div>
      )}

      {/* ===== 보드: 카테고리 그리드 or 단어 카드 ===== */}
      <div className="flex-1 px-3 py-3">
        {!category ? (
          <>
            <p className="mb-2 px-1 text-xs font-semibold text-muted">무엇을 말할까요? 주제를 골라요</p>
            <div className="grid grid-cols-3 gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-md text-center transition-colors card-press"
                  style={{ backgroundColor: tint(cat.hue, 0.12), border: `2px solid ${tint(cat.hue, 0.4)}` }}
                >
                  <span className="text-3xl leading-none">{cat.emoji}</span>
                  <span className="px-1 text-[13px] font-bold leading-tight" style={{ color: cat.hue }}>
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setActiveCat(null)}
              className="mb-2.5 inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink transition-colors card-press hover:bg-soft"
            >
              <ChevronLeft className="h-4 w-4" /> 주제
            </button>
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="text-lg leading-none">{category.emoji}</span>
              <span className="text-sm font-bold" style={{ color: category.hue }}>
                {category.label}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {category.words.map((word) => (
                <button
                  key={word.id}
                  type="button"
                  onClick={() => addWord(word, category.hue)}
                  className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-md bg-surface text-center shadow-sm transition-colors card-press"
                  style={{ border: `2px solid ${tint(category.hue, 0.45)}` }}
                >
                  <span className="text-[34px] leading-none">{word.emoji}</span>
                  <span className="px-0.5 text-[12px] font-bold leading-tight text-ink">{word.label}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
