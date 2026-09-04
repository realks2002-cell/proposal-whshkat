"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Search, Phone, Mail, MapPin, Wallet, History, BadgeCheck, PhoneCall } from "lucide-react";
import { useStore, useDerived } from "@/lib/store";
import { Panel, Btn, Input, Select, Th, Td, PageHead, Pill, EmptyState } from "@/components/ui";
import { won, num, orderTotals } from "@/lib/format";

export default function CustomersPage() {
  const { db } = useStore();
  const { itemMap } = useDerived();
  const [q, setQ] = useState("");
  const [grade, setGrade] = useState("");
  const [sel, setSel] = useState(db.customers[0]?.id ?? "");

  const rows = useMemo(() => {
    const k = q.trim().toLowerCase();
    return db.customers.filter((c) => {
      if (grade && c.grade !== grade) return false;
      if (k && !`${c.name} ${c.code} ${c.manager} ${c.phone} ${c.address} ${c.ceo}`.toLowerCase().includes(k)) return false;
      return true;
    });
  }, [db.customers, q, grade]);

  const cust = db.customers.find((c) => c.id === sel);
  const orders = db.orders.filter((o) => o.customerId === sel);
  const totalSales = orders.reduce((s, o) => s + orderTotals(o.lines, o.discount).supply, 0);
  const contracts = db.prices.filter((p) => p.customerId === sel);

  const topItems = useMemo(() => {
    const m = new Map<string, { qty: number; amt: number }>();
    orders.forEach((o) => o.lines.forEach((l) => {
      const c = m.get(l.itemId) ?? { qty: 0, amt: 0 };
      c.qty += l.qty; c.amt += l.qty * l.unitPrice;
      m.set(l.itemId, c);
    }));
    return [...m.entries()].sort((a, b) => b[1].amt - a[1].amt).slice(0, 5);
  }, [orders]);

  const salesByCustomer = (id: string) =>
    db.orders.filter((o) => o.customerId === id).reduce((s, o) => s + orderTotals(o.lines, o.discount).supply, 0);

  return (
    <div className="anim-in">
      <PageHead title="거래처" sub={`${db.customers.length}곳 · 미수금 합계 ${won(db.customers.reduce((s, c) => s + c.receivable, 0))}`} />

      <div className="grid grid-cols-[1.35fr_1fr] items-start gap-4">
        <div className="space-y-4">
          <Panel>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="거래처명 · 코드 · 담당자 · 전화번호" className="pl-8" />
              </div>
              <Select value={grade} onChange={(e) => setGrade(e.target.value)} className="w-[120px]">
                <option value="">전체 등급</option>
                {["A", "B", "C"].map((g) => <option key={g}>{g}등급</option>)}
              </Select>
            </div>
          </Panel>

          <Panel title="거래처 목록" sub={`${rows.length}곳`} icon={<Building2 className="h-3.5 w-3.5" />} bodyClass="">
            {rows.length === 0 ? <EmptyState text="조건에 맞는 거래처가 없습니다" /> : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr><Th>코드</Th><Th>거래처명</Th><Th>담당자</Th><Th>연락처</Th><Th>등급</Th>
                      <Th className="text-right">누적 매출</Th><Th className="text-right">미수금</Th></tr>
                  </thead>
                  <tbody>
                    {rows.map((c) => (
                      <tr key={c.id} onClick={() => setSel(c.id)}
                        className={`cursor-pointer transition-colors ${sel === c.id ? "bg-primary-soft" : "hover:bg-soft"}`}>
                        <Td className="font-mono text-[11.5px] text-muted">{c.code}</Td>
                        <Td className="font-semibold">{c.name}</Td>
                        <Td className="text-muted">{c.manager}</Td>
                        <Td className="tnum text-muted">{c.phone}</Td>
                        <Td><span className={`rounded-[4px] px-1.5 text-[11px] font-bold ${c.grade === "A" ? "bg-dark-soft text-dark" : c.grade === "B" ? "bg-primary-soft text-primary" : "bg-soft text-muted"}`}>{c.grade}</span></Td>
                        <Td className="tnum text-right">{num(salesByCustomer(c.id))}</Td>
                        <Td className={`tnum text-right ${c.receivable > 0 ? "font-semibold text-danger" : "text-muted"}`}>{num(c.receivable)}</Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
        </div>

        <div className="space-y-4">
          {!cust ? (
            <Panel><EmptyState text="거래처를 선택하세요" /></Panel>
          ) : (
            <>
              <Panel title={cust.name} sub={`${cust.code} · ${cust.grade}등급 · 거래 시작 ${cust.since}`} icon={<Building2 className="h-3.5 w-3.5" />}
                right={<Link href="/orders/new"><Btn size="sm" variant="primary"><PhoneCall className="h-3.5 w-3.5" />주문 접수</Btn></Link>}>
                <dl className="space-y-2 text-[12.5px]">
                  {[
                    [<Phone key="p" className="h-3.5 w-3.5" />, "대표번호", cust.phone],
                    [<Mail key="m" className="h-3.5 w-3.5" />, "이메일", cust.email],
                    [<MapPin key="a" className="h-3.5 w-3.5" />, "주소", cust.address],
                  ].map(([icon, k, v], idx) => (
                    <div key={idx} className="flex gap-2.5">
                      <span className="mt-0.5 text-muted">{icon}</span>
                      <dt className="w-16 shrink-0 text-muted">{k as string}</dt>
                      <dd className="flex-1 text-ink">{v as string}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3">
                  {[
                    ["대표자", cust.ceo], ["담당자", cust.manager], ["사업자번호", cust.bizNo],
                  ].map(([k, v]) => (
                    <div key={k}><div className="text-[10.5px] text-muted">{k}</div><div className="text-[12px] font-semibold">{v}</div></div>
                  ))}
                </div>
                <div className="mt-3 rounded-[5px] bg-soft px-3 py-2">
                  <div className="text-[10.5px] text-muted">보유 기계</div>
                  <div className="text-[12px] font-semibold text-ink">{cust.machines}</div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-[5px] border border-line p-2.5">
                    <div className="text-[10.5px] text-muted">누적 주문</div>
                    <div className="tnum text-[17px] font-bold">{orders.length}<span className="text-[11px] font-medium text-muted">건</span></div>
                  </div>
                  <div className="rounded-[5px] border border-line p-2.5">
                    <div className="text-[10.5px] text-muted">누적 매출</div>
                    <div className="tnum text-[17px] font-bold">{num(Math.round(totalSales / 10000))}<span className="text-[11px] font-medium text-muted">만원</span></div>
                  </div>
                  <div className={`rounded-[5px] border p-2.5 ${cust.receivable > 0 ? "border-[#F2C9C9] bg-danger-soft" : "border-line"}`}>
                    <div className="flex items-center gap-1 text-[10.5px] text-muted"><Wallet className="h-3 w-3" />미수금</div>
                    <div className={`tnum text-[17px] font-bold ${cust.receivable > 0 ? "text-danger" : ""}`}>{num(Math.round(cust.receivable / 10000))}<span className="text-[11px] font-medium text-muted">만원</span></div>
                  </div>
                </div>
              </Panel>

              {contracts.length > 0 && (
                <Panel title="계약 단가" sub={`${contracts.length}품목 개별 단가 적용중`} icon={<BadgeCheck className="h-3.5 w-3.5" />} bodyClass="">
                  <table className="w-full">
                    <thead><tr><Th>품번</Th><Th>품목</Th><Th className="text-right">기준단가</Th><Th className="text-right">계약단가</Th><Th className="text-right">할인율</Th></tr></thead>
                    <tbody>
                      {contracts.map((p) => {
                        const it = itemMap.get(p.itemId);
                        if (!it) return null;
                        return (
                          <tr key={p.itemId}>
                            <Td className="font-mono text-[11px]">{it.code}</Td>
                            <Td>{it.name}</Td>
                            <Td className="tnum text-right text-muted line-through">{num(it.listPrice)}</Td>
                            <Td className="tnum text-right font-bold text-primary">{num(p.price)}</Td>
                            <Td className="tnum text-right text-success">{Math.round(((it.listPrice - p.price) / it.listPrice) * 100)}%</Td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </Panel>
              )}

              <Panel title="주요 주문 품목" sub="누적 금액 상위 5" icon={<History className="h-3.5 w-3.5" />} bodyClass="">
                {topItems.length === 0 ? <EmptyState text="주문 이력이 없습니다" /> : (
                  <table className="w-full">
                    <thead><tr><Th>품번</Th><Th>품목</Th><Th className="text-right">누적 수량</Th><Th className="text-right">누적 금액</Th></tr></thead>
                    <tbody>
                      {topItems.map(([id, v]) => (
                        <tr key={id}>
                          <Td className="font-mono text-[11px]">{itemMap.get(id)?.code}</Td>
                          <Td>{itemMap.get(id)?.name}</Td>
                          <Td className="tnum text-right">{num(v.qty)}</Td>
                          <Td className="tnum text-right font-semibold">{num(v.amt)}</Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </Panel>

              <Panel title="거래 이력" sub={`최근 ${Math.min(10, orders.length)}건`} icon={<History className="h-3.5 w-3.5" />} bodyClass="">
                {orders.length === 0 ? <EmptyState text="주문 이력이 없습니다" /> : (
                  <table className="w-full">
                    <thead><tr><Th>주문번호</Th><Th>일자</Th><Th className="text-right">합계</Th><Th>상태</Th></tr></thead>
                    <tbody>
                      {orders.slice(0, 10).map((o) => (
                        <tr key={o.id} className="transition-colors hover:bg-soft">
                          <Td className="font-mono text-[11px] font-semibold text-primary">{o.orderNo}</Td>
                          <Td className="text-muted">{o.orderDate}</Td>
                          <Td className="tnum text-right font-semibold">{num(orderTotals(o.lines, o.discount).total)}</Td>
                          <Td><Pill kind={o.status} /></Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </Panel>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
