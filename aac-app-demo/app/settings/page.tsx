"use client";

import { Settings2, Volume2, RotateCcw, Info } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { speak } from "@/lib/demo/tts";
import { cn } from "@/components/demo/ui";

const RATES = [
  { label: "느리게", value: 0.75 },
  { label: "보통", value: 1 },
  { label: "빠르게", value: 1.3 },
];

export default function SettingsPage() {
  const { state, hydrated, setRate, toggleHints, reset } = useDemo();
  const rate = state.settings.rate;

  return (
    <div className="flex flex-1 flex-col bg-page">
      <header className="border-b border-line bg-surface px-4 pb-3 pt-4">
        <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
          <Settings2 className="h-5 w-5 text-primary" /> 설정
        </h1>
        <p className="mt-0.5 text-xs text-muted">음성과 화면을 사용자에 맞게 조정해요.</p>
      </header>

      <div className="flex flex-1 flex-col gap-4 px-4 py-4">
        {/* 발화 속도 */}
        <section className="rounded-md border border-line bg-surface p-3.5 shadow-sm">
          <p className="text-sm font-bold text-ink">발화 속도</p>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {RATES.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setRate(r.value)}
                className={cn(
                  "rounded-md border py-2.5 text-sm font-bold transition-colors card-press",
                  hydrated && rate === r.value
                    ? "border-primary bg-primary text-white"
                    : "border-line bg-bg text-ink hover:bg-soft",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => speak("안녕하세요. 만나서 반가워요.", rate)}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-md bg-primary-soft py-2.5 text-sm font-bold text-primary transition-colors card-press hover:bg-primary/15"
          >
            <Volume2 className="h-4 w-4" /> 속도 미리 듣기
          </button>
        </section>

        {/* 프리셋 힌트 표시 */}
        <section className="flex items-center justify-between rounded-md border border-line bg-surface p-3.5 shadow-sm">
          <div className="pr-3">
            <p className="text-sm font-bold text-ink">프리셋 힌트 표시</p>
            <p className="mt-0.5 text-xs text-muted">대화 화면 상단에 자주 쓰는 말을 띄워요.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={hydrated ? state.settings.showHints : true}
            onClick={toggleHints}
            className={cn(
              "relative h-7 w-12 shrink-0 rounded-full transition-colors",
              hydrated && state.settings.showHints ? "bg-primary" : "bg-line",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform",
                hydrated && state.settings.showHints ? "translate-x-[22px]" : "translate-x-0.5",
              )}
            />
          </button>
        </section>

        {/* 초기화 */}
        <button
          type="button"
          onClick={reset}
          className="flex items-center justify-center gap-1.5 rounded-md border border-line bg-surface py-2.5 text-sm font-semibold text-muted transition-colors card-press hover:bg-soft"
        >
          <RotateCcw className="h-4 w-4" /> 데모 데이터 초기화
        </button>

        {/* 안내 */}
        <div className="mt-auto flex items-start gap-2 rounded-md bg-soft p-3 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            이 데모는 브라우저 음성엔진으로 발화합니다. 실제 앱에서는 <b className="text-ink">기기 내장 TTS(expo-speech)</b>로
            인터넷 없이 동일하게 동작하며, 모든 데이터는 <b className="text-ink">기기 로컬</b>에 저장됩니다.
          </span>
        </div>
      </div>
    </div>
  );
}
