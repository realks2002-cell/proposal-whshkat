"use client";

import { useState } from "react";
import { MapPin, GraduationCap, Clock, ShieldAlert, SlidersHorizontal, Play } from "lucide-react";
import {
  REGIONS,
  LEVELS,
  TIMESLOTS,
  DROP_REASONS,
  WEIGHT_META,
  DEFAULT_INPUT,
  normalizeWeights,
  type Region,
  type Level,
  type TimeSlot,
  type DropReason,
  type StudentInput,
  type Weights,
} from "@/lib/demo/data";
import { Segment, MultiChips } from "./primitives";

function Field({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-sm font-semibold text-ink">
        <Icon className="h-4 w-4 text-primary" />
        {label}
      </div>
      {children}
    </div>
  );
}

export function InputPanel({
  weights,
  onWeightsChange,
  onRun,
}: {
  weights: Weights;
  onWeightsChange: (w: Weights) => void;
  onRun: (input: StudentInput) => void;
}) {
  const [region, setRegion] = useState<Region>(DEFAULT_INPUT.region);
  const [level, setLevel] = useState<Level>(DEFAULT_INPUT.level);
  const [timeslots, setTimeslots] = useState<TimeSlot[]>(DEFAULT_INPUT.timeslots);
  const [dropReason, setDropReason] = useState<DropReason | "none">(DEFAULT_INPUT.dropReason);

  const toggleTime = (s: TimeSlot) =>
    setTimeslots((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const nw = normalizeWeights(weights);

  const setDrop = (r: DropReason) =>
    setDropReason((prev) => (prev === r ? "none" : r));

  return (
    <div className="flex flex-col gap-5 rounded-[5px] border border-line bg-surface p-5">
      <Field icon={MapPin} label="거주 · 활동 지역">
        <Segment options={REGIONS} value={region} onChange={setRegion} />
      </Field>

      <Field icon={GraduationCap} label="희망 강사 수준">
        <Segment options={LEVELS} value={level} onChange={setLevel} />
      </Field>

      <Field icon={Clock} label="가능 시간대">
        <MultiChips options={TIMESLOTS} values={timeslots} onToggle={toggleTime} />
      </Field>

      <Field icon={ShieldAlert} label="이전 중단 원인">
        <MultiChips
          options={DROP_REASONS}
          values={dropReason === "none" ? [] : [dropReason]}
          onToggle={setDrop}
        />
      </Field>

      <div className="space-y-3 border-t border-line pt-4">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-ink">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          선호 가중치
        </div>
        <div className="space-y-3.5">
          {WEIGHT_META.map(({ key, label }) => (
            <div key={key} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">{label}</span>
                <span className="font-semibold tabular-nums text-primary">
                  {Math.round(nw[key] * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={weights[key]}
                onChange={(e) =>
                  onWeightsChange({ ...weights, [key]: Number(e.target.value) })
                }
                aria-label={`${label} 가중치`}
                className="w-full cursor-pointer accent-primary"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onRun({ region, level, timeslots, dropReason })}
        className="mt-1 flex items-center justify-center gap-2 rounded-[5px] bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <Play className="h-4 w-4" />
        추천 실행
      </button>
    </div>
  );
}
