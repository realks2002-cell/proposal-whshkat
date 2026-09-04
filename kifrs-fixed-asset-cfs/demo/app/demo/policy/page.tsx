"use client";

import { useState } from "react";
import { CORPS, CLASS_LABEL, type AssetClass } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { Panel, Badge, Button, Th, Td, Field } from "@/components/demo/ui";
import { clsx } from "clsx";
import { Info } from "lucide-react";

const CLASSES: AssetClass[] = ["building", "machinery", "vehicle", "fixture", "software", "rights"];

export default function Policy() {
  const { t, notify } = useDemo();
  const [sel, setSel] = useState(CORPS[0].code);
  const [draft, setDraft] = useState(() => Object.fromEntries(CORPS.map((c) => [c.code, { life: { ...c.usefulLife }, residual: c.residualRate, rule: c.startRule, from: "2026-01" }])) as Record<string, { life: Record<AssetClass, number>; residual: number; rule: "acq" | "next"; from: string }>);
  const c = CORPS.find((x) => x.code === sel)!;
  const d = draft[sel];

  const set = (patch: Partial<typeof d>) => setDraft((s) => ({ ...s, [sel]: { ...s[sel], ...patch } }));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold tracking-tight">{t("policy")}</h1>
        <p className="mt-0.5 text-[12px] text-muted">법인마다 정책이 다릅니다. 프로그램이 아니라 이 화면의 값이 상각 계산을 결정합니다.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <Panel title="법인" desc="14개" bodyClass="p-2">
          <div className="max-h-[560px] space-y-0.5 overflow-y-auto">
            {CORPS.map((x) => (
              <button key={x.code} onClick={() => setSel(x.code)}
                className={clsx("press flex w-full items-center gap-2 rounded-[5px] px-2.5 py-2 text-left text-[12px] transition-colors",
                  sel === x.code ? "bg-line font-semibold text-ink" : "text-muted-strong hover:bg-page hover:text-ink")}>
                <span className="w-[46px] shrink-0 font-mono text-[11px]">{x.code}</span>
                <span className="flex-1 truncate">{x.name}</span>
                <span className="rounded-[3px] border border-line px-1 text-[9px] font-semibold text-muted">{x.ccy}</span>
              </button>
            ))}
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel title={`${c.code} · ${c.name}`} desc={`통화 ${c.ccy} · 회계연도 종료 ${c.fyEnd}`} bodyClass="p-4"
            right={<Button size="sm" onClick={() => notify(`${c.code} 회계정책 저장 — ${d.from}부터 적용됩니다`)}>저장</Button>}>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="잔존가액률" hint="취득가액 대비">
                <div className="flex items-center gap-2">
                  <input type="number" step="1" min="0" max="20" value={Math.round(d.residual * 100)}
                    onChange={(e) => set({ residual: Number(e.target.value) / 100 })}
                    className="h-9 w-full rounded-[5px] border border-line bg-surface px-3 text-[13px] tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
                  <span className="text-[12px] text-muted">%</span>
                </div>
              </Field>
              <Field label="상각 개시 시점" hint="이 규칙 하나가 전 기간의 숫자를 바꿉니다">
                <div className="flex gap-1.5">
                  {([["acq", "취득월부터"], ["next", "취득 익월부터"]] as const).map(([v, l]) => (
                    <button key={v} onClick={() => set({ rule: v })}
                      className={clsx("press flex-1 rounded-[5px] border px-2 py-2 text-[12px] font-semibold transition-colors",
                        d.rule === v ? "border-primary bg-primary-soft text-primary" : "border-line text-muted-strong hover:bg-page")}>
                      {l}
                    </button>
                  ))}
                </div>
              </Field>
              <Field label="적용 시작 기간" hint="마감된 과거에는 소급되지 않습니다">
                <input value={d.from} onChange={(e) => set({ from: e.target.value })}
                  className="h-9 w-full rounded-[5px] border border-line bg-surface px-3 text-[13px] tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
              </Field>
            </div>
          </Panel>

          <Panel title="자산분류별 내용연수" desc="정액법 · 연 단위" bodyClass="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse">
                <thead><tr><Th>자산분류</Th><Th align="center">내용연수 (년)</Th><Th align="right">월 상각률</Th><Th>비고</Th></tr></thead>
                <tbody>
                  {CLASSES.map((cl) => (
                    <tr key={cl} className="border-b border-line last:border-0">
                      <Td className="font-medium text-ink">{CLASS_LABEL[cl]}</Td>
                      <Td align="center">
                        <input type="number" min="1" max="60" value={d.life[cl]}
                          onChange={(e) => set({ life: { ...d.life, [cl]: Number(e.target.value) } })}
                          className="h-8 w-20 rounded-[5px] border border-line bg-surface px-2 text-center text-[12px] tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
                      </Td>
                      <Td align="right">{(100 / (d.life[cl] * 12)).toFixed(3)}%</Td>
                      <Td className="text-muted">{d.life[cl] !== c.usefulLife[cl] ? <Badge tone="warning">변경됨</Badge> : "–"}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <div className="flex items-start gap-2.5 rounded-[5px] border border-line bg-surface px-4 py-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="text-[12px] leading-relaxed text-muted-strong">
              정액법 월 상각액 = <b className="text-ink">(취득가액 − 잔존가액) ÷ 내용연수 ÷ 12</b>이며, 나누어떨어지지 않는 원 단위 단수는
              <b className="text-ink"> 마지막 달에 정리</b>해 누계 상각액이 (취득가액 − 잔존가액)과 정확히 일치하도록 처리합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
