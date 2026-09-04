"use client";

import { useMemo } from "react";
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from "lucide-react";
import { useDemo, customerName, manufacturerName } from "@/lib/demo/store";
import { toKRW, fmtMoney, quoteTotal, poTotal } from "@/lib/demo/data";
import { Card, KpiCard, PageHeader, StatusPill } from "@/components/demo/ui";

export default function FinancePage() {
  const { state } = useDemo();

  const f = useMemo(() => {
    const sales = state.quotes.filter((q) => q.status === "accepted").reduce((s, q) => s + toKRW(quoteTotal(q), q.currency), 0);
    const buy = state.orders.reduce((s, o) => s + toKRW(poTotal(o), o.currency), 0);
    const paid = state.orders.filter((o) => o.status === "done").reduce((s, o) => s + toKRW(poTotal(o), o.currency), 0);
    const unpaid = state.orders.filter((o) => o.status !== "done").reduce((s, o) => s + toKRW(poTotal(o), o.currency), 0);

    // 월별 매입/매출
    const months = ["2026-04", "2026-05", "2026-06"];
    const byMonth = months.map((m) => ({
      m,
      sales: state.quotes.filter((q) => q.status === "accepted" && q.date.startsWith(m)).reduce((s, q) => s + toKRW(quoteTotal(q), q.currency), 0),
      buy: state.orders.filter((o) => o.date.startsWith(m)).reduce((s, o) => s + toKRW(poTotal(o), o.currency), 0),
    }));

    // 거래처별 매출
    const byCustomer = state.customers.map((c) => ({
      name: c.name,
      amt: state.quotes.filter((q) => q.status === "accepted" && q.customerId === c.id).reduce((s, q) => s + toKRW(quoteTotal(q), q.currency), 0),
    })).filter((x) => x.amt > 0).sort((a, b) => b.amt - a.amt);

    return { sales, buy, profit: sales - buy, paid, unpaid, byMonth, byCustomer };
  }, [state]);

  const maxMonth = Math.max(...f.byMonth.flatMap((x) => [x.sales, x.buy]), 1);
  const paidPct = f.paid + f.unpaid > 0 ? Math.round((f.paid / (f.paid + f.unpaid)) * 100) : 0;

  return (
    <div className="space-y-5">
      <PageHeader title="매입·매출 재무" desc="월별 매입/매출과 선지급(지급완료)·미지급 현황. 통화는 KRW 환산(데모 고정환율)." />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="총 매출(수주)" value={fmtMoney(f.sales, "KRW")} sub="수주확정 견적 합" icon={<TrendingUp className="h-4 w-4" />} color="green" />
        <KpiCard label="총 매입(발주)" value={fmtMoney(f.buy, "KRW")} sub="발주 합계" icon={<TrendingDown className="h-4 w-4" />} color="amber" />
        <KpiCard label="매출 총이익" value={fmtMoney(f.profit, "KRW")} sub="매출 − 매입" icon={<PiggyBank className="h-4 w-4" />} color="blue" />
        <KpiCard label="미지급 잔액" value={fmtMoney(f.unpaid, "KRW")} sub="미완료 발주" icon={<Wallet className="h-4 w-4" />} color="red" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* 월별 매입/매출 막대 */}
        <Card className="lg:col-span-2">
          <div className="border-b border-[#E2E2E2] px-4 py-3"><h2 className="text-sm font-semibold tracking-tight">월별 매입·매출</h2></div>
          <div className="space-y-4 p-4">
            {f.byMonth.map((row) => (
              <div key={row.m}>
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#6B7280]">
                  <span className="font-semibold">{row.m}</span>
                  <span className="tabular-nums">매출 {fmtMoney(row.sales, "KRW")} · 매입 {fmtMoney(row.buy, "KRW")}</span>
                </div>
                <div className="space-y-1">
                  <Bar label="매출" value={row.sales} max={maxMonth} color="#326891" />
                  <Bar label="매입" value={row.buy} max={maxMonth} color="#326891" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 선지급/미지급 도넛 */}
        <Card>
          <div className="border-b border-[#E2E2E2] px-4 py-3"><h2 className="text-sm font-semibold tracking-tight">지급 현황</h2></div>
          <div className="flex flex-col items-center gap-3 p-4">
            <div className="relative h-36 w-36">
              <div className="h-full w-full rounded-full" style={{ background: `conic-gradient(#326891 0% ${paidPct}%, #326891 ${paidPct}% 100%)` }} />
              <div className="absolute inset-[18%] flex flex-col items-center justify-center rounded-full bg-white">
                <span className="text-2xl font-bold tabular-nums text-[#121212]">{paidPct}%</span>
                <span className="text-[10px] text-[#6B7280]">지급완료</span>
              </div>
            </div>
            <div className="w-full space-y-1.5">
              <Legend color="#326891" label="선지급(지급완료)" value={fmtMoney(f.paid, "KRW")} />
              <Legend color="#326891" label="미지급 잔액" value={fmtMoney(f.unpaid, "KRW")} />
            </div>
          </div>
        </Card>
      </div>

      {/* 미지급 발주 리스트 + 거래처별 매출 */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <div className="border-b border-[#E2E2E2] px-4 py-3"><h2 className="text-sm font-semibold tracking-tight">미지급 발주</h2></div>
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead><tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]"><Th>발주번호</Th><Th>제조사</Th><Th>상태</Th><Th className="text-right">금액(KRW)</Th></tr></thead>
            <tbody>
              {state.orders.filter((o) => o.status !== "done").map((o) => (
                <tr key={o.id} className="border-t border-[#E2E2E2]">
                  <Td className="font-mono font-medium">{o.no}</Td>
                  <Td className="text-[#4B5563]">{manufacturerName(state, o.manufacturerId)}</Td>
                  <Td><StatusPill tone="warning">미지급</StatusPill></Td>
                  <Td className="text-right font-semibold tabular-nums">{fmtMoney(toKRW(poTotal(o), o.currency), "KRW")}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <div className="border-b border-[#E2E2E2] px-4 py-3"><h2 className="text-sm font-semibold tracking-tight">거래처별 매출</h2></div>
          <div className="space-y-3 p-4">
            {f.byCustomer.map((c) => {
              const pct = Math.round((c.amt / (f.byCustomer[0]?.amt || 1)) * 100);
              return (
                <div key={c.name}>
                  <div className="mb-1 flex items-center justify-between text-[12px]">
                    <span className="truncate font-medium text-[#121212]">{c.name}</span>
                    <span className="tabular-nums text-[#6B7280]">{fmtMoney(c.amt, "KRW")}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F7F5]"><div className="h-full rounded-full bg-[#326891]" style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
            {f.byCustomer.length === 0 && <p className="py-6 text-center text-[12px] text-[#9CA3AF]">수주확정 매출이 없습니다</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Bar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="flex items-center gap-2">
      <span className="w-7 shrink-0 text-[10px] text-[#6B7280]">{label}</span>
      <div className="h-4 flex-1 overflow-hidden rounded-[2px] bg-[#F7F7F5]">
        <div className="h-full rounded-[2px]" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}
function Legend({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[12px]">
      <span className="flex items-center gap-1.5 text-[#6B7280]"><span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: color }} /> {label}</span>
      <span className="font-semibold tabular-nums text-[#121212]">{value}</span>
    </div>
  );
}
function Th({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <th className={`px-4 py-2.5 text-left font-semibold ${className}`}>{children}</th>;
}
function Td({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}
