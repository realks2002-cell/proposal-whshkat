"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Wallet, PackageCheck, ClipboardList, Hospital, TrendingUp, ArrowRight } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { formatKRW, ORDER_FLOW, OrderStatus } from "@/lib/demo/data";
import { Card, PageHeader, StatusPill } from "@/components/demo/ui";

const STATUS_COLOR: Record<OrderStatus, string> = {
  발주완료: "#a3a3a3",
  출고완료: "#2563eb",
  배송중: "#2563EB",
  배송완료: "#10b981",
};

function Kpi({ Icon, label, value, sub }: { Icon: typeof Wallet; label: string; value: string; sub: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8792A2]">{label}</p>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#EEF3F8] text-[#425466]"><Icon className="h-4 w-4" /></span>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-[-0.01em] text-[#0A2540] tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-[#2563EB]">{sub}</p>
    </Card>
  );
}

export default function AdminDashboard() {
  const { state } = useDemo();

  const stats = useMemo(() => {
    const orders = state.orders;
    const totalAmount = orders.reduce((a, o) => a + o.total, 0);
    const approved = state.hospitals.filter((h) => h.status === "approved").length;

    const byHospital = new Map<string, number>();
    const byProduct = new Map<string, { name: string; qty: number }>();
    const byStatus = new Map<OrderStatus, number>();
    for (const o of orders) {
      byHospital.set(o.hospitalId, (byHospital.get(o.hospitalId) ?? 0) + o.total);
      byStatus.set(o.status, (byStatus.get(o.status) ?? 0) + 1);
      for (const it of o.items) {
        const cur = byProduct.get(it.productId) ?? { name: it.name, qty: 0 };
        cur.qty += it.qty;
        byProduct.set(it.productId, cur);
      }
    }
    const hospitalRows = [...byHospital.entries()]
      .map(([id, amt]) => ({ name: state.hospitals.find((h) => h.id === id)?.name ?? id, amt }))
      .sort((a, b) => b.amt - a.amt);
    const maxHospital = Math.max(1, ...hospitalRows.map((r) => r.amt));
    const topProducts = [...byProduct.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
    const maxProduct = Math.max(1, ...topProducts.map((p) => p.qty));

    return { totalAmount, approved, count: orders.length, hospitalRows, maxHospital, topProducts, maxProduct, byStatus };
  }, [state.orders, state.hospitals]);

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

  return (
    <div>
      <PageHeader
        eyebrow="Admin · Overview"
        title="통합 관리자 대시보드"
        desc="당월 발주 현황과 병원·상품 지표를 한눈에 봅니다."
        right={
          <Link href="/demo/admin/erp" className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]">
            ERP 엑셀 연동 <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi Icon={Wallet} label="총 발주액" value={formatKRW(stats.totalAmount)} sub={`전체 ${stats.count}건 누적`} />
        <Kpi Icon={ClipboardList} label="발주 건수" value={`${stats.count}건`} sub="누적 발주 처리" />
        <Kpi Icon={Hospital} label="거래 병원" value={`${stats.approved}곳`} sub="발주 거래처" />
        <Kpi Icon={PackageCheck} label="인기 상품 1위" value={stats.topProducts[0]?.name ?? "-"} sub={`${stats.topProducts[0]?.qty ?? 0}개 발주`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* 병원별 발주액 */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0A2540]">병원별 발주액</h2>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8792A2]">누적 기준</span>
          </div>
          <div className="mt-4 space-y-3">
            {stats.hospitalRows.map((r) => (
              <div key={r.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#425466]">{r.name}</span>
                  <span className="font-bold tabular-nums text-[#0A2540]">{formatKRW(r.amt)}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-[#EEF3F8] overflow-hidden">
                  <div className="h-full rounded-full bg-[#2563EB]" style={{ width: `${(r.amt / stats.maxHospital) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 상태 분포 */}
        <Card className="p-5">
          <h2 className="text-base font-bold text-[#0A2540]">발주 상태 분포</h2>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative h-28 w-28 shrink-0 rounded-full" style={{ background: `conic-gradient(${conic})` }}>
              <div className="absolute inset-[14px] grid place-items-center rounded-full bg-white">
                <span className="text-xl font-bold text-[#0A2540] tabular-nums">{state.orders.length}</span>
              </div>
            </div>
            <div className="space-y-1.5">
              {statusSegs.map(({ s, n }) => (
                <div key={s} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLOR[s] }} />
                  <span className="text-[#425466]">{s}</span>
                  <span className="font-bold tabular-nums text-[#0A2540]">{n}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* 인기 상품 */}
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#2563EB]" />
            <h2 className="text-base font-bold text-[#0A2540]">상품 인기 순위</h2>
          </div>
          <div className="mt-4 space-y-3">
            {stats.topProducts.map((p, i) => (
              <div key={p.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#425466]"><span className="mr-1.5 font-bold text-[#AAB7C4]">{i + 1}</span>{p.name}</span>
                  <span className="font-bold tabular-nums text-[#0A2540]">{p.qty}</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-[#EEF3F8] overflow-hidden">
                  <div className="h-full rounded-full bg-[#2563EB]" style={{ width: `${(p.qty / stats.maxProduct) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 최근 발주 */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0A2540]">최근 발주</h2>
            <Link href="/demo/admin/erp" className="text-xs font-bold text-[#697386] hover:text-[#2563EB]">ERP로 처리 →</Link>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E6E8EE] text-[11px] uppercase tracking-wider text-[#8792A2]">
                  <th className="py-2 text-left font-bold">주문번호</th>
                  <th className="py-2 text-left font-bold">병원</th>
                  <th className="py-2 text-left font-bold">상태</th>
                  <th className="py-2 text-right font-bold">금액</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF1F6]">
                {recent.map((o) => (
                  <tr key={o.id}>
                    <td className="py-2.5 font-mono text-xs font-bold text-[#0A2540]">{o.id}</td>
                    <td className="py-2.5 text-[#425466]">{state.hospitals.find((h) => h.id === o.hospitalId)?.name}</td>
                    <td className="py-2.5"><StatusPill status={o.status} /></td>
                    <td className="py-2.5 text-right font-semibold tabular-nums text-[#0A2540]">{formatKRW(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
