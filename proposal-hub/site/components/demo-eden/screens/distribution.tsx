"use client";

import { useMemo } from "react";
import { ShoppingCart, Wallet, TrendingUp, Percent } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-eden/store";
import { C, fmtWon, fmtEok } from "@/lib/demo-eden/data";
import { PageHeader, Card, SectionTitle, KpiCard, GroupBars, Badge, Table, Th, Td } from "../ui";

export default function DistributionScreen() {
  const { state } = useDemo();

  const rows = useMemo(
    () =>
      state.dist.map((d) => {
        const profit = d.sell - d.buy;
        const margin = d.sell > 0 ? (profit / d.sell) * 100 : 0;
        return { ...d, profit, margin };
      }),
    [state.dist],
  );

  const kpi = useMemo(() => {
    const buy = rows.reduce((s, d) => s + d.buy, 0);
    const sell = rows.reduce((s, d) => s + d.sell, 0);
    const profit = sell - buy;
    const margin = sell > 0 ? (profit / sell) * 100 : 0;
    return { buy, sell, profit, margin };
  }, [rows]);

  const chart = useMemo(
    () => ({
      points: rows.map((d) => ({ label: d.item })),
      series: [
        { key: "buy", name: "매입", color: C.slate, values: rows.map((d) => Math.round(d.buy / 1_000_000)) },
        { key: "sell", name: "매출", color: C.primary, values: rows.map((d) => Math.round(d.sell / 1_000_000)) },
      ],
    }),
    [rows],
  );

  return (
    <div className="space-y-5">
      <PageHeader title="유통 매입/매출" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard icon={ShoppingCart} label="총 매입" value={fmtEok(kpi.buy)} sub="누적 매입가" />
        <KpiCard icon={Wallet} label="총 매출" value={fmtEok(kpi.sell)} sub="누적 매출가" />
        <KpiCard icon={TrendingUp} label="매출이익" value={fmtEok(kpi.profit)} tone="accent" />
        <KpiCard icon={Percent} label="평균 이익률" value={`${kpi.margin.toFixed(1)}%`} sub="(매출-매입)/매출" />
      </div>

      <Card>
        <SectionTitle right={<span className="text-[11px] text-muted">{rows.length}건</span>}>매입/매출 거래 내역</SectionTitle>
        <Table>
          <thead>
            <tr>
              <Th>거래번호</Th>
              <Th>품목</Th>
              <Th>규격</Th>
              <Th>매입처</Th>
              <Th>매출처</Th>
              <Th className="text-right">매입가</Th>
              <Th className="text-right">매출가</Th>
              <Th className="text-right">이익</Th>
              <Th className="text-right">이익률</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.id}>
                <Td className="font-semibold text-primary">{d.id}</Td>
                <Td>
                  <Badge>{d.item}</Badge>
                </Td>
                <Td className="tabular-nums text-muted">{d.spec}</Td>
                <Td>{d.buyClient}</Td>
                <Td>{d.sellClient}</Td>
                <Td className="text-right tabular-nums">{fmtWon(d.buy)}</Td>
                <Td className="text-right tabular-nums">{fmtWon(d.sell)}</Td>
                <Td className="text-right font-semibold tabular-nums text-emerald-600">{fmtWon(d.profit)}</Td>
                <Td className={cn("text-right font-semibold tabular-nums", d.margin >= 12 ? "text-emerald-600" : "text-ink")}>
                  {d.margin.toFixed(1)}%
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      <Card>
        <SectionTitle>품목별 매입 vs 매출 (백만원)</SectionTitle>
        <GroupBars points={chart.points} series={chart.series} unit="백만" />
      </Card>
    </div>
  );
}
