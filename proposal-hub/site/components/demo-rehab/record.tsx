"use client";

import { Evaluation, Journal } from "@/lib/demo-rehab/data";
import { Activity, ClipboardList, Dumbbell, Home, PersonStanding } from "lucide-react";
import { PhotoTile } from "./ui";

export function JournalView({ journal }: { journal: Journal }) {
  return (
    <div className="space-y-3">
      <RecordBlock icon={ClipboardList} title="오늘 진행 내용">
        {journal.summary}
      </RecordBlock>
      <RecordBlock icon={Dumbbell} title="수행 운동">
        {journal.exercises}
      </RecordBlock>
      <RecordBlock icon={Home} title="자가운동 처방">
        {journal.homework}
      </RecordBlock>
    </div>
  );
}

export function EvaluationView({ evaluation }: { evaluation: Evaluation }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <MetricTile label="통증도 (NRS)" value={`${evaluation.pain} / 10`} tone={evaluation.pain <= 3 ? "good" : "warn"} />
        <MetricTile label="가동범위 개선" value={`${evaluation.rom}%`} tone="good" />
      </div>
      <RecordBlock icon={PersonStanding} title="체형 평가">
        {evaluation.posture}
      </RecordBlock>
      <RecordBlock icon={Activity} title="종합 소견">
        {evaluation.overall}
      </RecordBlock>
      {evaluation.photos.length > 0 ? (
        <div>
          <div className="mb-1.5 text-xs font-semibold text-muted">첨부 사진</div>
          <div className="grid grid-cols-4 gap-2">
            {evaluation.photos.map((p) => (
              <PhotoTile key={p} label={p} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function RecordBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Activity;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[5px] border border-line bg-surface p-3">
      <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted">
        <Icon className="size-3.5 text-primary" strokeWidth={2} />
        {title}
      </div>
      <p className="text-sm leading-relaxed text-ink">{children}</p>
    </div>
  );
}

function MetricTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "good" | "warn";
}) {
  return (
    <div className="rounded-[5px] border border-line bg-surface px-3 py-2.5">
      <div className="text-xs font-medium text-muted">{label}</div>
      <div
        className={
          "mt-0.5 text-lg font-bold tabular-nums " + (tone === "good" ? "text-accent" : "text-amber-600")
        }
      >
        {value}
      </div>
    </div>
  );
}
