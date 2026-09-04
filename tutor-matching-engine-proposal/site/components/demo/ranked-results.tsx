"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Scale, TrendingDown, Check, X, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ScoredTutor } from "@/lib/demo/data";
import { MiniBar } from "./primitives";

const REJECT_REASONS = ["일정 재조율", "비용 부담", "강사 변경 요청", "기타"];

function CapacityMeter({ load, capacity }: { load: number; capacity: number }) {
  const ratio = capacity > 0 ? load / capacity : 0;
  const full = load >= capacity;
  return (
    <div className="flex items-center gap-2">
      <Users className="h-3.5 w-3.5 text-muted" />
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-soft">
        <div
          className={cn("h-full rounded-full", full ? "bg-accent" : "bg-primary/60")}
          style={{ width: `${Math.min(100, ratio * 100)}%` }}
        />
      </div>
      <span className="text-xs tabular-nums text-muted">
        {load}/{capacity}
      </span>
    </div>
  );
}

function TutorCard({
  item,
  rank,
  onAssign,
  onReject,
}: {
  item: ScoredTutor;
  rank: number;
  onAssign: () => void;
  onReject: (reason: string) => void;
}) {
  const [rejecting, setRejecting] = useState(false);
  const top = rank === 1;
  const { tutor, scores, contributions, penalty } = item;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "rounded-[5px] border bg-surface p-5",
        top ? "border-primary ring-1 ring-primary/30" : "border-line"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] text-sm font-bold tabular-nums",
              top ? "bg-primary text-white" : "bg-soft text-ink"
            )}
          >
            {top ? <Trophy className="h-[18px] w-[18px]" /> : rank}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-ink">{tutor.name}</span>
              <span className="text-sm text-muted">{tutor.subject}</span>
              {top && (
                <span className="rounded-[5px] bg-primary/10 px-1.5 py-0.5 text-xs font-semibold text-primary">
                  1순위 추천
                </span>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span>{tutor.regions.join("·")}</span>
              <span className="text-line">|</span>
              <span>{tutor.level}</span>
              <span className="text-line">|</span>
              <span>{tutor.timeslots.join("·")}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {tutor.traits.map((tr) => (
                <span
                  key={tr}
                  className="rounded-[5px] bg-soft px-1.5 py-0.5 text-xs text-muted"
                >
                  {tr}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div
            className={cn(
              "text-3xl font-black tabular-nums leading-none",
              top ? "text-primary" : "text-ink"
            )}
          >
            {Math.round(item.total)}
          </div>
          <div className="text-xs text-muted">적합도</div>
          {penalty > 0 && (
            <div className="mt-1 flex items-center justify-end gap-0.5 text-xs font-medium text-accent">
              <TrendingDown className="h-3 w-3" />
              <span className="tabular-nums">쏠림 -{penalty.toFixed(0)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-2 border-t border-line pt-4">
        <MiniBar label="지역" ratio={scores.region} contribution={contributions.region} />
        <MiniBar label="수준" ratio={scores.level} contribution={contributions.level} />
        <MiniBar label="시간" ratio={scores.time} contribution={contributions.time} />
        <MiniBar
          label="이탈회피"
          ratio={scores.avoid}
          contribution={contributions.avoid}
          tone="accent"
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
        <CapacityMeter load={tutor.load} capacity={tutor.capacity} />

        {rejecting ? (
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <span className="text-xs text-muted">거절 사유</span>
            {REJECT_REASONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  onReject(r);
                  setRejecting(false);
                }}
                className="rounded-[5px] border border-line bg-surface px-2 py-1 text-xs text-muted transition-colors hover:border-primary/40 hover:text-ink"
              >
                {r}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setRejecting(false)}
              className="rounded-[5px] px-1.5 py-1 text-xs text-muted hover:text-ink"
            >
              취소
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRejecting(true)}
              className="flex items-center gap-1 rounded-[5px] border border-line px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:border-primary/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <X className="h-3.5 w-3.5" />
              거절
            </button>
            <button
              type="button"
              onClick={onAssign}
              className="flex items-center gap-1 rounded-[5px] bg-primary px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Check className="h-3.5 w-3.5" />
              배정
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function RankedResults({
  scored,
  balancing,
  onToggleBalancing,
  onAssign,
  onReject,
}: {
  scored: ScoredTutor[];
  balancing: boolean;
  onToggleBalancing: (v: boolean) => void;
  onAssign: (item: ScoredTutor) => void;
  onReject: (item: ScoredTutor, reason: string) => void;
}) {
  const top5 = scored.slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-ink">추천 순위 (상위 5)</h2>
        <button
          type="button"
          role="switch"
          aria-checked={balancing}
          onClick={() => onToggleBalancing(!balancing)}
          className="flex items-center gap-2 focus-visible:outline-none"
        >
          <span className="flex items-center gap-1.5 text-sm font-medium text-muted">
            <Scale className="h-4 w-4" />
            쏠림 완화 배분
          </span>
          <span
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              balancing ? "bg-accent" : "bg-line"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform",
                balancing ? "translate-x-4" : "translate-x-0.5"
              )}
            />
          </span>
        </button>
      </div>

      {top5.length === 0 ? (
        <div className="rounded-[5px] border border-dashed border-line bg-surface px-6 py-10 text-center text-sm text-muted">
          조건을 통과한 강사가 없습니다. 시간대·지역 조건을 완화해 보세요.
        </div>
      ) : (
        <div className="space-y-3">
          {top5.map((item, i) => (
            <TutorCard
              key={item.tutor.id}
              item={item}
              rank={i + 1}
              onAssign={() => onAssign(item)}
              onReject={(reason) => onReject(item, reason)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
