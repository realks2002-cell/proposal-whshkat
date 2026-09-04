"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Download, ClipboardList, Plus, X, Truck } from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";
import { Panel, Btn, Input, Select, Th, Td, PageHead, Pill, EmptyState, Modal, Toast } from "@/components/ui";
import { won, num, orderTotals, downloadCSV } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";

const PERIODS = [
  { key: "7", label: "최근 7일" },
  { key: "30", label: "최근 30일" },
  { key: "90", label: "최근 90일" },
  { key: "month", label: "이번 달" },
  { key: "all", label: "전체" },
];

export default function OrdersPage() {
  const { db, setOrderStatus } = useStore();
  const { custMap, itemMap } = useDerived();
  const [period, setPeriod] = useState("30");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [cust, setCust] = useState("");
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [detail, setDetail] = useState<Order | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const range = useMemo(() => {
    if (from || to) return { s: from || "1900-01-01", e: to || "2999-12-31" };
    if (period === "all") return { s: "1900-01-01", e: "2999-12-31" };
    if (period === "month") return { s: TODAY.slice(0, 7) + "-01", e: TODAY };
    const d = new Date(TODAY);
    d.setDate(d.getDate() - Number(period));
    return { s: d.toISOString().slice(0, 10), e: TODAY };
  }, [period, from, to]);

  const rows = useMemo(() => {
    const key = q.trim().toLowerCase();
    return db.orders.filter((o) => {
      if (o.orderDate < range.s || o.orderDate > range.e) return false;
      if (cust && o.customerId !== cust) return false;
      if (status && o.status !== status) return false;
      if (key) {
        const c = custMap.get(o.customerId);
        const names = o.lines.map((l) => `${itemMap.get(l.itemId)?.code} ${itemMap.get(l.itemId)?.name}`).join(" ");
        if (!`${o.orderNo} ${c?.name} ${c?.code} ${c?.manager} ${names} ${o.taker}`.toLowerCase().includes(key)) return false;
      }
      return true;
    });
  }, [db.orders, range, cust, status, q, custMap, itemMap]);

  const sum = rows.reduce((s, o) => s + orderTotals(o.lines, o.discount).total, 0);
  const hasFilter = !!(cust || status || q || from || to || period !== "30");

  function exportCSV() {
    downloadCSV(
      `주문목록_${TODAY}.csv`,
      [
        ["주문번호", "주문일", "거래처", "담당자", "접수경로", "품목", "수량", "공급가액", "부가세", "합계", "상태", "송장번호"],
        ...rows.map((o) => {
          const t = orderTotals(o.lines, o.discount);
          const c = custMap.get(o.customerId);
          return [
            o.orderNo, o.orderDate, c?.name ?? "", c?.manager ?? "", o.channel,
            o.lines.map((l) => `${itemMap.get(l.itemId)?.name}×${l.qty}`).join(" / "),
            o.lines.reduce((s, l) => s + l.qty, 0),
            t.supply, t.vat, t.total, o.status, o.shipping?.invoiceNo ?? "",
          ];
        }),
      ]
    );
    setToast(`${rows.length}건을 엑셀로 내려받았습니다`);
    setTimeout(() => setToast(null), 2200);
  }

  function clearFilters() {
    setPeriod("30"); setFrom(""); setTo(""); setCust(""); setStatus(""); setQ("");
  }

  return (
    <div className="anim-in">
      <PageHead
        title="주문 목록"
        sub={`${rows.length}건 · 합계 ${won(sum)}`}
        right={
          <>
            <Btn onClick={exportCSV} disabled={rows.length === 0}><Download className="h-3.5 w-3.5" />엑셀 다운로드</Btn>
            <Link href="/orders/new"><Btn variant="dark"><Plus className="h-3.5 w-3.5" />주문 접수</Btn></Link>
          </>
        }
      />

      <Panel className="mb-4">
        <div className="flex flex-wrap items-end gap-2">
          <div className="flex rounded-[5px] border border-line bg-soft p-0.5">
            {PERIODS.map((p) => (
              <button key={p.key}
                onClick={() => { setPeriod(p.key); setFrom(""); setTo(""); }}
                className={`rounded-[4px] px-2.5 py-1 text-[12px] font-semibold transition-colors ${period === p.key && !from && !to ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}>
                {p.label}
              </button>
            ))}
          </div>
          <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="w-[140px]" aria-label="시작일" />
          <span className="pb-2 text-[12px] text-muted">~</span>
          <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="w-[140px]" aria-label="종료일" />
          <Select value={cust} onChange={(e) => setCust(e.target.value)} className="w-[180px]">
            <option value="">전체 거래처</option>
            {db.customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
          <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-[120px]">
            <option value="">전체 상태</option>
            {["접수", "출고대기", "출고완료"].map((s) => <option key={s}>{s}</option>)}
          </Select>
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="주문번호 · 거래처 · 품목 · 접수자" className="pl-8" />
          </div>
          {hasFilter && (
            <Btn variant="ghost" onClick={clearFilters}><X className="h-3.5 w-3.5" />초기화</Btn>
          )}
        </div>
      </Panel>

      <Panel bodyClass="" title="주문 내역" icon={<ClipboardList className="h-3.5 w-3.5" />} sub={`${range.s} ~ ${range.e}`}>
        {rows.length === 0 ? (
          <EmptyState text="조건에 맞는 주문이 없습니다" sub="기간이나 필터를 바꿔보세요" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>주문번호</Th><Th>주문일</Th><Th>거래처</Th><Th>접수</Th><Th>접수자</Th>
                  <Th>품목</Th><Th className="text-right">수량</Th>
                  <Th className="text-right">공급가액</Th><Th className="text-right">합계</Th><Th>상태</Th><Th>송장</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => {
                  const t = orderTotals(o.lines, o.discount);
                  const c = custMap.get(o.customerId);
                  const first = itemMap.get(o.lines[0]?.itemId);
                  return (
                    <tr key={o.id} onClick={() => setDetail(o)}
                      className="cursor-pointer transition-colors hover:bg-soft">
                      <Td className="font-mono text-[11.5px] font-semibold text-primary">{o.orderNo}</Td>
                      <Td className="text-muted">{o.orderDate}</Td>
                      <Td className="font-semibold">{c?.name}</Td>
                      <Td className="text-muted">{o.channel}</Td>
                      <Td className="text-muted">{o.taker}</Td>
                      <Td>{first?.name}{o.lines.length > 1 && <span className="text-muted"> 외 {o.lines.length - 1}</span>}</Td>
                      <Td className="tnum text-right">{o.lines.reduce((s, l) => s + l.qty, 0)}</Td>
                      <Td className="tnum text-right">{num(t.supply)}</Td>
                      <Td className="tnum text-right font-semibold">{num(t.total)}</Td>
                      <Td><Pill kind={o.status} /></Td>
                      <Td className="font-mono text-[11px] text-muted">{o.shipping?.invoiceNo ?? "—"}</Td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-soft">
                  <Td className="font-bold" >합계</Td>
                  <Td /><Td /><Td /><Td /><Td />
                  <Td className="tnum text-right font-bold">{num(rows.reduce((s, o) => s + o.lines.reduce((a, l) => a + l.qty, 0), 0))}</Td>
                  <Td className="tnum text-right font-bold">{num(rows.reduce((s, o) => s + orderTotals(o.lines, o.discount).supply, 0))}</Td>
                  <Td className="tnum text-right font-bold">{num(sum)}</Td>
                  <Td /><Td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Panel>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail ? `${detail.orderNo} 주문 상세` : ""} width="max-w-2xl"
        footer={
          detail && (
            <>
              <Btn variant="ghost" onClick={() => setDetail(null)}>닫기</Btn>
              {detail.status === "접수" && (
                <Btn onClick={() => { setOrderStatus(detail.id, "출고대기"); setDetail({ ...detail, status: "출고대기" as OrderStatus }); }}>
                  출고대기로 변경
                </Btn>
              )}
              {detail.status !== "출고완료" && (
                <Link href="/shipping"><Btn variant="dark"><Truck className="h-3.5 w-3.5" />출고 처리</Btn></Link>
              )}
            </>
          )
        }>
        {detail && (() => {
          const t = orderTotals(detail.lines, detail.discount);
          const c = custMap.get(detail.customerId);
          return (
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-3 rounded-[5px] bg-soft p-3 text-[12px]">
                {[["거래처", c?.name], ["담당자", c?.manager], ["연락처", c?.phone], ["주문일", detail.orderDate],
                  ["접수 경로", detail.channel], ["접수자", detail.taker], ["상태", detail.status],
                  ["송장번호", detail.shipping?.invoiceNo ?? "—"]].map(([k, v]) => (
                  <div key={k as string}>
                    <div className="text-[10.5px] text-muted">{k}</div>
                    <div className="font-semibold text-ink">{v}</div>
                  </div>
                ))}
              </div>
              <table className="w-full">
                <thead><tr><Th>품번</Th><Th>품목</Th><Th className="text-right">수량</Th><Th className="text-right">단가</Th><Th className="text-right">금액</Th></tr></thead>
                <tbody>
                  {detail.lines.map((l, idx) => {
                    const it = itemMap.get(l.itemId);
                    return (
                      <tr key={idx}>
                        <Td className="font-mono text-[11px]">{it?.code}</Td>
                        <Td>{it?.name} <span className="text-muted">{it?.spec}</span></Td>
                        <Td className="tnum text-right">{l.qty}</Td>
                        <Td className="tnum text-right">{num(l.unitPrice)}</Td>
                        <Td className="tnum text-right font-semibold">{num(l.qty * l.unitPrice)}</Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="ml-auto w-64 space-y-1 text-[12.5px]">
                <div className="flex justify-between"><span className="text-muted">품목 합계</span><span className="tnum">{won(t.gross)}</span></div>
                {t.discount > 0 && <div className="flex justify-between"><span className="text-muted">할인</span><span className="tnum text-danger">-{won(t.discount)}</span></div>}
                <div className="flex justify-between"><span className="text-muted">공급가액</span><span className="tnum">{won(t.supply)}</span></div>
                <div className="flex justify-between"><span className="text-muted">부가세</span><span className="tnum">{won(t.vat)}</span></div>
                <div className="flex justify-between border-t border-line pt-1 font-bold"><span>합계</span><span className="tnum">{won(t.total)}</span></div>
              </div>
            </div>
          );
        })()}
      </Modal>

      <Toast msg={toast} />
    </div>
  );
}
