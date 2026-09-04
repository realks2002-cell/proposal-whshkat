"use client";

import { useMemo, useState } from "react";
import { Boxes, Search, PackagePlus, SlidersHorizontal, History, Download } from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";
import { Panel, Btn, Input, Select, Field, Th, Td, PageHead, Pill, EmptyState, Modal, Toast, Stat } from "@/components/ui";
import { won, num, downloadCSV } from "@/lib/format";
import type { Item } from "@/lib/types";

export default function InventoryPage() {
  const { db, receiveStock, adjustStock } = useStore();
  const { itemMap, lowStock } = useDerived();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [onlyLow, setOnlyLow] = useState(false);
  const [recv, setRecv] = useState<Item | null>(null);
  const [adj, setAdj] = useState<Item | null>(null);
  const [qty, setQty] = useState(0);
  const [ref, setRef] = useState("");
  const [memo, setMemo] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const cats = Array.from(new Set(db.items.map((i) => i.category)));

  const rows = useMemo(() => {
    const k = q.trim().toLowerCase();
    return db.items.filter((i) => {
      if (cat && i.category !== cat) return false;
      if (onlyLow && i.stock >= i.safetyStock) return false;
      if (k && !`${i.code} ${i.name} ${i.spec} ${i.maker} ${i.location}`.toLowerCase().includes(k)) return false;
      return true;
    });
  }, [db.items, q, cat, onlyLow]);

  const stockValue = db.items.reduce((s, i) => s + i.stock * i.cost, 0);
  const logs = db.stockLogs.slice(0, 30);

  function flash(m: string) { setToast(m); setTimeout(() => setToast(null), 2400); }

  function openRecv(i: Item) { setRecv(i); setQty(0); setRef(`PO-${TODAY.replace(/-/g, "").slice(2)}-001`); setMemo(""); }
  function openAdj(i: Item) { setAdj(i); setQty(i.stock); setMemo(""); }

  function doRecv() {
    if (!recv || qty <= 0) return;
    receiveStock(recv.id, qty, ref, memo || `${recv.maker} 입고`);
    flash(`${recv.code} ${num(qty)}${recv.unit} 입고 처리되었습니다`);
    setRecv(null);
  }
  function doAdj() {
    if (!adj || qty < 0) return;
    adjustStock(adj.id, qty, memo || "실사 반영");
    flash(`${adj.code} 재고가 ${num(qty)}${adj.unit}로 조정되었습니다`);
    setAdj(null);
  }

  function exportCSV() {
    downloadCSV(`재고현황_${TODAY}.csv`, [
      ["품번", "품목", "규격", "분류", "제조사", "위치", "단위", "현재고", "안전재고", "과부족", "재고금액"],
      ...rows.map((i) => [i.code, i.name, i.spec, i.category, i.maker, i.location, i.unit, i.stock, i.safetyStock, i.stock - i.safetyStock, i.stock * i.cost]),
    ]);
    flash(`재고 ${rows.length}품목을 엑셀로 내려받았습니다`);
  }

  return (
    <div className="anim-in">
      <PageHead title="재고" sub={`${db.items.length}품목 · 재고자산 ${won(stockValue)}`}
        right={<Btn onClick={exportCSV} disabled={rows.length === 0}><Download className="h-3.5 w-3.5" />엑셀 다운로드</Btn>} />

      <div className="mb-4 grid grid-cols-4 gap-3">
        <Stat label="전체 품목" en="Total SKUs" value={num(db.items.length)} unit="품목" icon={<Boxes className="h-4 w-4" />} gauge={100} hint={`${cats.length}개 분류`} />
        <Stat label="안전재고 미달" en="Below Safety" value={num(lowStock.length)} unit="품목" tone="danger" icon={<SlidersHorizontal className="h-4 w-4" />} gauge={(lowStock.length / db.items.length) * 100} hint="즉시 발주 검토" />
        <Stat label="재고 자산" en="Inventory Value" value={num(Math.round(stockValue / 10000))} unit="만원" tone="success" icon={<PackagePlus className="h-4 w-4" />} gauge={72} hint="원가 기준" />
        <Stat label="이번 달 입출고" en="Movements" value={num(db.stockLogs.filter((l) => l.date.slice(0, 7) === TODAY.slice(0, 7)).length)} unit="건" icon={<History className="h-4 w-4" />} gauge={45} hint="입고·출고·조정 합계" />
      </div>

      <Panel className="mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="품번 · 품명 · 규격 · 제조사 · 위치" className="pl-8" />
          </div>
          <Select value={cat} onChange={(e) => setCat(e.target.value)} className="w-[140px]">
            <option value="">전체 분류</option>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </Select>
          <label className="flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[5px] border border-line px-2.5 text-[12.5px] font-semibold text-muted-strong transition-colors hover:bg-soft">
            <input type="checkbox" checked={onlyLow} onChange={(e) => setOnlyLow(e.target.checked)} className="accent-[#0051D5]" />
            부족 품목만
          </label>
        </div>
      </Panel>

      <Panel title="재고 현황" sub={`${rows.length}품목`} icon={<Boxes className="h-3.5 w-3.5" />} bodyClass="">
        {rows.length === 0 ? (
          <EmptyState text="조건에 맞는 품목이 없습니다" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>품번</Th><Th>품목</Th><Th>규격</Th><Th>분류</Th><Th>위치</Th>
                  <Th className="text-right">현재고</Th><Th className="text-right">안전재고</Th><Th className="text-right">과부족</Th>
                  <Th className="w-28">수준</Th><Th className="text-right">재고금액</Th><Th></Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => {
                  const diff = i.stock - i.safetyStock;
                  const ratio = Math.min(100, Math.round((i.stock / Math.max(1, i.safetyStock)) * 100));
                  const low = diff < 0;
                  return (
                    <tr key={i.id} className={low ? "bg-danger-soft/50" : "transition-colors hover:bg-soft"}>
                      <Td className={`font-mono text-[11.5px] font-semibold ${low ? "text-danger" : "text-ink"}`}>{i.code}</Td>
                      <Td className="font-semibold">{i.name}</Td>
                      <Td className="text-muted">{i.spec}</Td>
                      <Td className="text-muted">{i.category}</Td>
                      <Td className="font-mono text-[11px] text-muted">{i.location}</Td>
                      <Td className={`tnum text-right font-bold ${low ? "text-danger" : ""}`}>{num(i.stock)}</Td>
                      <Td className="tnum text-right text-muted">{num(i.safetyStock)}</Td>
                      <Td className={`tnum text-right font-semibold ${low ? "text-danger" : "text-success"}`}>{diff > 0 ? `+${num(diff)}` : num(diff)}</Td>
                      <Td>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-danger-soft">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${ratio}%` }} />
                        </div>
                      </Td>
                      <Td className="tnum text-right">{num(i.stock * i.cost)}</Td>
                      <Td>
                        <div className="flex gap-1">
                          <Btn size="sm" variant="primary" onClick={() => openRecv(i)}>입고</Btn>
                          <Btn size="sm" onClick={() => openAdj(i)}>조정</Btn>
                        </div>
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Panel className="mt-4" title="입출고 · 조정 이력" sub="최근 30건" icon={<History className="h-3.5 w-3.5" />} bodyClass="">
        {logs.length === 0 ? <EmptyState text="이력이 없습니다" /> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr><Th>일자</Th><Th>구분</Th><Th>품번</Th><Th>품목</Th><Th className="text-right">수량</Th>
                  <Th className="text-right">이전</Th><Th className="text-right">이후</Th><Th>참조</Th><Th>비고</Th><Th>처리자</Th></tr>
              </thead>
              <tbody>
                {logs.map((l) => {
                  const it = itemMap.get(l.itemId);
                  return (
                    <tr key={l.id} className="transition-colors hover:bg-soft">
                      <Td className="text-muted">{l.date}</Td>
                      <Td>
                        <span className={`rounded-[4px] px-1.5 py-[1px] text-[11px] font-semibold ${
                          l.type === "입고" ? "bg-success-soft text-success" : l.type === "출고" ? "bg-primary-soft text-primary" : "bg-accent-soft text-accent"}`}>
                          {l.type}
                        </span>
                      </Td>
                      <Td className="font-mono text-[11px]">{it?.code}</Td>
                      <Td>{it?.name}</Td>
                      <Td className={`tnum text-right font-semibold ${l.qty < 0 ? "text-danger" : "text-success"}`}>{l.qty > 0 ? `+${l.qty}` : l.qty}</Td>
                      <Td className="tnum text-right text-muted">{num(l.before)}</Td>
                      <Td className="tnum text-right font-semibold">{num(l.after)}</Td>
                      <Td className="font-mono text-[11px] text-muted">{l.ref}</Td>
                      <Td className="text-muted">{l.memo}</Td>
                      <Td className="text-muted">{l.user}</Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Modal open={!!recv} onClose={() => setRecv(null)} title={recv ? `입고 등록 · ${recv.code}` : ""}
        footer={<><Btn variant="ghost" onClick={() => setRecv(null)}>취소</Btn><Btn variant="dark" onClick={doRecv} disabled={qty <= 0}>입고 확정</Btn></>}>
        {recv && (
          <div className="space-y-3">
            <div className="rounded-[5px] bg-soft px-3 py-2 text-[12.5px]">
              <span className="font-semibold">{recv.name}</span> <span className="text-muted">{recv.spec} · {recv.maker}</span>
              <span className="tnum float-right">현재고 <b>{num(recv.stock)}</b>{recv.unit}</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="입고 수량"><Input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value) || 0)} className="tnum text-right" /></Field>
              <Field label="발주번호"><Input value={ref} onChange={(e) => setRef(e.target.value)} className="font-mono" /></Field>
              <Field label="입고 후 재고">
                <div className="tnum flex h-[34px] items-center justify-end rounded-[5px] border border-line bg-soft px-2.5 font-bold">{num(recv.stock + qty)}</div>
              </Field>
            </div>
            <Field label="비고"><Input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder={`${recv.maker} 정기 입고`} /></Field>
          </div>
        )}
      </Modal>

      <Modal open={!!adj} onClose={() => setAdj(null)} title={adj ? `재고 조정 · ${adj.code}` : ""}
        footer={<><Btn variant="ghost" onClick={() => setAdj(null)}>취소</Btn><Btn variant="dark" onClick={doAdj} disabled={!adj || qty === adj.stock}>조정 확정</Btn></>}>
        {adj && (
          <div className="space-y-3">
            <div className="rounded-[5px] bg-soft px-3 py-2 text-[12.5px]">
              <span className="font-semibold">{adj.name}</span> <span className="text-muted">{adj.spec}</span>
              <span className="tnum float-right">현재고 <b>{num(adj.stock)}</b>{adj.unit}</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="실사 수량"><Input type="number" min={0} value={qty} onChange={(e) => setQty(Math.max(0, Number(e.target.value) || 0))} className="tnum text-right" /></Field>
              <Field label="증감">
                <div className={`tnum flex h-[34px] items-center justify-end rounded-[5px] border border-line px-2.5 font-bold ${qty - adj.stock < 0 ? "bg-danger-soft text-danger" : "bg-success-soft text-success"}`}>
                  {qty - adj.stock > 0 ? `+${num(qty - adj.stock)}` : num(qty - adj.stock)}
                </div>
              </Field>
              <Field label="안전재고"><div className="tnum flex h-[34px] items-center justify-end rounded-[5px] border border-line bg-soft px-2.5 text-muted">{num(adj.safetyStock)}</div></Field>
            </div>
            <Field label="조정 사유"><Input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="예) 실사 차이 반영 (파손 2EA 폐기)" /></Field>
          </div>
        )}
      </Modal>

      <Toast msg={toast} />
    </div>
  );
}
