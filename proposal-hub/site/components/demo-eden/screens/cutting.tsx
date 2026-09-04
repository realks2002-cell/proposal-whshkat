"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, Zap, TrendingUp } from "lucide-react";
import {
  DEFAULT_PIECES,
  DEFAULT_STOCK,
  DEFAULT_KERF,
  optimizeCutting,
  naiveCutting,
  fmtWon,
  fmtMm,
  C,
  type CutPiece,
  type StockOption,
  type BarLayout,
} from "@/lib/demo-eden/data";
import { Card, SectionTitle, PageHeader, Field, Input, Button, Badge } from "../ui";
import { cn } from "@/lib/utils";

const PALETTE = [C.primary, C.dark, C.sky, C.emerald, C.amber, C.accent, C.slate];

export default function Cutting() {
  const [pieces, setPieces] = useState<CutPiece[]>(DEFAULT_PIECES);
  const [stock, setStock] = useState<StockOption[]>(DEFAULT_STOCK);
  const [kerf, setKerf] = useState(DEFAULT_KERF);
  const [nonce, setNonce] = useState(0); // 재계산 트리거(시각적)

  const enabledStock = stock.filter((s) => s.pricePerBar > 0);
  const colorMap = useMemo(() => {
    const m: Record<string, string> = {};
    pieces.forEach((p, i) => (m[p.label] = PALETTE[i % PALETTE.length]));
    return m;
  }, [pieces]);

  const opt = useMemo(
    () => optimizeCutting(pieces, enabledStock, kerf),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pieces, stock, kerf, nonce],
  );
  const naive = useMemo(
    () => naiveCutting(pieces, enabledStock),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pieces, stock, nonce],
  );

  const barsSaved = naive.barsUsed - opt.barsUsed;
  const costSaved = naive.materialCost - opt.materialCost;
  const yieldGain = opt.yieldPct - naive.yieldPct;

  const totalPieces = pieces.reduce((s, p) => s + p.qty, 0);

  const updatePiece = (id: string, patch: Partial<CutPiece>) =>
    setPieces((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const removePiece = (id: string) => setPieces((ps) => ps.filter((p) => p.id !== id));
  const addPiece = () =>
    setPieces((ps) => [...ps, { id: `n${Date.now()}`, label: `부재 ${ps.length + 1}`, length: 3000, qty: 4 }]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="BH Cutting Plan · 절단 최적화(네스팅)"
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* 입력 */}
        <Card className="lg:col-span-2">
          <SectionTitle right={<span className="text-[11px] text-muted">총 {totalPieces}개</span>}>절단 부재 (BH 전개)</SectionTitle>
          <div className="space-y-2">
            <div className="grid grid-cols-[1fr_72px_52px_28px] gap-2 px-1 text-[10px] font-semibold text-muted">
              <span>부재명</span><span className="text-right">길이(mm)</span><span className="text-right">수량</span><span />
            </div>
            {pieces.map((p, i) => (
              <div key={p.id} className="grid grid-cols-[1fr_72px_52px_28px] items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 shrink-0 rounded-[2px]" style={{ backgroundColor: colorMap[p.label] ?? PALETTE[i % PALETTE.length] }} />
                  <Input value={p.label} onChange={(e) => updatePiece(p.id, { label: e.target.value })} className="h-8 px-2 text-[12px]" />
                </div>
                <Input type="number" value={p.length} onChange={(e) => updatePiece(p.id, { length: +e.target.value })} className="h-8 px-2 text-right text-[12px] tabular-nums" />
                <Input type="number" value={p.qty} onChange={(e) => updatePiece(p.id, { qty: +e.target.value })} className="h-8 px-2 text-right text-[12px] tabular-nums" />
                <button onClick={() => removePiece(p.id)} className="flex h-8 w-7 items-center justify-center rounded-[5px] text-muted hover:bg-rose-50 hover:text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full" onClick={addPiece}><Plus className="h-3.5 w-3.5" />부재 추가</Button>
          </div>

          <div className="mt-4">
            <SectionTitle>구매 가능 원자재 (정척)</SectionTitle>
            <div className="space-y-2">
              {stock.map((s, i) => (
                <div key={s.length} className="flex items-center gap-2 rounded-[5px] border border-line bg-[#F5F5F5] px-3 py-1.5">
                  <span className="text-[12px] font-semibold text-ink">{fmtMm(s.length)}</span>
                  <span className="ml-auto text-[11px] text-muted">본당</span>
                  <input
                    type="number"
                    value={s.pricePerBar}
                    onChange={(e) => setStock((st) => st.map((x, j) => (j === i ? { ...x, pricePerBar: +e.target.value } : x)))}
                    className="w-24 rounded-[4px] border border-line bg-white px-2 py-1 text-right text-[12px] tabular-nums text-ink"
                  />
                  <span className="text-[11px] text-muted">원</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Field label="톱 손실 kerf (mm)"><Input type="number" value={kerf} onChange={(e) => setKerf(+e.target.value)} className="h-8 w-20" /></Field>
              <Button className="ml-auto mt-5" onClick={() => setNonce((n) => n + 1)}><Zap className="h-4 w-4" />최적 절단안 계산</Button>
            </div>
          </div>
        </Card>

        {/* 결과 */}
        <div className="space-y-4 lg:col-span-3">
          {/* 비교 KPI */}
          <div className="grid grid-cols-3 gap-3">
            <CompareCard title="수율" naive={`${naive.yieldPct.toFixed(1)}%`} opt={`${opt.yieldPct.toFixed(1)}%`} gain={`+${yieldGain.toFixed(1)}%p`} good />
            <CompareCard title="투입 원자재" naive={`${naive.barsUsed}본`} opt={`${opt.barsUsed}본`} gain={`-${barsSaved}본`} good={barsSaved > 0} />
            <CompareCard title="원자재 비용" naive={fmtWon(naive.materialCost)} opt={fmtWon(opt.materialCost)} gain={`-${fmtWon(costSaved)}`} good={costSaved > 0} small />
          </div>

          <Card>
            <SectionTitle
              right={
                <span className="flex items-center gap-2 text-[11px]">
                  <span className="flex items-center gap-1 text-emerald-600"><TrendingUp className="h-3.5 w-3.5" />수율 {opt.yieldPct.toFixed(1)}%</span>
                  <span className="text-muted">잔재 {fmtMm(opt.totalScrap)}</span>
                </span>
              }
            >
              최적 절단 배치도 · 원자재 {opt.barsUsed}본
            </SectionTitle>
            <div className="space-y-2.5">
              {opt.bars.map((bar, i) => (
                <BarRow key={i} idx={i + 1} bar={bar} colorMap={colorMap} kerf={kerf} />
              ))}
            </div>
            {/* 범례 */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line pt-3">
              {pieces.map((p, i) => (
                <span key={p.id} className="flex items-center gap-1.5 text-[11px] text-muted">
                  <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: colorMap[p.label] ?? PALETTE[i % PALETTE.length] }} />
                  {p.label} ({fmtMm(p.length)})
                </span>
              ))}
              <span className="flex items-center gap-1.5 text-[11px] text-muted">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#E2E8F0]" /> 잔재(스크랩)
              </span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function CompareCard({ title, naive, opt, gain, good, small }: { title: string; naive: string; opt: string; gain: string; good?: boolean; small?: boolean }) {
  return (
    <div className="rounded-[6px] border border-line bg-surface p-3 shadow-[0_1px_2px_rgba(9,20,19,0.04)]">
      <p className="text-[11px] font-medium text-muted">{title}</p>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className={cn("font-bold tabular-nums text-ink", small ? "text-[15px]" : "text-[22px]")}>{opt}</span>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span className="text-[10px] text-muted line-through">{naive}</span>
        <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-bold", good ? "bg-emerald-50 text-emerald-700" : "bg-[#F5F5F5] text-muted")}>{gain}</span>
      </div>
    </div>
  );
}

function BarRow({ idx, bar, colorMap, kerf }: { idx: number; bar: BarLayout; colorMap: Record<string, string>; kerf: number }) {
  const yieldPct = (bar.used / bar.stockLength) * 100;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[10px] text-muted">
        <span className="font-semibold text-ink">원자재 #{idx} · {fmtMm(bar.stockLength)}</span>
        <span>수율 {yieldPct.toFixed(0)}% · 잔재 {fmtMm(bar.scrap)}</span>
      </div>
      <div className="flex h-8 w-full overflow-hidden rounded-[4px] border border-line bg-[#E2E8F0]">
        {bar.cuts.map((c, i) => (
          <div
            key={i}
            className="flex items-center justify-center border-r border-white/40 text-[9px] font-semibold text-white transition-all"
            style={{ width: `${(c.length / bar.stockLength) * 100}%`, backgroundColor: colorMap[c.label] ?? "#64748B" }}
            title={`${c.label} ${fmtMm(c.length)}`}
          >
            {(c.length / bar.stockLength) * 100 > 10 ? fmtMm(c.length) : ""}
          </div>
        ))}
        <div className="flex items-center justify-center text-[9px] text-slate-500" style={{ width: `${(bar.scrap / bar.stockLength) * 100}%` }}>
          {(bar.scrap / bar.stockLength) * 100 > 8 ? "잔재" : ""}
        </div>
      </div>
    </div>
  );
}
