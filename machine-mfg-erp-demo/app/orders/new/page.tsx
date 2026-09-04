"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PhoneCall, Plus, Trash2, Search, Building2, Save, RotateCcw, BadgeCheck, Package,
} from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";
import { Panel, Btn, Field, Input, Select, Th, Td, PageHead, Toast, EmptyState } from "@/components/ui";
import { won, num, orderTotals } from "@/lib/format";
import type { Channel } from "@/lib/types";

interface Row { key: number; itemId: string; qty: number; unitPrice: number; contract: boolean; touched: boolean }

let rowKey = 1;

export default function NewOrderPage() {
  const router = useRouter();
  const { db, priceFor, createOrder } = useStore();
  const { itemMap } = useDerived();

  const [customerId, setCustomerId] = useState("");
  const [orderDate, setOrderDate] = useState(TODAY);
  const [channel, setChannel] = useState<Channel>("전화");
  const [taker, setTaker] = useState("김영수");
  const [memo, setMemo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [rows, setRows] = useState<Row[]>([]);
  const [q, setQ] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const customer = db.customers.find((c) => c.id === customerId);

  function flash(m: string) {
    setToast(m);
    setTimeout(() => setToast(null), 2200);
  }

  function changeCustomer(id: string) {
    setCustomerId(id);
    setRows((prev) =>
      prev.map((r) => {
        if (!r.itemId) return r;
        const p = id ? priceFor(id, r.itemId) : { price: itemMap.get(r.itemId)?.listPrice ?? 0, contract: false };
        return { ...r, unitPrice: p.price, contract: p.contract, touched: false };
      })
    );
    if (id) {
      const c = db.customers.find((x) => x.id === id);
      flash(`${c?.name} 단가표가 적용되었습니다`);
    }
  }

  function addItem(itemId: string) {
    if (!itemId) return;
    const exist = rows.find((r) => r.itemId === itemId);
    if (exist) {
      setRows((prev) => prev.map((r) => (r.itemId === itemId ? { ...r, qty: r.qty + 1 } : r)));
      return;
    }
    const p = customerId ? priceFor(customerId, itemId) : { price: itemMap.get(itemId)?.listPrice ?? 0, contract: false };
    setRows((prev) => [...prev, { key: rowKey++, itemId, qty: 1, unitPrice: p.price, contract: p.contract, touched: false }]);
  }

  function setRow(key: number, patch: Partial<Row>) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  }

  function changeRowItem(key: number, itemId: string) {
    const p = customerId ? priceFor(customerId, itemId) : { price: itemMap.get(itemId)?.listPrice ?? 0, contract: false };
    setRow(key, { itemId, unitPrice: p.price, contract: p.contract, touched: false });
  }

  const validRows = rows.filter((r) => r.itemId && r.qty > 0);
  const totals = orderTotals(validRows.map((r) => ({ qty: r.qty, unitPrice: r.unitPrice })), discount);
  const canSave = !!customerId && validRows.length > 0;

  const filtered = useMemo(() => {
    const key = q.trim().toLowerCase();
    const base = db.items;
    if (!key) return base.slice(0, 8);
    return base.filter((i) =>
      [i.code, i.name, i.spec, i.category, i.maker].join(" ").toLowerCase().includes(key)
    ).slice(0, 10);
  }, [q, db.items]);

  function reset() {
    setCustomerId(""); setRows([]); setDiscount(0); setMemo(""); setQ("");
    setOrderDate(TODAY); setChannel("전화");
  }

  function save() {
    if (!canSave) return;
    const o = createOrder({
      customerId,
      orderDate,
      channel,
      lines: validRows.map((r) => ({ itemId: r.itemId, qty: r.qty, unitPrice: r.unitPrice })),
      discount,
      memo,
      taker,
    });
    flash(`${o.orderNo} 주문이 접수되었습니다`);
    setTimeout(() => router.push("/orders"), 700);
  }

  return (
    <div className="anim-in">
      <PageHead
        title="주문 접수"
        sub="전화·문자로 받은 주문을 즉시 기록합니다"
        right={
          <>
            <Btn onClick={reset} disabled={!customerId && rows.length === 0}><RotateCcw className="h-3.5 w-3.5" />초기화</Btn>
            <Btn variant="dark" onClick={save} disabled={!canSave}><Save className="h-3.5 w-3.5" />주문 저장</Btn>
          </>
        }
      />

      <div className="grid grid-cols-[1.55fr_1fr] items-start gap-4">
        <div className="space-y-4">
          <Panel title="접수 정보" icon={<PhoneCall className="h-3.5 w-3.5" />}>
            <div className="grid grid-cols-4 gap-3">
              <Field label="거래처" className="col-span-2">
                <Select value={customerId} onChange={(e) => changeCustomer(e.target.value)}>
                  <option value="">거래처를 선택하세요</option>
                  {db.customers.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.code}) · {c.grade}등급</option>
                  ))}
                </Select>
              </Field>
              <Field label="접수일">
                <Input type="date" value={orderDate} onChange={(e) => setOrderDate(e.target.value)} />
              </Field>
              <Field label="접수 경로">
                <Select value={channel} onChange={(e) => setChannel(e.target.value as Channel)}>
                  {["전화", "문자", "카카오톡", "이메일", "방문"].map((c) => <option key={c}>{c}</option>)}
                </Select>
              </Field>
            </div>
          </Panel>

          <Panel
            title="주문 품목" sub={customerId ? "거래처 계약단가가 자동 적용됩니다" : "거래처를 먼저 선택하세요"}
            icon={<Package className="h-3.5 w-3.5" />} bodyClass=""
            right={<Btn size="sm" onClick={() => setRows((p) => [...p, { key: rowKey++, itemId: "", qty: 1, unitPrice: 0, contract: false, touched: false }])}><Plus className="h-3.5 w-3.5" />행 추가</Btn>}
          >
            {rows.length === 0 ? (
              <EmptyState text="추가된 품목이 없습니다" sub="오른쪽 품목 목록에서 담거나 [행 추가]를 누르세요" />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <Th className="w-[46%]">품목</Th><Th className="w-20 text-right">수량</Th>
                      <Th className="w-32 text-right">단가</Th><Th className="w-32 text-right">금액</Th><Th className="w-10"></Th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => {
                      const it = itemMap.get(r.itemId);
                      const short = it ? it.stock < r.qty : false;
                      return (
                        <tr key={r.key} className="align-middle">
                          <Td>
                            <Select value={r.itemId} onChange={(e) => changeRowItem(r.key, e.target.value)} className="h-[30px] text-[12px]">
                              <option value="">품목 선택</option>
                              {db.items.map((i) => <option key={i.id} value={i.id}>{i.code} · {i.name} ({i.spec})</option>)}
                            </Select>
                            <div className="mt-1 flex items-center gap-1.5 text-[10.5px]">
                              {r.contract && <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-primary-soft px-1 font-bold text-primary"><BadgeCheck className="h-3 w-3" />계약단가</span>}
                              {!r.contract && r.itemId && customerId && <span className="rounded-[4px] bg-soft px-1 font-semibold text-muted">{customer?.grade}등급 단가</span>}
                              {it && <span className={short ? "font-bold text-danger" : "text-muted"}>재고 {num(it.stock)}{it.unit}</span>}
                            </div>
                          </Td>
                          <Td className="text-right">
                            <Input type="number" min={1} value={r.qty}
                              onChange={(e) => setRow(r.key, { qty: Math.max(1, Number(e.target.value) || 1) })}
                              className="tnum h-[30px] text-right text-[12px]" />
                          </Td>
                          <Td className="text-right">
                            <Input type="number" step={100} value={r.unitPrice}
                              onChange={(e) => setRow(r.key, { unitPrice: Number(e.target.value) || 0, touched: true, contract: false })}
                              className="tnum h-[30px] text-right text-[12px]" />
                          </Td>
                          <Td className="tnum text-right text-[12.5px] font-bold">{won(r.qty * r.unitPrice)}</Td>
                          <Td>
                            <button onClick={() => setRows((p) => p.filter((x) => x.key !== r.key))}
                              className="rounded-[5px] p-1 text-muted transition-colors hover:bg-danger-soft hover:text-danger" aria-label="행 삭제">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </Td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="grid grid-cols-[1fr_300px] gap-4 border-t border-line p-4">
              <Field label="비고">
                <Input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="예) 오후 3시 이전 출고 요청" />
              </Field>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-muted">품목 합계</span>
                  <span className="tnum font-semibold">{won(totals.gross)}</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="shrink-0 whitespace-nowrap text-muted">할인</span>
                  <Input type="number" step={1000} min={0} value={discount}
                    onChange={(e) => setDiscount(Math.max(0, Number(e.target.value) || 0))}
                    className="tnum h-[28px] w-32 text-right text-[12px]" />
                </div>
                <div className="flex items-center justify-between border-t border-line pt-1.5 text-[12.5px]">
                  <span className="text-muted">공급가액</span>
                  <span className="tnum font-semibold">{won(totals.supply)}</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-muted">부가세 (10%)</span>
                  <span className="tnum font-semibold">{won(totals.vat)}</span>
                </div>
                <div className="flex items-center justify-between rounded-[5px] bg-dark px-2.5 py-2">
                  <span className="text-[12px] font-semibold text-white/80">합계 금액</span>
                  <span className="tnum text-[16px] font-bold text-white">{won(totals.total)}</span>
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="거래처 정보" icon={<Building2 className="h-3.5 w-3.5" />}>
            {!customer ? (
              <EmptyState text="거래처 미선택" sub="거래처를 선택하면 단가·연락처가 표시됩니다" />
            ) : (
              <dl className="space-y-2 text-[12.5px]">
                {[
                  ["담당자", customer.manager],
                  ["연락처", customer.phone],
                  ["주소", customer.address],
                  ["보유 기계", customer.machines],
                  ["거래 시작", customer.since],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className="w-16 shrink-0 text-muted">{k}</dt>
                    <dd className="flex-1 text-ink">{v}</dd>
                  </div>
                ))}
                <div className="flex gap-3 border-t border-line pt-2">
                  <dt className="w-16 shrink-0 text-muted">미수금</dt>
                  <dd className={`tnum flex-1 font-bold ${customer.receivable > 0 ? "text-danger" : "text-ink"}`}>{won(customer.receivable)}</dd>
                </div>
                {customer.memo && (
                  <div className="rounded-[5px] bg-soft px-2.5 py-2 text-[11.5px] text-muted-strong">{customer.memo}</div>
                )}
              </dl>
            )}
          </Panel>

          <Panel title="품목 담기" sub={customer ? `${customer.name} 적용 단가` : "기준단가 표시"} icon={<Search className="h-3.5 w-3.5" />} bodyClass="">
            <div className="border-b border-line p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="품번·품명·규격 검색" className="pl-8" />
              </div>
            </div>
            {filtered.length === 0 ? (
              <EmptyState text="검색 결과가 없습니다" sub={`'${q}' 와 일치하는 품목 없음`} />
            ) : (
              <ul className="max-h-[420px] divide-y divide-line overflow-y-auto">
                {filtered.map((i) => {
                  const p = customerId ? priceFor(customerId, i.id) : { price: i.listPrice, contract: false };
                  const low = i.stock < i.safetyStock;
                  return (
                    <li key={i.id} className="flex items-center gap-2 px-3 py-2 transition-colors hover:bg-soft">
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[12.5px] font-semibold text-ink">{i.name}</div>
                        <div className="font-mono text-[10.5px] text-muted">{i.code} · {i.spec}</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="tnum text-[12.5px] font-bold text-ink">{won(p.price)}</div>
                        <div className="flex items-center justify-end gap-1 text-[10px]">
                          {p.contract && <span className="font-bold text-primary">계약</span>}
                          <span className={low ? "font-bold text-danger" : "text-muted"}>재고 {i.stock}</span>
                        </div>
                      </div>
                      <Btn size="sm" variant="primary" onClick={() => addItem(i.id)} className="shrink-0" aria-label={`${i.name} 담기`}>
                        <Plus className="h-3.5 w-3.5" />
                      </Btn>
                    </li>
                  );
                })}
              </ul>
            )}
          </Panel>
        </div>
      </div>

      <Toast msg={toast} />
    </div>
  );
}
