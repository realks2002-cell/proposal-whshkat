"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_INPUT,
  DEFAULT_WEIGHTS,
  diagnoseRisk,
  filterTutors,
  scoreTutors,
  type MatchRecord,
  type ScoredTutor,
  type StudentInput,
  type Weights,
} from "@/lib/demo/data";
import { DemoStoreProvider, useDemoStore } from "@/lib/demo/store";
import { DemoShell, type DemoTab } from "@/components/demo/demo-shell";
import { InputPanel } from "@/components/demo/input-panel";
import { FilterPanel } from "@/components/demo/filter-panel";
import { RankedResults } from "@/components/demo/ranked-results";
import { HistoryView } from "@/components/demo/history-view";

const genId = () =>
  Math.random().toString(36).slice(2, 8) + Date.now().toString(36);

function DemoInner() {
  const { tutors, history, assign, reject, reset } = useDemoStore();

  const [tab, setTab] = useState<DemoTab>("engine");
  const [applied, setApplied] = useState<StudentInput>(DEFAULT_INPUT);
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [balancing, setBalancing] = useState(false);

  const { passed, excluded } = useMemo(
    () => filterTutors(tutors, applied),
    [tutors, applied]
  );
  const scored = useMemo(
    () => scoreTutors(passed, applied, weights, balancing),
    [passed, applied, weights, balancing]
  );
  const diagnosis = useMemo(() => diagnoseRisk(applied.dropReason), [applied.dropReason]);

  const topName = scored[0]?.tutor.name ?? "-";

  const buildRecord = (
    item: ScoredTutor,
    accepted: boolean,
    rejectReason?: string
  ): MatchRecord => ({
    id: genId(),
    at: Date.now(),
    region: applied.region,
    level: applied.level,
    timeslots: applied.timeslots,
    dropReason: applied.dropReason,
    topName,
    tutorId: item.tutor.id,
    tutorName: item.tutor.name,
    accepted,
    rejectReason,
  });

  return (
    <DemoShell
      activeTab={tab}
      onTabChange={setTab}
      onReset={reset}
      historyCount={history.length}
    >
      {tab === "engine" ? (
        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          <div className="lg:sticky lg:top-[68px] lg:self-start">
            <InputPanel
              weights={weights}
              onWeightsChange={setWeights}
              onRun={setApplied}
            />
          </div>

          <div className="space-y-5">
            <FilterPanel
              total={tutors.length}
              passed={passed.length}
              excluded={excluded}
              diagnosis={diagnosis}
            />
            <RankedResults
              scored={scored}
              balancing={balancing}
              onToggleBalancing={setBalancing}
              onAssign={(item) => {
                assign(buildRecord(item, true));
              }}
              onReject={(item, reason) => {
                reject(buildRecord(item, false, reason));
              }}
            />
          </div>
        </div>
      ) : (
        <HistoryView history={history} tutors={tutors} />
      )}
    </DemoShell>
  );
}

export default function DemoPage() {
  return (
    <DemoStoreProvider>
      <DemoInner />
    </DemoStoreProvider>
  );
}
