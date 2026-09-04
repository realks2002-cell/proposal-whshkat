"use client";

import { useState } from "react";
import { Filter, ChevronDown, ShieldAlert, ShieldCheck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExcludedTutor, RiskDiagnosis } from "@/lib/demo/data";

export function FilterPanel({
  total,
  passed,
  excluded,
  diagnosis,
}: {
  total: number;
  passed: number;
  excluded: ExcludedTutor[];
  diagnosis: RiskDiagnosis;
}) {
  const [open, setOpen] = useState(false);
  const riskActive = diagnosis.reason !== "none";

  return (
    <div className="rounded-[5px] border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-ink">
            <Filter className="h-4 w-4 text-primary" />
            조건 필터링
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="tabular-nums text-muted">전체 {total}명</span>
            <ArrowRight className="h-4 w-4 text-muted" />
            <span className="rounded-[5px] bg-primary/10 px-2 py-0.5 font-semibold tabular-nums text-primary">
              통과 {passed}명
            </span>
            <span className="tabular-nums text-muted">제외 {excluded.length}명</span>
          </div>
        </div>

        <div
          className={cn(
            "flex items-center gap-1.5 rounded-[5px] px-2.5 py-1 text-xs font-semibold",
            riskActive ? "bg-accent/10 text-accent" : "bg-soft text-muted"
          )}
        >
          {riskActive ? (
            <ShieldAlert className="h-3.5 w-3.5" />
          ) : (
            <ShieldCheck className="h-3.5 w-3.5" />
          )}
          {diagnosis.label}
        </div>
      </div>

      {riskActive && (
        <p className="mt-2 text-xs text-muted">{diagnosis.note}</p>
      )}

      {excluded.length > 0 && (
        <div className="mt-4 border-t border-line pt-3">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex w-full items-center justify-between text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-[5px]"
          >
            <span>제외된 강사 {excluded.length}명 · 사유 보기</span>
            <ChevronDown
              className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
            />
          </button>

          {open && (
            <ul className="mt-3 space-y-1.5">
              {excluded.map(({ tutor, reasons }) => (
                <li
                  key={tutor.id}
                  className="flex items-center justify-between gap-3 rounded-[5px] bg-soft px-3 py-2 text-sm"
                >
                  <span className="text-ink">
                    {tutor.name}
                    <span className="ml-1.5 text-xs text-muted">{tutor.subject}</span>
                  </span>
                  <span className="flex flex-wrap justify-end gap-1">
                    {reasons.map((r) => (
                      <span
                        key={r}
                        className="rounded-[5px] border border-line bg-surface px-1.5 py-0.5 text-xs text-muted"
                      >
                        {r}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
