"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Check, X } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Badge, Button, Card, Stepper } from "@/components/demo/ui";
import { GOODS } from "@/lib/demo/data";
import { won } from "@/lib/demo/format";
import { useDemo } from "@/lib/demo/store";

export default function EstimatePage() {
  const { estimate, setEstimate } = useDemo();
  const [sheetOpen, setSheetOpen] = useState(false);

  const pick = (catId: string, optId: string | null) =>
    setEstimate({ ...estimate, selection: { ...estimate.selection, [catId]: optId } });

  const setQty = (catId: string, q: number) => setEstimate({ ...estimate, qty: { ...estimate.qty, [catId]: q } });

  const lines = useMemo(() => {
    return GOODS.flatMap((cat) => {
      const optId = estimate.selection[cat.id];
      if (!optId) return [];
      const opt = cat.options.find((o) => o.id === optId);
      if (!opt) return [];
      const q = cat.qty ? (estimate.qty[cat.id] ?? cat.qty.min) : 1;
      return [{ catId: cat.id, catName: cat.name, name: opt.name, unit: opt.price, qty: q, amount: opt.price * q }];
    });
  }, [estimate]);

  const total = lines.reduce((s, l) => s + l.amount, 0);
  const missing = GOODS.filter((c) => c.required && !estimate.selection[c.id]).map((c) => c.name);

  return (
    <Page title="용품 견적" wide>
      <div className="mb-6">
        <h2 className="text-[22px] font-semibold sm:text-[25px]">장례용품 견적</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        <div className="space-y-6">
          {GOODS.map((cat) => {
            const sel = estimate.selection[cat.id];
            return (
              <section key={cat.id}>
                <div className="mb-3 flex items-center gap-2">
                  <h3 className="text-[17px] font-semibold">{cat.name}</h3>
                  {cat.required ? <Badge tone="accent">필수</Badge> : <Badge tone="neutral">선택</Badge>}
                  <span className="text-[13px] text-muted">{cat.unit}</span>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {cat.options.map((o) => {
                    const active = sel === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => pick(cat.id, active && !cat.required ? null : o.id)}
                        className={clsx(
                          "rounded-[12px] border bg-surface p-4 text-left transition-colors duration-150",
                          active ? "border-primary ring-1 ring-primary" : "border-line hover:border-line-strong"
                        )}
                      >
                        <span className="flex items-start justify-between gap-2">
                          <span className="text-[15px] font-semibold">{o.name}</span>
                          {active && <Check size={16} className="mt-1 shrink-0 text-primary" />}
                        </span>
                        <span className="mt-1 block text-[13px] text-muted">{o.desc}</span>
                        <span className="num mt-3 block text-[16px] font-semibold">{won(o.price)}</span>
                      </button>
                    );
                  })}
                </div>

                {cat.qty && sel && (
                  <div className="mt-3 flex items-center justify-between rounded-[8px] border border-line bg-surface px-4 py-3">
                    <span className="text-[14px] text-ink-soft">{cat.qty.label}</span>
                    <Stepper
                      value={estimate.qty[cat.id] ?? cat.qty.min}
                      onChange={(v) => setQty(cat.id, v)}
                      min={cat.qty.min}
                      max={cat.qty.max}
                    />
                  </div>
                )}

                {!cat.required && (
                  <button
                    type="button"
                    onClick={() => pick(cat.id, null)}
                    className={clsx(
                      "mt-2 text-[13px] font-medium transition-colors duration-150",
                      sel ? "text-muted hover:text-ink-soft" : "text-primary"
                    )}
                  >
                    선택 안 함
                  </button>
                )}
              </section>
            );
          })}
        </div>

        <div className="hidden lg:sticky lg:top-[74px] lg:block">
          <Sheet lines={lines} total={total} missing={missing} />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[64px] z-20 border-t border-line bg-surface/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-[1120px] items-center gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="text-[13px] text-muted">
              {lines.length}개 항목{missing.length > 0 && ` · ${missing[0]} 미선택`}
            </p>
            <p className="num text-[19px] font-semibold">{won(total)}</p>
          </div>
          <Button size="lg" onClick={() => setSheetOpen(true)} className="w-[140px] sm:w-[180px]">
            견적서 보기
          </Button>
        </div>
      </div>

      {sheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-ink/45 lg:hidden" onClick={() => setSheetOpen(false)}>
          <div className="sheet-up max-h-[86vh] w-full overflow-y-auto rounded-t-[16px] bg-surface" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="text-[17px] font-semibold">견적서</span>
              <button onClick={() => setSheetOpen(false)} className="text-muted" aria-label="닫기">
                <X size={22} />
              </button>
            </div>
            <div className="p-5 pb-10">
              <Sheet lines={lines} total={total} missing={missing} bare />
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}

type Line = { catId: string; catName: string; name: string; unit: number; qty: number; amount: number };

function Sheet({ lines, total, missing, bare }: { lines: Line[]; total: number; missing: string[]; bare?: boolean }) {
  const body = (
    <>
      {!bare && <h3 className="mb-4 text-[17px] font-semibold">견적서</h3>}

      {lines.length === 0 ? (
        <p className="py-8 text-center text-[14px] text-muted">품목을 선택하면 금액이 표시됩니다.</p>
      ) : (
        <ul className="space-y-3">
          {lines.map((l) => (
            <li key={l.catId} className="flex items-start justify-between gap-3 text-[14px]">
              <span className="min-w-0">
                <span className="block text-[12px] text-muted">{l.catName}</span>
                <span className="block truncate font-medium">
                  {l.name}
                  {l.qty > 1 && <span className="num text-muted"> × {l.qty}</span>}
                </span>
              </span>
              <span className="num shrink-0 font-medium">{won(l.amount)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 border-t border-line pt-4">
        <div className="flex items-baseline justify-between">
          <span className="text-[15px] font-semibold">합계</span>
          <span className="num text-[22px] font-semibold">{won(total)}</span>
        </div>
        {missing.length > 0 && <p className="mt-2 text-[13px] text-warn">{missing.join(" · ")} 미선택</p>}
      </div>

      <Button size="lg" className="mt-5 w-full" disabled={missing.length > 0}>
        견적서 저장하기
      </Button>
      <Button variant="outline" size="md" className="mt-2 w-full">
        상담원 연결
      </Button>
    </>
  );

  return bare ? <div>{body}</div> : <Card className="p-5">{body}</Card>;
}
