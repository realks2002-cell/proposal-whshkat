"use client";

import { Check, ChevronRight, Flame, Play } from "lucide-react";
import { EXERCISES, EXERCISE_ORDER, formatDuration } from "@/lib/engine";
import type { ExerciseId } from "@/lib/pose";
import type { Progress } from "@/lib/store";
import { USER, avatarUrl } from "@/lib/data";
import Avatar from "@/components/Avatar";

export function overallRate(progress: Progress): number {
  const parts = EXERCISE_ORDER.map((id) =>
    Math.min(1, progress[id] / EXERCISES[id].weeklyTarget),
  );
  return Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
}

export function valueLabel(id: ExerciseId, v: number) {
  return EXERCISES[id].unit === "time" ? formatDuration(v) : `${v}회`;
}

export default function HomeScreen({
  progress,
  onStart,
}: {
  progress: Progress;
  onStart: (id: ExerciseId) => void;
}) {
  const rate = overallRate(progress);

  return (
    <div className="no-scrollbar flex-1 overflow-y-auto bg-bg">
      <header className="flex items-center justify-between px-6 pb-5 pt-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-token bg-accentsoft px-2 py-1 text-[12px] font-semibold text-accent">
            <Flame size={12} strokeWidth={2.4} />
            {USER.group}
          </span>
          <p className="mt-2 text-[20px] font-bold tracking-tight text-ink">
            {USER.name}
            <span className="ml-2 text-[14px] font-medium text-muted">{USER.dept}</span>
          </p>
        </div>
        <Avatar name={USER.name} src={avatarUrl(USER.name, "men")} size={44} />
      </header>

      <section className="mx-6 rounded-token border border-line bg-surface p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[16px] font-semibold text-ink">이번 주 미션</p>
            <p className="mt-1 text-[12px] text-muted">{USER.period} · 주간</p>
          </div>
          <span className="rounded-token border border-line px-2 py-1 text-[12px] font-medium text-muted">
            D-3
          </span>
        </div>

        <ul className="mt-5 flex flex-col gap-5">
          {EXERCISE_ORDER.map((id) => {
            const cfg = EXERCISES[id];
            const cur = progress[id];
            const pct = Math.min(100, Math.round((cur / cfg.weeklyTarget) * 100));
            const done = cur >= cfg.weeklyTarget;
            return (
              <li key={id}>
                <div className="flex items-end justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-ink">{cfg.name}</span>
                    {done && (
                      <span className="inline-flex items-center gap-0.5 rounded-token bg-accentsoft px-1.5 py-0.5 text-[12px] font-semibold text-accent">
                        <Check size={11} strokeWidth={3} />
                        달성
                      </span>
                    )}
                  </div>
                  <span className="text-[12px] tabular-nums text-muted">
                    <span className={done ? "font-semibold text-accent" : "font-semibold text-ink"}>
                      {valueLabel(id, cur)}
                    </span>
                    {" / "}
                    {valueLabel(id, cfg.weeklyTarget)}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-[6px] flex-1 overflow-hidden rounded-token bg-surface2">
                    <div
                      className="h-full rounded-token bg-accent transition-[width] duration-300 ease-out"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onStart(id)}
                    className="flex items-center gap-1 rounded-token bg-surface2 px-2.5 py-1.5 text-[12px] font-semibold text-ink transition-colors duration-150 hover:bg-accentsoft hover:text-accent"
                  >
                    <Play size={11} strokeWidth={2.6} />
                    {done ? "다시" : "시작"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mx-6 mb-6 mt-4 flex items-center gap-5 rounded-token border border-line bg-surface p-5">
        <div
          className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(var(--c-accent) ${rate * 3.6}deg, var(--c-surface2) 0deg)`,
          }}
        >
          <div className="flex h-[70px] w-[70px] flex-col items-center justify-center rounded-full bg-surface">
            <span className="text-[25px] font-bold leading-none tabular-nums text-ink">{rate}</span>
            <span className="text-[12px] text-muted">%</span>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-[14px] font-semibold text-ink">이번 주 달성률</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted">
            그룹 평균 58% · 상위 32%
          </p>
          <div className="mt-3 flex items-center gap-1 text-[12px] font-medium text-accent">
            그룹 순위 보기
            <ChevronRight size={13} strokeWidth={2.4} />
          </div>
        </div>
      </section>
    </div>
  );
}
