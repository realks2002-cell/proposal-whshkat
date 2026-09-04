"use client";

import { useState } from "react";
import { Plus, Trash2, Volume2, Star } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { speak } from "@/lib/demo/tts";
import { cn } from "@/components/demo/ui";

const EMOJI_CHOICES = ["💧", "🍚", "🚻", "🏠", "🤕", "😴", "🆘", "🙏", "👍", "🎵", "🚶", "💊"];

export default function PresetsPage() {
  const { state, hydrated, addPreset, removePreset } = useDemo();
  const [text, setText] = useState("");
  const [emoji, setEmoji] = useState(EMOJI_CHOICES[0]);

  function submit() {
    const t = text.trim();
    if (!t) return;
    addPreset(t, emoji);
    setText("");
    setEmoji(EMOJI_CHOICES[0]);
  }

  return (
    <div className="flex flex-1 flex-col bg-page">
      <header className="border-b border-line bg-surface px-4 pb-3 pt-4">
        <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
          <Star className="h-5 w-5 text-primary" /> 보호자 프리셋
        </h1>
        <p className="mt-0.5 text-xs text-muted">
          자주 쓰는 문장을 미리 저장하면 대화 화면 상단에 힌트로 떠서, 한 번에 발화할 수 있어요.
        </p>
      </header>

      {/* 추가 폼 */}
      <section className="px-4 pt-4">
        <div className="rounded-md border border-line bg-surface p-3 shadow-sm">
          <label className="text-xs font-bold text-ink">새 프리셋 문장</label>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="예: 물을 마시고 싶어요"
            className="mt-1.5 w-full rounded-md border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <p className="mt-3 text-xs font-bold text-ink">그림 선택</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {EMOJI_CHOICES.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-md border text-lg transition-colors card-press",
                  emoji === e ? "border-primary bg-primary-soft" : "border-line bg-bg hover:bg-soft",
                )}
              >
                {e}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={submit}
            disabled={!text.trim()}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md bg-primary py-2.5 text-sm font-bold text-white transition-colors card-press hover:bg-primary-hover disabled:opacity-40"
          >
            <Plus className="h-4 w-4" /> 프리셋 추가
          </button>
        </div>
      </section>

      {/* 목록 */}
      <section className="px-4 pt-5">
        <p className="mb-2 px-1 text-xs font-semibold text-muted">
          저장된 프리셋 {hydrated ? state.presets.length : 0}개
        </p>
        {hydrated && state.presets.length === 0 ? (
          <div className="rounded-md border border-dashed border-line bg-surface px-4 py-8 text-center text-sm text-muted">
            아직 저장된 프리셋이 없어요.
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {hydrated &&
              state.presets.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center gap-2 rounded-md border border-line bg-surface p-2.5 shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-soft text-xl">
                    {p.emoji}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{p.text}</span>
                  <button
                    type="button"
                    onClick={() => speak(p.text, state.settings.rate)}
                    aria-label="들어보기"
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-soft text-primary transition-colors card-press hover:bg-primary/15"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removePreset(p.id)}
                    aria-label="삭제"
                    className="flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors card-press hover:bg-soft hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}
