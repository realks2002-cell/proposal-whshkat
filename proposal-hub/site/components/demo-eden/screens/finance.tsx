"use client";

import { useMemo } from "react";
import { Banknote, AlertCircle, HandCoins, TrendingUp } from "lucide-react";
import { useDemo } from "@/lib/demo-eden/store";
import { C, projectFinance, fmtWon, fmtEok } from "@/lib/demo-eden/data";
import { PageHeader, Card, SectionTitle, KpiCard, HBarList, ProgressBar, Badge, Table, Th, Td } from "../ui";

export default function FinanceScreen() {
  const { state } = useDemo();

  const rows = useMemo(
    () =>
      state.projects.map((p) => {
        const f = projectFinance(p, state.fx);
        const billed = f.revenue * (p.billedRatio / 100);
        const received = f.revenue * (p.receivedRatio / 100);
        return {
          p,
          revenue: f.revenue,
          profit: f.profit,
          billed,
          received,
          outstanding: billed - received,
        };
      }),
    [state.projects, state.fx],
  );

  const kpi = useMemo(() => {
    const revenue = rows.reduce((s, r) => s + r.revenue, 0);
    const billed = rows.reduce((s, r) => s + r.billed, 0);
    const received = rows.reduce((s, r) => s + r.received, 0);
    const outstanding = rows.reduce((s, r) => s + r.outstanding, 0);
    const profit = rows.reduce((s, r) => s + r.profit, 0);
    const collectRate = billed > 0 ? (received / billed) * 100 : 0;
    return { revenue, outstanding, collectRate, profit };
  }, [rows]);

  const profitBars = useMemo(() => rows.map((r) => ({ name: r.p.code, value: r.profit })), [rows]);

  return (
    <div className="space-y-5">
      <PageHeader title="자금 · 손익" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard icon={Banknote} label="총 매출(KRW)" value={fmtEok(kpi.revenue)} sub="환산 매출 합계" />
        <KpiCard icon={AlertCircle} label="미수금 총액" value={fmtEok(kpi.outstanding)} sub="청구 - 수금" tone="accent" />
        <KpiCard icon={HandCoins} label="수금률" value={`${kpi.collectRate.toFixed(0)}%`} sub="수금/청구" />
        <KpiCard icon={TrendingUp} label="예상 손익" value={fmtEok(kpi.profit)} sub="매출 - 원가" />
      </div>

      <Card>
        <SectionTitle right={<span className="text-[11px] text-muted">외화 프로젝트는 원화 환산 표기</span>}>
          프로젝트별 기성 청구 / 수금 현황
        </SectionTitle>
        <Table>
          <thead>
            <tr>
              <Th>코드</Th>
              <Th>통화</Th>
              <Th className="text-right">매출(KRW)</Th>
              <Th className="w-36">청구율</Th>
              <Th className="text-right">청구액</Th>
              <Th className="w-36">수금율</Th>
              <Th className="text-right">수금액</Th>
              <Th className="text-right">미수금</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.p.id}>
                <Td className="font-semibold text-primary">{r.p.code}</Td>
                <Td>
                  <Badge color={r.p.currency === "KRW" ? C.slate : C.sky}>{r.p.currency}</Badge>
                </Td>
                <Td className="text-right font-semibold tabular-nums">{fmtEok(r.revenue)}</Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <ProgressBar value={r.p.billedRatio} className="w-20" color={C.primary} />
                    <span className="w-8 text-right tabular-nums text-muted">{r.p.billedRatio}%</span>
                  </div>
                </Td>
                <Td className="text-right tabular-nums">{fmtWon(r.billed)}</Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <ProgressBar value={r.p.receivedRatio} className="w-20" color={C.emerald} />
                    <span className="w-8 text-right tabular-nums text-muted">{r.p.receivedRatio}%</span>
                  </div>
                </Td>
                <Td className="text-right tabular-nums text-emerald-600">{fmtWon(r.received)}</Td>
                <Td className="text-right font-semibold tabular-nums text-rose-600">{fmtWon(r.outstanding)}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      <Card>
        <SectionTitle>프로젝트별 예상 손익</SectionTitle>
        <HBarList data={profitBars} fmt={fmtEok} />
      </Card>
    </div>
  );
}
