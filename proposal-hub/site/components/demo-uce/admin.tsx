"use client";

import { useEffect, useMemo, useState } from "react";
import { Vehicle, computePayout, deductionTotal, topBid, won } from "@/lib/demo-uce/data";
import { useDemo } from "@/lib/demo-uce/store";
import { cn } from "@/lib/utils";
import { Button, Card, Empty, SectionTitle, StatusPill } from "./ui";
import { BidTable, InspectionResult } from "./vehicle";
import { Calculator, CheckCircle2, Percent, Send, SlidersHorizontal, Table2 } from "lucide-react";

export function AdminView() {
  const { state, dispatch } = useDemo();
  const { marginRate, fee } = state.settings;

  const pending = useMemo(
    () => state.vehicles.filter((v) => v.status === "최종 입찰중" && topBid(v, 2)),
    [state.vehicles],
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => {
    if (!pending.some((v) => v.id === selectedId)) setSelectedId(pending[0]?.id ?? null);
  }, [pending, selectedId]);

  const selected = pending.find((v) => v.id === selectedId) ?? null;

  const confirmed = state.vehicles.filter((v) => v.status === "매입 확정");
  const totalMargin = confirmed.reduce((s, v) => s + (v.offer ? v.offer.margin + v.offer.fee : 0), 0);
  const totalPayout = confirmed.reduce((s, v) => s + (v.offer?.payout ?? 0), 0);
  const liveBids = state.vehicles.filter(
    (v) => v.status === "1차 입찰중" || v.status === "최종 입찰중",
  ).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <KpiCard label="진행중 경매" value={`${liveBids}건`} />
        <KpiCard label="승인 대기" value={`${pending.length}건`} tone="primary" />
        <KpiCard label="확정 매입 총액" value={won(totalPayout)} />
        <KpiCard label="누적 플랫폼 수익" value={won(totalMargin)} tone="accent" />
      </div>

      <Card className="p-4">
        <SectionTitle icon={SlidersHorizontal}>견적 자동화 설정</SectionTitle>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                <Percent className="size-3.5" />
                플랫폼 수익률
              </span>
              <span className="text-lg font-bold text-primary tabular-nums">{marginRate.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={15}
              step={0.5}
              value={marginRate}
              onChange={(e) =>
                dispatch({ type: "SET_SETTINGS", settings: { marginRate: Number(e.target.value) } })
              }
              className="w-full accent-primary focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
              aria-label="플랫폼 수익률"
            />
            <div className="mt-1 flex justify-between text-[11px] text-muted tabular-nums">
              <span>0%</span>
              <span>15%</span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-muted">수수료 (정액)</span>
              <span className="text-lg font-bold text-primary tabular-nums">{won(fee)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={600_000}
              step={50_000}
              value={fee}
              onChange={(e) => dispatch({ type: "SET_SETTINGS", settings: { fee: Number(e.target.value) } })}
              className="w-full accent-primary focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
              aria-label="수수료"
            />
            <div className="mt-1 flex justify-between text-[11px] text-muted tabular-nums">
              <span>0원</span>
              <span>600,000원</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid items-start gap-4 lg:grid-cols-[1fr_380px]">
        <Card className="p-4">
          <SectionTitle icon={Calculator}>
            승인 대기 매물
            <span className="ml-1 text-xs font-medium text-muted tabular-nums">{pending.length}건</span>
          </SectionTitle>
          {pending.length === 0 ? (
            <Empty>승인 대기 중인 매물이 없습니다.</Empty>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th className="px-2 py-2 text-left text-xs font-semibold text-muted">차량</th>
                    <th className="px-2 py-2 text-right text-xs font-semibold text-muted">최종 입찰가</th>
                    <th className="px-2 py-2 text-right text-xs font-semibold text-muted">검수 감가</th>
                    <th className="px-2 py-2 text-right text-xs font-semibold text-muted">플랫폼 수익</th>
                    <th className="px-2 py-2 text-right text-xs font-semibold text-muted">매입가</th>
                  </tr>
                </thead>
                <tbody>
                  {pending.map((v) => {
                    const bid = topBid(v, 2)!.amount;
                    const ded = deductionTotal(v.inspection?.checked ?? []);
                    const { margin, payout } = computePayout(bid, ded, marginRate, fee);
                    const on = v.id === selectedId;
                    return (
                      <tr
                        key={v.id}
                        onClick={() => setSelectedId(v.id)}
                        className={cn(
                          "cursor-pointer border-b border-line/60 transition-colors duration-150",
                          on ? "bg-primary/5" : "hover:bg-soft/60",
                        )}
                      >
                        <td className="px-2 py-2">
                          <div className="font-semibold text-ink">{v.model}</div>
                          <div className="text-xs text-muted tabular-nums">{v.plate}</div>
                        </td>
                        <td className="px-2 py-2 text-right font-medium text-ink tabular-nums">
                          {bid.toLocaleString("ko-KR")}
                        </td>
                        <td className="px-2 py-2 text-right text-red-600 tabular-nums">
                          −{ded.toLocaleString("ko-KR")}
                        </td>
                        <td className="px-2 py-2 text-right text-red-600 tabular-nums">
                          −{margin.toLocaleString("ko-KR")}
                        </td>
                        <td className="px-2 py-2 text-right text-base font-bold text-primary tabular-nums">
                          {payout.toLocaleString("ko-KR")}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {selected ? <CalcPanel vehicle={selected} /> : <Empty>승인 대기 매물이 없습니다.</Empty>}
      </div>

      {selected ? (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <Card className="p-4">
            <SectionTitle icon={Table2}>{selected.model} 최종 입찰</SectionTitle>
            <BidTable vehicle={selected} round={2} />
          </Card>
          <InspectionResult vehicle={selected} />
        </div>
      ) : null}

      <Card className="p-4">
        <SectionTitle icon={Table2}>전체 매물</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="px-2 py-2 text-left text-xs font-semibold text-muted">차량</th>
                <th className="px-2 py-2 text-left text-xs font-semibold text-muted">상태</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-muted">주행거리</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-muted">입찰</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-muted">최고가</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-muted">제시 매입가</th>
              </tr>
            </thead>
            <tbody>
              {state.vehicles.map((v) => {
                const t = topBid(v, 2) ?? topBid(v, 1);
                return (
                  <tr key={v.id} className="border-b border-line/60">
                    <td className="px-2 py-2">
                      <div className="font-semibold text-ink">{v.model}</div>
                      <div className="text-xs text-muted tabular-nums">{v.plate}</div>
                    </td>
                    <td className="px-2 py-2">
                      <StatusPill status={v.status} />
                    </td>
                    <td className="px-2 py-2 text-right text-ink tabular-nums">
                      {v.mileage.toLocaleString("ko-KR")}
                    </td>
                    <td className="px-2 py-2 text-right text-ink tabular-nums">{v.bids.length}</td>
                    <td className="px-2 py-2 text-right font-medium text-ink tabular-nums">
                      {t ? t.amount.toLocaleString("ko-KR") : "—"}
                    </td>
                    <td className="px-2 py-2 text-right font-bold text-primary tabular-nums">
                      {v.offer ? v.offer.payout.toLocaleString("ko-KR") : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function KpiCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "primary" | "accent";
}) {
  return (
    <Card className="p-3">
      <div className="text-xs font-medium text-muted">{label}</div>
      <div
        className={cn(
          "mt-1 text-base font-bold tabular-nums sm:text-lg",
          tone === "primary" && "text-primary",
          tone === "accent" && "text-accent",
          tone === "default" && "text-ink",
        )}
      >
        {value}
      </div>
    </Card>
  );
}

function CalcPanel({ vehicle }: { vehicle: Vehicle }) {
  const { state, dispatch } = useDemo();
  const { marginRate, fee } = state.settings;
  const bid = topBid(vehicle, 2)!.amount;
  const ded = deductionTotal(vehicle.inspection?.checked ?? []);
  const { margin, payout } = computePayout(bid, ded, marginRate, fee);

  const seg = (n: number) => `${Math.max(0, (n / bid) * 100)}%`;

  return (
    <Card className="flex flex-col p-4">
      <SectionTitle icon={Calculator}>매입가 산출</SectionTitle>

      <div className="text-sm font-semibold text-ink">{vehicle.model}</div>
      <div className="text-xs text-muted tabular-nums">{vehicle.plate}</div>

      <div className="mt-3 space-y-2 rounded-[5px] border border-line bg-soft/40 p-3">
        <CalcRow label="최종 입찰가" value={bid} sign="+" strong />
        <CalcRow label="현장 검수 감가" value={ded} sign="−" />
        <CalcRow label={`플랫폼 수익 (${marginRate.toFixed(1)}%)`} value={margin} sign="−" />
        <CalcRow label="수수료" value={fee} sign="−" />
        <div className="border-t border-line pt-2">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold text-ink">소비자 최종 매입가</span>
            <span className="text-xl font-bold text-primary tabular-nums">{won(payout)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3">
        <div className="flex h-2.5 w-full overflow-hidden rounded-[5px] bg-line">
          <div
            className="bg-primary transition-[width] duration-200"
            style={{ width: seg(payout) }}
            title="소비자 매입가"
          />
          <div
            className="bg-red-400 transition-[width] duration-200"
            style={{ width: seg(ded) }}
            title="검수 감가"
          />
          <div
            className="bg-accent transition-[width] duration-200"
            style={{ width: seg(margin) }}
            title="플랫폼 수익"
          />
          <div
            className="bg-amber-400 transition-[width] duration-200"
            style={{ width: seg(fee) }}
            title="수수료"
          />
        </div>
        <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted">
          <Legend color="bg-primary" label="매입가" />
          <Legend color="bg-red-400" label="검수 감가" />
          <Legend color="bg-accent" label="플랫폼 수익" />
          <Legend color="bg-amber-400" label="수수료" />
        </div>
      </div>

      <Button
        className="mt-4 w-full"
        variant="accent"
        onClick={() => dispatch({ type: "APPROVE_OFFER", vehicleId: vehicle.id })}
      >
        <Send className="size-4" />
        승인 · 소비자에게 제시
      </Button>

      {vehicle.offer ? (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-accent">
          <CheckCircle2 className="size-3.5" />
          직전 제시 {won(vehicle.offer.payout)}
        </div>
      ) : null}
    </Card>
  );
}

function CalcRow({
  label,
  value,
  sign,
  strong,
}: {
  label: string;
  value: number;
  sign: "+" | "−";
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className={cn("text-xs", strong ? "font-semibold text-ink" : "text-muted")}>{label}</span>
      <span
        className={cn(
          "text-sm tabular-nums",
          sign === "−" ? "font-semibold text-red-600" : "font-bold text-ink",
        )}
      >
        {sign === "−" ? "−" : ""}
        {value.toLocaleString("ko-KR")}원
      </span>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className={cn("size-2 rounded-[2px]", color)} />
      {label}
    </span>
  );
}
