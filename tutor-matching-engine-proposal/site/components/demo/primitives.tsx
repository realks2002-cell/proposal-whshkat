"use client";

import { cn } from "@/lib/utils";

// 단일 선택 세그먼트 (pill)
export function Segment<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={cn(
              "rounded-[5px] px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              active
                ? "bg-primary text-white"
                : "bg-soft text-muted hover:bg-line hover:text-ink"
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

// 다중 선택 칩
export function MultiChips<T extends string>({
  options,
  values,
  onToggle,
}: {
  options: readonly T[];
  values: T[];
  onToggle: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const active = values.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(opt)}
            className={cn(
              "rounded-[5px] border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              active
                ? "border-primary bg-primary/10 text-primary"
                : "border-line bg-surface text-muted hover:border-primary/40 hover:text-ink"
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

// 항목별 매칭도 미니 막대
export function MiniBar({
  label,
  ratio,
  contribution,
  tone = "primary",
}: {
  label: string;
  ratio: number; // 0~1
  contribution: number; // 기여 점수
  tone?: "primary" | "accent";
}) {
  const pct = Math.round(ratio * 100);
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-14 shrink-0 text-xs text-muted">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft">
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-500",
            tone === "primary" ? "bg-primary" : "bg-accent"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-9 shrink-0 text-right text-xs font-semibold tabular-nums text-ink">
        {pct}
      </span>
      <span className="w-12 shrink-0 text-right text-xs tabular-nums text-muted">
        +{contribution.toFixed(1)}
      </span>
    </div>
  );
}
