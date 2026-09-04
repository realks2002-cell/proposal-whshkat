"use client";

import { EXERCISES } from "@/lib/engine";
import { WEEK_RECORDS } from "@/lib/data";
import type { SessionLog } from "@/lib/store";

export default function RecordsScreen({ logs }: { logs: SessionLog[] }) {
  const todayExtraReps = logs
    .filter((l) => l.exercise !== "plank")
    .reduce((a, l) => a + l.value, 0);
  const todayExtraMin = Math.round(
    logs.reduce((a, l) => a + l.durationSec, 0) / 60,
  );

  const rows = WEEK_RECORDS.map((r, i) =>
    i === 0
      ? {
          ...r,
          reps: r.reps + todayExtraReps,
          minutes: r.minutes + todayExtraMin,
          items: [
            ...logs.map((l) =>
              EXERCISES[l.exercise].unit === "time"
                ? `${EXERCISES[l.exercise].name} ${l.value}초`
                : `${EXERCISES[l.exercise].name} ${l.value}회`,
            ),
            ...r.items,
          ],
        }
      : r,
  );

  const max = Math.max(...rows.map((r) => r.reps), 1);
  const total = rows.reduce((a, r) => a + r.reps, 0);
  const activeDays = rows.filter((r) => r.reps > 0).length;

  return (
    <div className="no-scrollbar flex-1 overflow-y-auto bg-bg pb-6">
      <header className="px-6 pb-4 pt-2">
        <h1 className="text-[20px] font-bold tracking-tight text-ink">기록</h1>
        <p className="mt-1 text-[12px] text-muted">최근 7일</p>
      </header>

      <section className="mx-6 rounded-token border border-line bg-surface p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[31px] font-bold leading-none tabular-nums tracking-tight text-ink">
              {total}
            </p>
            <p className="mt-1.5 text-[12px] text-muted">누적 인식 횟수</p>
          </div>
          <div className="text-right">
            <p className="text-[20px] font-bold leading-none tabular-nums text-accent">
              {activeDays}일
            </p>
            <p className="mt-1.5 text-[12px] text-muted">운동한 날</p>
          </div>
        </div>

        <div className="mt-6 flex h-[96px] items-end justify-between gap-2">
          {[...rows].reverse().map((r) => (
            <div key={r.date} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-[72px] w-full items-end">
                <div
                  className={`w-full rounded-token transition-[height] duration-300 ease-out ${
                    r.reps > 0 ? "bg-accent" : "bg-surface2"
                  }`}
                  style={{ height: `${Math.max(4, (r.reps / max) * 72)}px` }}
                />
              </div>
              <span className="text-[12px] text-muted">{r.label}</span>
            </div>
          ))}
        </div>
      </section>

      <ul className="mx-6 mt-4 flex flex-col gap-2">
        {rows.map((r) => (
          <li
            key={r.date}
            className="flex items-center justify-between rounded-token border border-line bg-surface px-4 py-3.5"
          >
            <div className="min-w-0 pr-3">
              <p className="text-[14px] font-semibold text-ink">
                {r.date}
                <span className="ml-1.5 text-[12px] font-medium text-muted">{r.label}</span>
              </p>
              <p className="mt-0.5 truncate text-[12px] text-muted">
                {r.items.length ? r.items.join(" · ") : "기록 없음"}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[14px] font-semibold tabular-nums text-ink">{r.reps}회</p>
              <p className="mt-0.5 text-[12px] tabular-nums text-muted">{r.minutes}분</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
