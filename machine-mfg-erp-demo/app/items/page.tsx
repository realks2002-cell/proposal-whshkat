"use client";

import { useMemo, useState } from "react";
import { Tags, Search, Grid3x3, BadgeCheck, RotateCcw, Download } from "lucide-react";
import { useStore, TODAY } from "@/lib/store";
import { Panel, Btn, Input, Select, Th, Td, PageHead, EmptyState, Modal, Toast } from "@/components/ui";
import { won, num, downloadCSV } from "@/lib/format";
import type { Item } from "@/lib/types";

export default function ItemsPage() {
  const { db, priceFor, setContractPrice } = useStore();
  const [tab, setTab] = useState<"list" | "matrix">("list");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [target, setTarget] = useState<Item | null>(null);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);

  const cats = Array.from(new Set(db.items.map((i) => i.category)));

  const rows = useMemo(() => {
    const k = q.trim().toLowerCase();
    return db.items.filter((i) => {
      if (cat && i.category !== cat) return false;
      if (k && !`${i.code} ${i.name} ${i.spec} ${i.maker}`.toLowerCase().includes(k)) return false;
      return true;
    });
  }, [db.items, q, cat]);

  const matrixCustomers = db.customers.slice(0, 7);

  function flash(m: string) { setToast(m); setTimeout(() => setToast(null), 2200); }

  function openPrice(i: Item) {
    setTarget(i);
    const d: Record<string, string> = {};
    db.customers.forEach((c) => { d[c.id] = String(priceFor(c.id, i.id).price); });
    setDraft(d);
  }

  function savePrices() {
    if (!target) return;
    let changed = 0;
    db.customers.forEach((c) => {
      const cur = priceFor(c.id, target.id);
      const next = Number(draft[c.id]);
      if (!Number.isFinite(next) || next <= 0) return;
      if (next !== cur.price) { setContractPrice(c.id, target.id, next); changed++; }
    });
    flash(changed ? `${target.code} 단가 ${changed}건이 저장되었습니다` : "변경된 단가가 없습니다");
    setTarget(null);
  }

  function clearContract(customerId: string) {
    if (!target) return;
    setContractPrice(customerId, target.id, null);
    setDraft((p) => ({ ...p, [customerId]: String(Math.round((target.listPrice * ({ A: 0.88, B: 0.94, C: 1 } as const)[db.customers.find((c) => c.id === customerId)!.grade]) / 100) * 100) }));
  }

  function exportMatrix() {
    downloadCSV(`거래처별단가표_${TODAY}.csv`, [
      ["품번", "품목", "규격", "기준단가", ...matrixCustomers.map((c) => c.name)],
      ...rows.map((i) => [i.code, i.name, i.spec, i.listPrice, ...matrixCustomers.map((c) => priceFor(c.id, i.id).price)]),
    ]);
    flash("거래처별 단가표를 엑셀로 내려받았습니다");
  }

  return (
    <div className="anim-in">
      <PageHead title="품목 · 단가" sub={`${db.items.length}품목 · 계약단가 ${db.prices.length}건`}
        right={<Btn onClick={exportMatrix}><Download className="h-3.5 w-3.5" />단가표 다운로드</Btn>} />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex rounded-[5px] border border-line bg-soft p-0.5">
          {([["list", "품목 목록", db.items.length], ["matrix", "거래처별 단가표", db.prices.length]] as const).map(([k, label, n]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${tab === k ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}>
              {k === "list" ? <Tags className="h-3.5 w-3.5" /> : <Grid3x3 className="h-3.5 w-3.5" />}
              {label} <span className="tnum text-muted">({n})</span>
            </button>
          ))}
        </div>
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="품번 · 품명 · 규격 · 제조사" className="pl-8" />
        </div>
        <Select value={cat} onChange={(e) => setCat(e.target.value)} className="w-[140px]">
          <option value="">전체 분류</option>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </Select>
      </div>

      {tab === "list" ? (
        <Panel title="품목 목록" icon={<Tags className="h-3.5 w-3.5" />} sub={`${rows.length}품목`} bodyClass="">
          {rows.length === 0 ? <EmptyState text="조건에 맞는 품목이 없습니다" /> : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <Th>품번</Th><Th>품목</Th><Th>규격</Th><Th>분류</Th><Th>제조사</Th><Th>단위</Th>
                    <Th className="text-right">원가</Th><Th className="text-right">기준단가</Th><Th className="text-right">마진율</Th>
                    <Th className="text-right">계약단가</Th><Th className="text-right">재고</Th><Th></Th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((i) => {
                    const margin = Math.round(((i.listPrice - i.cost) / i.listPrice) * 100);
                    const contracts = db.prices.filter((p) => p.itemId === i.id).length;
                    return (
                      <tr key={i.id} className="transition-colors hover:bg-soft">
                        <Td className="font-mono text-[11.5px] font-semibold">{i.code}</Td>
                        <Td className="font-semibold">{i.name}</Td>
                        <Td className="text-muted">{i.spec}</Td>
                        <Td className="text-muted">{i.category}</Td>
                        <Td className="text-muted">{i.maker}</Td>
                        <Td className="text-muted">{i.unit}</Td>
                        <Td className="tnum text-right text-muted">{num(i.cost)}</Td>
                        <Td className="tnum text-right font-semibold">{num(i.listPrice)}</Td>
                        <Td className="tnum text-right text-success">{margin}%</Td>
                        <Td className="text-right">
                          {contracts > 0
                            ? <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-primary-soft px-1.5 text-[11px] font-bold text-primary"><BadgeCheck className="h-3 w-3" />{contracts}곳</span>
                            : <span className="text-[11px] text-muted">—</span>}
                        </Td>
                        <Td className={`tnum text-right ${i.stock < i.safetyStock ? "font-bold text-danger" : ""}`}>{num(i.stock)}</Td>
                        <Td><Btn size="sm" onClick={() => openPrice(i)}>단가 관리</Btn></Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      ) : (
        <Panel title="거래처별 단가표" sub="같은 품목도 거래처마다 단가가 다릅니다 · 파란 값은 개별 계약단가" icon={<Grid3x3 className="h-3.5 w-3.5" />} bodyClass="">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th className="sticky left-0 z-10 bg-soft">품번</Th><Th>품목</Th><Th className="text-right">기준단가</Th>
                  {matrixCustomers.map((c) => (
                    <Th key={c.id} className="text-right">
                      <div>{c.name}</div>
                      <div className="font-normal normal-case text-[10px] text-muted">{c.grade}등급</div>
                    </Th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => (
                  <tr key={i.id} className="transition-colors hover:bg-soft">
                    <Td className="sticky left-0 z-10 bg-surface font-mono text-[11.5px] font-semibold">{i.code}</Td>
                    <Td className="font-semibold">{i.name} <span className="font-normal text-muted">{i.spec}</span></Td>
                    <Td className="tnum text-right text-muted">{num(i.listPrice)}</Td>
                    {matrixCustomers.map((c) => {
                      const p = priceFor(c.id, i.id);
                      return (
                        <Td key={c.id} className={`tnum text-right ${p.contract ? "bg-primary-soft/60 font-bold text-primary" : ""}`}>
                          {num(p.price)}
                        </Td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      <Modal open={!!target} onClose={() => setTarget(null)} title={target ? `단가 관리 · ${target.code} ${target.name}` : ""} width="max-w-2xl"
        footer={<><Btn variant="ghost" onClick={() => setTarget(null)}>취소</Btn><Btn variant="dark" onClick={savePrices}>단가 저장</Btn></>}>
        {target && (
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-3 rounded-[5px] bg-soft p-3 text-[12px]">
              {[["규격", target.spec], ["제조사", target.maker], ["원가", won(target.cost)], ["기준단가", won(target.listPrice)]].map(([k, v]) => (
                <div key={k}><div className="text-[10.5px] text-muted">{k}</div><div className="font-semibold">{v}</div></div>
              ))}
            </div>
            <div className="max-h-[380px] overflow-y-auto rounded-[5px] border border-line">
              <table className="w-full">
                <thead className="sticky top-0"><tr><Th>거래처</Th><Th>등급</Th><Th className="text-right">기준 대비</Th><Th className="text-right">적용 단가</Th><Th>구분</Th><Th></Th></tr></thead>
                <tbody>
                  {db.customers.map((c) => {
                    const cur = priceFor(c.id, target.id);
                    const v = Number(draft[c.id] ?? cur.price);
                    const rate = Math.round(((v - target.listPrice) / target.listPrice) * 100);
                    return (
                      <tr key={c.id}>
                        <Td className="font-semibold">{c.name}</Td>
                        <Td className="text-muted">{c.grade}</Td>
                        <Td className={`tnum text-right ${rate < 0 ? "text-primary" : "text-muted"}`}>{rate > 0 ? `+${rate}` : rate}%</Td>
                        <Td className="text-right">
                          <Input type="number" step={100} value={draft[c.id] ?? ""} onChange={(e) => setDraft((p) => ({ ...p, [c.id]: e.target.value }))}
                            className="tnum h-[30px] w-32 text-right text-[12px]" />
                        </Td>
                        <Td>
                          {cur.contract
                            ? <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-primary-soft px-1.5 text-[11px] font-bold text-primary"><BadgeCheck className="h-3 w-3" />계약</span>
                            : <span className="text-[11px] text-muted">등급 단가</span>}
                        </Td>
                        <Td>
                          <button onClick={() => clearContract(c.id)} disabled={!cur.contract}
                            className="rounded-[5px] p-1 text-muted transition-colors hover:bg-soft hover:text-ink disabled:opacity-30" aria-label="계약단가 해제">
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        </Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Modal>

      <Toast msg={toast} />
    </div>
  );
}
