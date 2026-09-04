"use client";

import { useMemo, useState } from "react";
import { BarChart3, Download, Building2, Package, CalendarRange } from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";
import { Panel, Btn, Input, Select, Th, Td, PageHead, EmptyState, Stat, Toast } from "@/components/ui";
import { won, num, orderTotals, downloadCSV } from "@/lib/format";

const DONUT = ["#0051D5", "#16325C", "#3B82F6", "#7FA8E8", "#D97706", "#047857", "#94A3B8", "#BA1A1A"];

export default function ReportsPage() {
  const { db } = useStore();
  const { custMap, itemMap } = useDerived();
  const [from, setFrom] = useState("2026-06-01");
  const [to, setTo] = useState(TODAY);
  const [cust, setCust] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const orders = useMemo(
    () => db.orders.filter((o) => o.orderDate >= from && o.orderDate <= to && (!cust || o.customerId === cust)),
    [db.orders, from, to, cust]
  );

  const totals = orders.reduce(
    (a, o) => {
      const t = orderTotals(o.lines, o.discount);
      a.supply += t.supply; a.vat += t.vat; a.total += t.total; a.qty += o.lines.reduce((s, l) => s + l.qty, 0);
      return a;
    },
    { supply: 0, vat: 0, total: 0, qty: 0 }
  );

  const byMonth = useMemo(() => {
    const m = new Map<string, { n: number; supply: number }>();
    orders.forEach((o) => {
      const k = o.orderDate.slice(0, 7);
      const c = m.get(k) ?? { n: 0, supply: 0 };
      c.n++; c.supply += orderTotals(o.lines, o.discount).supply;
      m.set(k, c);
    });
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [orders]);
  const monthMax = Math.max(1, ...byMonth.map(([, v]) => v.supply));

  const byCustomer = useMemo(() => {
    const m = new Map<string, { n: number; qty: number; supply: number }>();
    orders.forEach((o) => {
      const c = m.get(o.customerId) ?? { n: 0, qty: 0, supply: 0 };
      c.n++; c.qty += o.lines.reduce((s, l) => s + l.qty, 0);
      c.supply += orderTotals(o.lines, o.discount).supply;
      m.set(o.customerId, c);
    });
    return [...m.entries()].sort((a, b) => b[1].supply - a[1].supply);
  }, [orders]);
  const custMax = Math.max(1, ...byCustomer.map(([, v]) => v.supply));

  const byItem = useMemo(() => {
    const m = new Map<string, { qty: number; amt: number; n: number }>();
    orders.forEach((o) => o.lines.forEach((l) => {
      const c = m.get(l.itemId) ?? { qty: 0, amt: 0, n: 0 };
      c.qty += l.qty; c.amt += l.qty * l.unitPrice; c.n++;
      m.set(l.itemId, c);
    }));
    return [...m.entries()].sort((a, b) => b[1].amt - a[1].amt);
  }, [orders]);
  const itemMax = Math.max(1, ...byItem.map(([, v]) => v.amt));

  const byCategory = useMemo(() => {
    const m = new Map<string, number>();
    byItem.forEach(([id, v]) => {
      const cat = itemMap.get(id)?.category ?? "기타";
      m.set(cat, (m.get(cat) ?? 0) + v.amt);
    });
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [byItem, itemMap]);
  const catSum = byCategory.reduce((s, [, v]) => s + v, 0) || 1;

  const conic = (() => {
    let acc = 0;
    const stops = byCategory.map(([, v], i) => {
      const start = (acc / catSum) * 360;
      acc += v;
      const end = (acc / catSum) * 360;
      return `${DONUT[i % DONUT.length]} ${start}deg ${end}deg`;
    });
    return `conic-gradient(${stops.join(", ")})`;
  })();

  function flash(m: string) { setToast(m); setTimeout(() => setToast(null), 2200); }

  function exportAll() {
    downloadCSV(`매출집계_${from}_${to}.csv`, [
      ["■ 기간", `${from} ~ ${to}`],
      [],
      ["■ 월별 집계"], ["월", "주문건수", "공급가액"],
      ...byMonth.map(([k, v]) => [k, v.n, v.supply]),
      [],
      ["■ 거래처별 집계"], ["거래처", "등급", "주문건수", "수량", "공급가액", "비중(%)"],
      ...byCustomer.map(([id, v]) => [custMap.get(id)?.name ?? "", custMap.get(id)?.grade ?? "", v.n, v.qty, v.supply, ((v.supply / (totals.supply || 1)) * 100).toFixed(1)]),
      [],
      ["■ 품목별 집계"], ["품번", "품목", "규격", "분류", "출고수량", "매출액"],
      ...byItem.map(([id, v]) => {
        const it = itemMap.get(id);
        return [it?.code ?? "", it?.name ?? "", it?.spec ?? "", it?.category ?? "", v.qty, v.amt];
      }),
    ]);
    flash("집계표를 엑셀로 내려받았습니다");
  }

  return (
    <div className="anim-in">
      <PageHead title="집계" sub={`${from} ~ ${to} · 주문 ${orders.length}건`}
        right={<Btn onClick={exportAll} disabled={orders.length === 0}><Download className="h-3.5 w-3.5" />엑셀 다운로드</Btn>} />

      <Panel className="mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <CalendarRange className="h-4 w-4 text-muted" />
          <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="w-[150px]" aria-label="시작일" />
          <span className="text-[12px] text-muted">~</span>
          <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="w-[150px]" aria-label="종료일" />
          <Select value={cust} onChange={(e) => setCust(e.target.value)} className="w-[200px]">
            <option value="">전체 거래처</option>
            {db.customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
          <div className="flex gap-1">
            {[["2026-06-01", TODAY, "최근 3개월"], ["2026-08-01", "2026-08-31", "2026년 8월"], ["2026-09-01", TODAY, "이번 달"]].map(([f, t, label]) => (
              <button key={label} onClick={() => { setFrom(f); setTo(t); }}
                className="rounded-[5px] border border-line px-2.5 py-1.5 text-[12px] font-semibold text-muted-strong transition-colors hover:bg-soft hover:text-ink">
                {label}
              </button>
            ))}
          </div>
        </div>
      </Panel>

      <div className="mb-4 grid grid-cols-4 gap-3">
        <Stat label="주문 건수" en="Orders" value={num(orders.length)} unit="건" icon={<BarChart3 className="h-4 w-4" />} gauge={70} hint={`${byCustomer.length}개 거래처`} />
        <Stat label="공급가액" en="Net Sales" value={num(Math.round(totals.supply / 10000))} unit="만원" tone="success" icon={<BarChart3 className="h-4 w-4" />} gauge={82} hint={`부가세 ${num(Math.round(totals.vat / 10000))}만원`} />
        <Stat label="총 출고 수량" en="Total Qty" value={num(totals.qty)} unit="개" icon={<Package className="h-4 w-4" />} gauge={64} hint={`${byItem.length}개 품목`} />
        <Stat label="평균 주문 금액" en="Avg Order Value" value={num(Math.round((totals.total / Math.max(1, orders.length)) / 1000))} unit="천원" icon={<Building2 className="h-4 w-4" />} gauge={58} hint="부가세 포함" />
      </div>

      <div className="mb-4 grid grid-cols-[1.55fr_1fr] gap-4">
        <Panel title="월별 매출" sub="공급가액 기준" icon={<BarChart3 className="h-3.5 w-3.5" />}>
          {byMonth.length === 0 ? <EmptyState text="기간 내 데이터가 없습니다" /> : (
            <div className="flex items-end gap-6 px-2 pt-4">
              {byMonth.map(([k, v]) => (
                <div key={k} className="flex flex-1 flex-col items-center gap-2">
                  <div className="tnum text-[12px] font-bold text-ink">{num(Math.round(v.supply / 10000))}만</div>
                  <div className="flex h-[190px] w-full items-end">
                    <div className="w-full rounded-t-[4px] bg-primary transition-[height] duration-300"
                      style={{ height: `${Math.max(4, (v.supply / monthMax) * 100)}%` }} />
                  </div>
                  <div className="text-[11.5px] font-semibold text-muted-strong">{k.replace("-", ". ")}</div>
                  <div className="text-[10.5px] text-muted">{v.n}건</div>
                </div>
              ))}
            </div>
          )}
        </Panel>

        <Panel title="분류별 매출 비중" sub="소모품 카테고리" icon={<Package className="h-3.5 w-3.5" />}>
          {byCategory.length === 0 ? <EmptyState text="데이터가 없습니다" /> : (
            <div className="flex items-center gap-5">
              <div className="relative h-[150px] w-[150px] shrink-0 rounded-full" style={{ background: conic }}>
                <div className="absolute inset-[26%] flex flex-col items-center justify-center rounded-full bg-surface">
                  <div className="text-[10px] text-muted">합계</div>
                  <div className="tnum text-[15px] font-bold">{num(Math.round(catSum / 10000))}만</div>
                </div>
              </div>
              <ul className="flex-1 space-y-1.5">
                {byCategory.map(([k, v], i) => (
                  <li key={k} className="flex items-center gap-2 text-[12px]">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: DONUT[i % DONUT.length] }} />
                    <span className="flex-1 text-muted-strong">{k}</span>
                    <span className="tnum font-semibold">{((v / catSum) * 100).toFixed(1)}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Panel>
      </div>

      <div className="grid grid-cols-2 items-start gap-4">
        <Panel title="거래처별 집계" sub={`${byCustomer.length}개 거래처`} icon={<Building2 className="h-3.5 w-3.5" />} bodyClass="">
          {byCustomer.length === 0 ? <EmptyState text="데이터가 없습니다" /> : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr><Th>거래처</Th><Th>등급</Th><Th className="text-right">건수</Th><Th className="text-right">수량</Th>
                  <Th className="text-right">공급가액</Th><Th className="w-24">비중</Th></tr></thead>
                <tbody>
                  {byCustomer.map(([id, v]) => {
                    const c = custMap.get(id);
                    return (
                      <tr key={id} className="transition-colors hover:bg-soft">
                        <Td className="font-semibold">{c?.name}</Td>
                        <Td className="text-muted">{c?.grade}</Td>
                        <Td className="tnum text-right">{v.n}</Td>
                        <Td className="tnum text-right">{num(v.qty)}</Td>
                        <Td className="tnum text-right font-semibold">{num(v.supply)}</Td>
                        <Td>
                          <div className="flex items-center gap-1.5">
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-soft-2">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${(v.supply / custMax) * 100}%` }} />
                            </div>
                            <span className="tnum w-9 text-right text-[10.5px] text-muted">{((v.supply / (totals.supply || 1)) * 100).toFixed(0)}%</span>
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

        <Panel title="품목별 집계" sub={`${byItem.length}개 품목`} icon={<Package className="h-3.5 w-3.5" />} bodyClass="">
          {byItem.length === 0 ? <EmptyState text="데이터가 없습니다" /> : (
            <div className="max-h-[520px] overflow-y-auto">
              <table className="w-full">
                <thead className="sticky top-0"><tr><Th>품번</Th><Th>품목</Th><Th>분류</Th><Th className="text-right">수량</Th>
                  <Th className="text-right">매출액</Th><Th className="w-20">비중</Th></tr></thead>
                <tbody>
                  {byItem.map(([id, v]) => {
                    const it = itemMap.get(id);
                    return (
                      <tr key={id} className="transition-colors hover:bg-soft">
                        <Td className="font-mono text-[11px]">{it?.code}</Td>
                        <Td className="font-semibold">{it?.name}</Td>
                        <Td className="text-muted">{it?.category}</Td>
                        <Td className="tnum text-right">{num(v.qty)}</Td>
                        <Td className="tnum text-right font-semibold">{num(v.amt)}</Td>
                        <Td>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-soft-2">
                            <div className="h-full rounded-full bg-dark" style={{ width: `${(v.amt / itemMax) * 100}%` }} />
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
      </div>

      <Toast msg={toast} />
    </div>
  );
}
