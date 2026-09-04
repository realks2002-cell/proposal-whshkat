"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Check } from "lucide-react";
import { SYMPTOMS, CURRENT_MEDS } from "@/lib/demo/data";
import { AppBar } from "./phone";
import { Button, inputCls } from "@/components/demo/ui";
import type { Draft } from "@/lib/demo/nav";

export function IntakeScreen({
  draft, setDraft, onBack, onNext,
}: { draft: Draft; setDraft: (d: Draft) => void; onBack: () => void; onNext: () => void }) {
  const [custom, setCustom] = useState("");
  const usingCustom = draft.meds === "직접 입력";

  const toggle = (s: string) =>
    setDraft({
      ...draft,
      symptoms: draft.symptoms.includes(s) ? draft.symptoms.filter((x) => x !== s) : [...draft.symptoms, s],
    });

  const valid = draft.symptoms.length > 0 && draft.concern.trim().length >= 5 && (!usingCustom || custom.trim().length > 0);

  return (
    <div>
      <AppBar title="사전 문진" onBack={onBack} />

      <div className="px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-primary" />
          <div className="h-1.5 flex-1 rounded-full bg-primary" />
          <div className="h-1.5 flex-1 rounded-full bg-soft" />
        </div>
      </div>

      <section className="px-4 py-4">
        <h2 className="text-[15px] font-bold tracking-tight">요즘 겪고 있는 것</h2>
        <p className="mt-0.5 text-[12px] text-muted">해당하는 것을 모두 선택해 주세요</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SYMPTOMS.map((s) => {
            const on = draft.symptoms.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggle(s)}
                className={clsx(
                  "press rounded-full border px-3 py-1.5 text-[13px] font-semibold",
                  on ? "border-primary bg-primary text-white" : "border-line bg-surface text-muted hover:border-primary hover:text-primary",
                )}
              >
                {on && <Check className="mr-1 inline h-3.5 w-3.5" />}
                {s}
              </button>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line px-4 py-4">
        <h2 className="text-[15px] font-bold tracking-tight">복용 중인 약</h2>
        <div className="mt-3 space-y-1.5">
          {CURRENT_MEDS.map((m) => (
            <button
              key={m}
              onClick={() => setDraft({ ...draft, meds: m })}
              className={clsx(
                "press flex w-full items-center gap-2.5 rounded-[12px] border px-3 py-2.5 text-left text-[13px] font-semibold",
                draft.meds === m ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface text-ink hover:border-primary",
              )}
            >
              <span
                className={clsx(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                  draft.meds === m ? "border-primary bg-primary" : "border-line",
                )}
              >
                {draft.meds === m && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
              {m}
            </button>
          ))}
        </div>
        {usingCustom && (
          <input
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="약 이름과 용량을 적어주세요"
            className={clsx(inputCls, "mt-2")}
          />
        )}
      </section>

      <section className="border-t border-line px-4 py-4">
        <h2 className="text-[15px] font-bold tracking-tight">상담받고 싶은 내용</h2>
        <p className="mt-0.5 text-[12px] text-muted">적어주신 내용은 상담 전에 의사에게 전달됩니다</p>
        <textarea
          value={draft.concern}
          onChange={(e) => setDraft({ ...draft, concern: e.target.value })}
          rows={5}
          placeholder="언제부터, 어떤 상황에서 힘든지 편하게 적어주세요."
          className={clsx(inputCls, "mt-3 resize-none leading-relaxed")}
        />
        <p className="mt-1 text-right text-[12px] text-muted">{draft.concern.length}자</p>
      </section>

      <div className="sticky bottom-0 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur">
        <Button
          size="lg"
          full
          disabled={!valid}
          onClick={() => {
            if (usingCustom) setDraft({ ...draft, meds: custom.trim() });
            onNext();
          }}
        >
          결제하기
        </Button>
      </div>
    </div>
  );
}
