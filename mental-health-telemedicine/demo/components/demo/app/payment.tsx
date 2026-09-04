"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { CreditCard, Loader2, CheckCircle2 } from "lucide-react";
import { CARDS, DOCTORS } from "@/lib/demo/data";
import { AppBar } from "./phone";
import { Button } from "@/components/demo/ui";
import { won, korDate } from "@/lib/demo/util";
import type { Draft } from "@/lib/demo/nav";

export function PaymentScreen({
  draft, setDraft, onBack, onPaid,
}: { draft: Draft; setDraft: (d: Draft) => void; onBack: () => void; onPaid: () => void }) {
  const d = DOCTORS.find((x) => x.id === draft.doctorId)!;
  const fee = draft.type === "초진" ? d.firstFee : d.followFee;
  const [state, setState] = useState<"idle" | "loading">("idle");

  return (
    <div>
      <AppBar title="결제" onBack={onBack} />

      <div className="px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-primary" />
          <div className="h-1.5 flex-1 rounded-full bg-primary" />
          <div className="h-1.5 flex-1 rounded-full bg-primary" />
        </div>
      </div>

      <section className="px-4 py-4">
        <div className="rounded-[14px] border border-line p-3">
          <p className="text-[15px] font-bold">{d.name} · {d.hospital}</p>
          <div className="mt-2 space-y-1.5 text-[13px]">
            <Line label="유형" value={`${draft.type} · ${draft.type === "초진" ? 30 : 15}분`} />
            <Line label="일시" value={`${korDate(draft.date)} ${draft.time}`} />
            <Line label="문진" value={`증상 ${draft.symptoms.length}개 · ${draft.meds}`} />
          </div>
        </div>
      </section>

      <section className="border-t border-line px-4 py-4">
        <h2 className="mb-2.5 text-[15px] font-bold tracking-tight">결제 수단</h2>
        <div className="space-y-1.5">
          {CARDS.map((c) => (
            <button
              key={c.id}
              onClick={() => setDraft({ ...draft, cardId: c.id })}
              className={clsx(
                "press flex w-full items-center gap-3 rounded-[12px] border px-3 py-3 text-left",
                draft.cardId === c.id ? "border-primary bg-primary-soft" : "border-line bg-surface hover:border-primary",
              )}
            >
              <CreditCard className={clsx("h-5 w-5", draft.cardId === c.id ? "text-primary" : "text-muted")} />
              <span className="flex-1">
                <span className="block text-[14px] font-semibold">{c.brand} {c.label}</span>
                <span className="block text-[12px] text-muted">**** **** **** {c.last4}</span>
              </span>
              <span
                className={clsx(
                  "flex h-4 w-4 items-center justify-center rounded-full border",
                  draft.cardId === c.id ? "border-primary bg-primary" : "border-line",
                )}
              >
                {draft.cardId === c.id && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="border-t border-line px-4 py-4">
        <div className="space-y-1.5 text-[13px]">
          <Line label={`상담료 (${draft.type} ${draft.type === "초진" ? 30 : 15}분)`} value={won(fee)} />
          <Line label="플랫폼 이용료" value="0원" />
          <div className="h-px bg-line" />
          <div className="flex items-center justify-between pt-1">
            <span className="text-[14px] font-semibold">총 결제 금액</span>
            <span className="text-[20px] font-bold tracking-tight text-primary">{won(fee)}</span>
          </div>
        </div>
      </section>

      <div className="sticky bottom-0 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur">
        <Button
          size="lg"
          full
          disabled={state === "loading"}
          onClick={() => {
            setState("loading");
            window.setTimeout(onPaid, 900);
          }}
        >
          {state === "loading" ? (
            <><Loader2 className="h-4 w-4 animate-spin" />승인 요청 중</>
          ) : (
            <><CheckCircle2 className="h-4 w-4" />{won(fee)} 결제하기</>
          )}
        </Button>
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
