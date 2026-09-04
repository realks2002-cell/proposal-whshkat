"use client";

import { CalendarDays, ChevronRight, Play, Repeat } from "lucide-react";
import { EXERCISES, EXERCISE_ORDER } from "@/lib/engine";
import type { ExerciseId } from "@/lib/pose";
import type { Progress } from "@/lib/store";
import { USER } from "@/lib/data";
import { valueLabel } from "./HomeScreen";

export default function MissionScreen({
  progress,
  onStart,
}: {
  progress: Progress;
  onStart: (id: ExerciseId) => void;
}) {
  const biweeklyTotal =
    progress.squat + progress.bridge + progress.crunch;

  return (
    <div className="no-scrollbar flex-1 overflow-y-auto bg-bg pb-6">
      <header className="px-6 pb-4 pt-2">
        <h1 className="text-[20px] font-bold tracking-tight text-ink">미션</h1>
        <p className="mt-1 text-[12px] text-muted">{USER.group}</p>
      </header>

      <section className="mx-6 rounded-token border border-line bg-surface p-5">
        <div className="flex items-center gap-2">
          <CalendarDays size={15} className="text-accent" />
          <p className="text-[14px] font-semibold text-ink">주간 미션 · 1주차</p>
        </div>
        <p className="mt-1 text-[12px] text-muted">{USER.period}</p>

        <ul className="mt-5 flex flex-col gap-3">
          {EXERCISE_ORDER.map((id) => {
            const cfg = EXERCISES[id];
            const cur = progress[id];
            const pct = Math.min(100, Math.round((cur / cfg.weeklyTarget) * 100));
            return (
              <li
                key={id}
                className="flex items-center justify-between rounded-token bg-surface2 px-3.5 py-3"
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-ink">{cfg.name}</p>
                  <p className="mt-0.5 text-[12px] tabular-nums text-muted">
                    {valueLabel(id, cur)} / {valueLabel(id, cfg.weeklyTarget)} · {pct}%
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStart(id)}
                  className="flex items-center gap-1 rounded-token bg-accent px-3 py-2 text-[12px] font-semibold text-accentfg transition-colors duration-150 hover:bg-accenthover"
                >
                  <Play size={11} strokeWidth={2.8} />
                  운동 시작
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mx-6 mt-4 rounded-token border border-line bg-surface p-5">
        <div className="flex items-center gap-2">
          <Repeat size={15} className="text-accent" />
          <p className="text-[14px] font-semibold text-ink">격주 챌린지</p>
        </div>
        <p className="mt-1 text-[12px] text-muted">9월 1일 ~ 9월 14일 · 누적 500회</p>
        <div className="mt-4 flex items-end justify-between">
          <span className="text-[31px] font-bold leading-none tabular-nums tracking-tight text-ink">
            {biweeklyTotal}
          </span>
          <span className="text-[12px] text-muted">/ 500회</span>
        </div>
        <div className="mt-2 h-[6px] overflow-hidden rounded-token bg-surface2">
          <div
            className="h-full rounded-token bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${Math.min(100, (biweeklyTotal / 500) * 100)}%` }}
          />
        </div>
      </section>

      <section className="mx-6 mt-4 rounded-token border border-line bg-surface">
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="text-[14px] font-semibold text-ink">지난 미션</p>
            <p className="mt-0.5 text-[12px] text-muted">8월 4주차 · 달성률 71%</p>
          </div>
          <ChevronRight size={16} className="text-muted" />
        </div>
      </section>
    </div>
  );
}
