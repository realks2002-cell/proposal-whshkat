"use client";

import { CircleCheck, Clock, TriangleAlert } from "lucide-react";
import { EXERCISES, formatDuration } from "@/lib/engine";
import type { Progress } from "@/lib/store";
import type { SessionResult } from "./WorkoutScreen";
import { valueLabel } from "./HomeScreen";

export default function ResultScreen({
  result,
  progress,
  onConfirm,
}: {
  result: SessionResult;
  progress: Progress;
  onConfirm: () => void;
}) {
  const cfg = EXERCISES[result.exercise];
  const cur = progress[result.exercise];
  const pct = Math.min(100, Math.round((cur / cfg.weeklyTarget) * 100));

  const stats = [
    {
      label: cfg.unit === "time" ? "측정 시간" : "인식 횟수",
      value: cfg.unit === "time" ? formatDuration(result.value) : `${result.value}회`,
    },
    { label: "소요 시간", value: formatDuration(result.durationSec) },
    { label: "오류 판정", value: `${result.errors}회` },
  ];

  return (
    <div className="no-scrollbar flex-1 overflow-y-auto bg-bg px-6 pb-8">
      <div className="anim-fade-up flex flex-col items-center pt-10 text-center">
        <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-accentsoft">
          <CircleCheck size={38} strokeWidth={2} className="text-accent" />
        </div>
        <p className="mt-5 text-[25px] font-bold tracking-tight text-ink">운동 완료</p>
        <p className="mt-2 text-[14px] text-muted">{cfg.name} 세션이 기록되었습니다</p>
      </div>

      <div className="mt-7 grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-token border border-line bg-surface px-3 py-4 text-center">
            <p className="text-[20px] font-bold tabular-nums tracking-tight text-ink">{s.value}</p>
            <p className="mt-1.5 text-[12px] text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      {result.errors > 0 && (
        <div className="mt-3 flex items-start gap-2 rounded-token border border-line bg-surface px-3 py-3">
          <TriangleAlert size={15} strokeWidth={2.2} className="mt-0.5 shrink-0 text-warn" />
          <p className="text-[12px] leading-relaxed text-muted">
            과속 동작 {result.errors}회가 감지되었습니다. 내려가는 구간을 2초 이상 유지하면
            정확도가 올라갑니다.
          </p>
        </div>
      )}

      <div className="mt-6 rounded-token border border-line bg-surface p-5">
        <div className="flex items-center gap-2">
          <Clock size={15} className="text-accent" />
          <p className="text-[14px] font-semibold text-ink">미션에 반영되었습니다</p>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <span className="text-[14px] font-medium text-ink">{cfg.name}</span>
          <span className="text-[12px] tabular-nums text-muted">
            <span className="font-semibold text-accent">{valueLabel(result.exercise, cur)}</span>
            {" / "}
            {valueLabel(result.exercise, cfg.weeklyTarget)}
          </span>
        </div>
        <div className="mt-2 h-[6px] overflow-hidden rounded-token bg-surface2">
          <div
            className="h-full rounded-token bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onConfirm}
        className="mt-6 w-full rounded-token bg-accent py-4 text-[16px] font-semibold text-accentfg transition-transform duration-150 hover:bg-accenthover active:scale-[0.98]"
      >
        확인
      </button>
    </div>
  );
}
