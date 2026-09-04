"use client";

import { useState } from "react";
import { Truck, PackageCheck, ArrowRight, Search } from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";
import { Panel, Btn, Input, Select, Field, Th, Td, PageHead, Pill, EmptyState, Modal, Toast } from "@/components/ui";
import { won, num, orderTotals } from "@/lib/format";
import type { Order } from "@/lib/types";

const COURIERS = ["대한통운", "로젠택배", "한진택배", "우체국택배", "직접배송"];

export default function ShippingPage() {
  const { db, shipOrder } = useStore();
  const { custMap, itemMap } = useDerived();
  const [target, setTarget] = useState<Order | null>(null);
  const [courier, setCourier] = useState("대한통운");
  const [invoiceNo, setInvoiceNo] = useState("");
  const [receiver, setReceiver] = useState("");
  const [shippedAt, setShippedAt] = useState(TODAY);
  const [toast, setToast] = useState<string | null>(null);
  const [q, setQ] = useState("");

  const pending = db.orders.filter((o) => o.status !== "출고완료");
  const shipped = db.orders
    .filter((o) => o.status === "출고완료" && o.shipping)
    .filter((o) => {
      const k = q.trim().toLowerCase();
      if (!k) return true;
      const c = custMap.get(o.customerId);
      return `${o.orderNo} ${c?.name} ${o.shipping?.invoiceNo} ${o.shipping?.courier}`.toLowerCase().includes(k);
    })
    .slice(0, 40);

  function open(o: Order) {
    setTarget(o);
    setCourier("대한통운");
    setInvoiceNo(String(600000000000 + Math.floor(Math.random() * 99999999999)));
    setReceiver(custMap.get(o.customerId)?.manager ?? "");
    setShippedAt(TODAY);
  }

  function confirm() {
    if (!target || !invoiceNo.trim()) return;
    shipOrder(target.id, { courier, invoiceNo: invoiceNo.trim(), receiver, shippedAt });
    setToast(`${target.orderNo} 출고 완료 · 재고가 차감되었습니다`);
    setTarget(null);
    setTimeout(() => setToast(null), 2600);
  }

  return (
    <div className="anim-in">
      <PageHead title="출고 · 발송" sub={`출고 대기 ${pending.length}건 · 출고 처리 시 재고가 자동 차감됩니다`} />

      <div className="grid grid-cols-[1.55fr_1fr] items-start gap-4">
        <Panel title="출고 대기" sub="접수 · 출고대기 상태의 주문" icon={<Truck className="h-3.5 w-3.5" />} bodyClass="">
          {pending.length === 0 ? (
            <EmptyState text="출고할 주문이 없습니다" sub="접수된 주문이 모두 출고 완료되었습니다" />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <Th>주문번호</Th><Th>주문일</Th><Th>거래처</Th><Th>품목</Th>
                    <Th className="text-right">수량</Th><Th className="text-right">합계</Th><Th>상태</Th><Th>재고</Th><Th></Th>
                  </tr>
                </thead>
                <tbody>
                  {pending.map((o) => {
                    const t = orderTotals(o.lines, o.discount);
                    const shortLines = o.lines.filter((l) => (itemMap.get(l.itemId)?.stock ?? 0) < l.qty);
                    return (
                      <tr key={o.id} className={shortLines.length ? "bg-danger-soft/50" : "transition-colors hover:bg-soft"}>
                        <Td className="font-mono text-[11.5px] font-semibold text-primary">{o.orderNo}</Td>
                        <Td className="text-muted">{o.orderDate}</Td>
                        <Td className="font-semibold">{custMap.get(o.customerId)?.name}</Td>
                        <Td>{itemMap.get(o.lines[0]?.itemId)?.name}{o.lines.length > 1 && <span className="text-muted"> 외 {o.lines.length - 1}</span>}</Td>
                        <Td className="tnum text-right">{o.lines.reduce((s, l) => s + l.qty, 0)}</Td>
                        <Td className="tnum text-right font-semibold">{num(t.total)}</Td>
                        <Td><Pill kind={o.status} /></Td>
                        <Td>{shortLines.length ? <span className="font-bold text-danger">부족 {shortLines.length}</span> : <span className="text-success">충분</span>}</Td>
                        <Td><Btn size="sm" variant="primary" onClick={() => open(o)}>출고 처리</Btn></Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title="발송 내역" sub="송장 등록된 최근 출고" icon={<PackageCheck className="h-3.5 w-3.5" />} bodyClass="">
          <div className="border-b border-line p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="송장번호 · 거래처 · 택배사" className="pl-8" />
            </div>
          </div>
          {shipped.length === 0 ? (
            <EmptyState text="발송 내역이 없습니다" />
          ) : (
            <ul className="max-h-[560px] divide-y divide-line overflow-y-auto">
              {shipped.map((o) => (
                <li key={o.id} className="px-4 py-2.5 transition-colors hover:bg-soft">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11.5px] font-semibold text-primary">{o.orderNo}</span>
                    <span className="text-[11px] text-muted">{o.shipping!.shippedAt}</span>
                  </div>
                  <div className="mt-0.5 text-[12.5px] font-semibold text-ink">{custMap.get(o.customerId)?.name}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted">
                    <span className="rounded-[4px] bg-soft px-1 font-semibold text-muted-strong">{o.shipping!.courier}</span>
                    <span className="tnum font-mono">{o.shipping!.invoiceNo}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <Modal open={!!target} onClose={() => setTarget(null)} title={target ? `${target.orderNo} 출고 처리` : ""} width="max-w-2xl"
        footer={
          <>
            <Btn variant="ghost" onClick={() => setTarget(null)}>취소</Btn>
            <Btn variant="dark" onClick={confirm} disabled={!invoiceNo.trim()}>
              <Truck className="h-3.5 w-3.5" />출고 확정 · 재고 차감
            </Btn>
          </>
        }>
        {target && (
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-3">
              <Field label="택배사"><Select value={courier} onChange={(e) => setCourier(e.target.value)}>{COURIERS.map((c) => <option key={c}>{c}</option>)}</Select></Field>
              <Field label="송장번호" className="col-span-2"><Input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} placeholder="송장번호 입력" className="tnum font-mono" /></Field>
              <Field label="출고일"><Input type="date" value={shippedAt} onChange={(e) => setShippedAt(e.target.value)} /></Field>
              <Field label="수령인" className="col-span-2"><Input value={receiver} onChange={(e) => setReceiver(e.target.value)} /></Field>
              <Field label="거래처" className="col-span-2">
                <div className="flex h-[34px] items-center rounded-[5px] border border-line bg-soft px-2.5 text-[13px] font-semibold">
                  {custMap.get(target.customerId)?.name}
                </div>
              </Field>
            </div>

            <div className="overflow-hidden rounded-[5px] border border-line">
              <table className="w-full">
                <thead>
                  <tr><Th>품번</Th><Th>품목</Th><Th className="text-right">출고 수량</Th><Th className="text-right">현재고</Th><Th className="text-right">출고 후</Th><Th></Th></tr>
                </thead>
                <tbody>
                  {target.lines.map((l, i) => {
                    const it = itemMap.get(l.itemId)!;
                    const after = it.stock - l.qty;
                    return (
                      <tr key={i} className={after < 0 ? "bg-danger-soft/60" : ""}>
                        <Td className="font-mono text-[11px]">{it.code}</Td>
                        <Td>{it.name} <span className="text-muted">{it.spec}</span></Td>
                        <Td className="tnum text-right font-semibold">{l.qty}</Td>
                        <Td className="tnum text-right">{num(it.stock)}</Td>
                        <Td className={`tnum text-right font-bold ${after < it.safetyStock ? "text-danger" : "text-ink"}`}>
                          <span className="inline-flex items-center gap-1">
                            <ArrowRight className="h-3 w-3 text-muted" />{num(after)}
                          </span>
                        </Td>
                        <Td className="text-[11px]">
                          {after < 0 ? <span className="font-bold text-danger">재고 부족</span>
                            : after < it.safetyStock ? <span className="font-semibold text-accent">안전재고 미달</span>
                            : <span className="text-muted">정상</span>}
                        </Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between rounded-[5px] bg-soft px-3 py-2 text-[12.5px]">
              <span className="text-muted">출고 금액 합계</span>
              <span className="tnum font-bold">{won(orderTotals(target.lines, target.discount).total)}</span>
            </div>
          </div>
        )}
      </Modal>

      <Toast msg={toast} />
    </div>
  );
}
