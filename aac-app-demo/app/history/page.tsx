"use client";

import { History, Volume2, Trash2 } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { speak } from "@/lib/demo/tts";

function timeAgo(at: number): string {
  const diff = Math.floor((Date.now() - at) / 1000);
  if (diff < 60) return "방금 전";
  if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`;
  return `${Math.floor(diff / 86400)}일 전`;
}

export default function HistoryPage() {
  const { state, hydrated, clearHistory } = useDemo();

  return (
    <div className="flex flex-1 flex-col bg-page">
      <header className="flex items-center justify-between border-b border-line bg-surface px-4 pb-3 pt-4">
        <div>
          <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
            <History className="h-5 w-5 text-primary" /> 발화 기록
          </h1>
          <p className="mt-0.5 text-xs text-muted">방금 말한 문장을 다시 발화할 수 있어요.</p>
        </div>
        {hydrated && state.history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="rounded-md border border-line px-2.5 py-1.5 text-xs font-semibold text-muted transition-colors card-press hover:bg-soft"
          >
            비우기
          </button>
        )}
      </header>

      <section className="flex-1 px-4 pt-4">
        {hydrated && state.history.length === 0 ? (
          <div className="mt-6 rounded-md border border-dashed border-line bg-surface px-4 py-12 text-center">
            <p className="text-sm font-semibold text-ink">아직 발화 기록이 없어요</p>
            <p className="mt-1 text-xs text-muted">대화 화면에서 문장을 만들어 말해보세요.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {hydrated &&
              state.history.map((h) => (
                <li
                  key={h.id}
                  className="flex items-center gap-2 rounded-md border border-line bg-surface p-3 shadow-sm"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{h.text}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{timeAgo(h.at)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(h.text, state.settings.rate)}
                    aria-label="다시 말하기"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary transition-colors card-press hover:bg-primary/15"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}
