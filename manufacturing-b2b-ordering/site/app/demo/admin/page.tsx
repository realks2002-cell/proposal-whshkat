"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Wallet, Layers, ClipboardList, Building2, Boxes, ArrowRight } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { formatKRW, ORDER_FLOW, OrderStatus } from "@/lib/demo/data";
import { Card, PageHeader, StatusPill } from "@/components/demo/ui";

const STATUS_COLOR: Record<OrderStatus, string> = {
  요청접수: "#A0A8B2",
  발주완료: "#F59E0B",
  배송중: "#EA580C",
  입고완료: "#10B981",
};

function Kpi({ Icon, label, value, sub }: { Icon: typeof Wallet; label: string; value: string; sub: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B93A0]">{label}</p>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#EEF0F3] text-[#3D4550]"><Icon className="h-4 w-4" /></span>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-[-0.01em] text-[#1A1F26] tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-[#EA580C]">{sub}</p>
    </Card>
  );
}

export default function AdminDashboard() {
  const { state } = useDemo();

  const stats = useMemo(() => {
    const orders = state.orders;
    const totalAmount = orders.reduce((a, o) => a + o.total, 0);

    const byAffiliate = new Map<string, { amt: number; count: number }>();
    const byProduct = new Map<string, { code: string; name: string; qty: number; affiliates: Set<string> }>();
    const byStatus = new Map<OrderStatus, number>();
    for (const o of orders) {
      const a = byAffiliate.get(o.affiliateId) ?? { amt: 0, count: 0 };
      a.amt += o.total; a.count += 1;
      byAffiliate.set(o.affiliateId, a);
      byStatus.set(o.status, (byStatus.get(o.status) ?? 0) + 1);
      for (const it of o.items) {
        const cur = byProduct.get(it.productId) ?? { code: it.code, name: it.name, qty: 0, affiliates: new Set<string>() };
        cur.qty += it.qty;
        cur.affiliates.add(o.affiliateId);
        byProduct.set(it.productId, cur);
      }
    }
    const affiliateRows = [...byAffiliate.entries()]
      .map(([id, v]) => ({ name: state.affiliates.find((c) => c.id === id)?.name ?? id, region: state.affiliates.find((c) => c.id === id)?.region ?? "", ...v }))
      .sort((a, b) => b.amt - a.amt);
    const maxAffiliate = Math.max(1, ...affiliateRows.map((r) => r.amt));

    const demand = [...byProduct.values()]
      .map((p) => ({ code: p.code, name: p.name, qty: p.qty, sites: p.affiliates.size }))
      .sort((a, b) => b.qty - a.qty);
    const maxDemand = Math.max(1, ...demand.map((d) => d.qty));

    return { totalAmount, count: orders.length, affiliateRows, maxAffiliate, demand, maxDemand, byStatus, affiliateCount: byAffiliate.size };
  }, [state.orders, state.affiliates]);

  const recent = [...state.orders].slice(0, 6);

  // 상태 분포 conic-gradient
  const statusSegs = ORDER_FLOW.map((s) => ({ s, n: stats.byStatus.get(s) ?? 0 }));
  const totalCount = Math.max(1, statusSegs.reduce((a, x) => a + x.n, 0));
  let acc = 0;
  const conic = statusSegs
    .map(({ s, n }) => {
      const from = (acc / totalCount) * 100;
      acc += n;
      const to = (acc / totalCount) * 100;
      return `${STATUS_COLOR[s]} ${from}% ${to}%`;
    })
    .join(", ");

  const top = stats.demand[0];

  return (
    <div>
      <PageHeader
        eyebrow="Procurement · Overview"
        title="구매요청 통합 집계"
        desc="전국 계열사가 올린 구매요청을 본사 구매팀이 한곳에서 집계하고, 같은 품목을 묶어 통합 발주합니다."
        right={
          <Link href="/demo/admin/erp" className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C2410C]">
            ERP 엑셀 생성 <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi Icon={Wallet} label="총 구매요청액" value={formatKRW(stats.totalAmount)} sub={`전체 ${stats.count}건 집계`} />
        <Kpi Icon={ClipboardList} label="구매요청 건수" value={`${stats.count}건`} sub="누적 요청 처리" />
        <Kpi Icon={Building2} label="참여 계열사" value={`${stats.affiliateCount}곳`} sub="요청 제출 계열사" />
        <Kpi Icon={Layers} label="통합 수요 1위" value={top?.name ?? "-"} sub={`${stats.demand[0]?.sites ?? 0}개 계열사 · ${top?.qty ?? 0}개`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* 계열사별 구매요청 집계 */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#1A1F26]">계열사별 구매요청 집계</h2>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B93A0]">건수 · 금액</span>
          </div>
          <div className="mt-4 space-y-3">
            {stats.affiliateRows.map((r) => (
              <div key={r.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#3D4550]"><span className="mr-1.5 rounded bg-[#EEF0F3] px-1.5 py-0.5 text-[10px] font-bold text-[#5B6470]">{r.region}</span>{r.name}</span>
                  <span className="text-[#1A1F26]"><span className="mr-2 text-xs text-[#8B93A0] tabular-nums">{r.count}건</span><span className="font-bold tabular-nums">{formatKRW(r.amt)}</span></span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-[#EEF0F3] overflow-hidden">
                  <div className="h-full rounded-full bg-[#EA580C]" style={{ width: `${(r.amt / stats.maxAffiliate) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 요청 상태 분포 */}
        <Card className="p-5">
          <h2 className="text-base font-bold text-[#1A1F26]">요청 처리 상태</h2>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative h-28 w-28 shrink-0 rounded-full" style={{ background: `conic-gradient(${conic})` }}>
              <div className="absolute inset-[14px] grid place-items-center rounded-full bg-white">
                <span className="text-xl font-bold text-[#1A1F26] tabular-nums">{state.orders.length}</span>
              </div>
            </div>
            <div className="space-y-1.5">
              {statusSegs.map(({ s, n }) => (
                <div key={s} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLOR[s] }} />
                  <span className="text-[#3D4550]">{s}</span>
                  <span className="font-bold tabular-nums text-[#1A1F26]">{n}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* 품목별 통합 수요 집계 — 핵심 */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Boxes className="h-4 w-4 text-[#EA580C]" />
            <h2 className="text-base font-bold text-[#1A1F26]">품목별 통합 수요 집계</h2>
            <span className="ml-1 rounded-md bg-[#EA580C]/10 px-2 py-0.5 text-[11px] font-bold text-[#EA580C]">통합 발주 대상</span>
          </div>
          <p className="mt-1 text-xs text-[#8B93A0]">여러 계열사가 요청한 같은 품목을 합산합니다. 한 번에 묶어 발주하면 단가·물류를 절감합니다.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E3E6EA] text-[11px] uppercase tracking-wider text-[#8B93A0]">
                  <th className="py-2 text-left font-bold">품번 · 품명</th>
                  <th className="py-2 text-center font-bold">요청 계열사</th>
                  <th className="py-2 text-right font-bold">통합 수량</th>
                  <th className="py-2 text-left font-bold pl-4 w-[30%]">비중</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F3]">
                {stats.demand.map((d) => (
                  <tr key={d.code}>
                    <td className="py-2.5"><span className="font-mono text-[11px] font-bold text-[#EA580C]">{d.code}</span> <span className="text-[#3D4550]">{d.name}</span></td>
                    <td className="py-2.5 text-center">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF0F3] px-2 py-0.5 text-xs font-semibold text-[#3D4550]"><Building2 className="h-3 w-3" /> {d.sites}곳</span>
                    </td>
                    <td className="py-2.5 text-right font-bold tabular-nums text-[#1A1F26]">{d.qty.toLocaleString()}</td>
                    <td className="py-2.5 pl-4">
                      <div className="h-2 rounded-full bg-[#EEF0F3] overflow-hidden">
                        <div className="h-full rounded-full bg-[#1A1F26]" style={{ width: `${(d.qty / stats.maxDemand) * 100}%` }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* 최근 구매요청 */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#1A1F26]">최근 구매요청</h2>
            <Link href="/demo/admin/erp" className="text-xs font-bold text-[#5B6470] hover:text-[#EA580C]">ERP →</Link>
          </div>
          <div className="mt-3 space-y-2">
            {recent.map((o) => (
              <div key={o.id} className="flex items-center justify-between gap-2 rounded-lg border border-[#EEF0F3] bg-[#FAFBFC] px-3 py-2">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold text-[#1A1F26]">{o.id}</p>
                  <p className="truncate text-xs text-[#5B6470]">{state.affiliates.find((c) => c.id === o.affiliateId)?.name}</p>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <StatusPill status={o.status} />
                  <span className="text-[11px] font-semibold tabular-nums text-[#3D4550]">{formatKRW(o.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
