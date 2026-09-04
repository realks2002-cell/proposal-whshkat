"use client";

import { useEffect, useState } from "react";
import { ME_BUYER, Vehicle, VehicleStatus, topBid, won } from "@/lib/demo-uce/data";
import { useDemo } from "@/lib/demo-uce/store";
import { cn } from "@/lib/utils";
import { BackButton, Button, Card, Empty, SectionTitle, inputClass } from "./ui";
import {
  AccidentCard,
  BidTable,
  InspectionResult,
  PhotoStrip,
  SpecGrid,
  Timeline,
  VehicleHeader,
  VehicleListCard,
} from "./vehicle";
import { Gavel, TrendingUp } from "lucide-react";

const FILTERS = [
  { key: "new", label: "신규 매물" },
  { key: "final", label: "최종 입찰" },
  { key: "mine", label: "내 입찰" },
  { key: "all", label: "전체" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

const OPEN_R1: VehicleStatus[] = ["견적신청", "1차 입찰중"];

export function BuyerView() {
  const { state } = useDemo();
  const [filter, setFilter] = useState<FilterKey>("new");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const list = state.vehicles.filter((v) => {
    if (filter === "new") return OPEN_R1.includes(v.status);
    if (filter === "final") return v.status === "최종 입찰중";
    if (filter === "mine") return v.bids.some((b) => b.buyerId === ME_BUYER.id);
    return true;
  });

  const vehicle = state.vehicles.find((v) => v.id === selectedId) ?? list[0] ?? null;

  return (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      <div className={cn("min-w-0 space-y-2", selectedId && "hidden lg:block")}>
        <div className="flex gap-1 overflow-x-auto rounded-[5px] border border-line bg-surface p-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "flex-1 rounded-[5px] px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150",
                "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                filter === f.key ? "bg-primary text-white" : "text-muted hover:bg-soft hover:text-ink",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <Empty>해당 조건의 매물이 없습니다.</Empty>
        ) : (
          list.map((v) => {
            const round: 1 | 2 = v.status === "최종 입찰중" ? 2 : 1;
            const t = topBid(v, round);
            const mine = v.bids.find((b) => b.buyerId === ME_BUYER.id && b.round === round);
            return (
              <VehicleListCard
                key={v.id}
                vehicle={v}
                selected={vehicle?.id === v.id}
                onClick={() => setSelectedId(v.id)}
                meta={
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted">
                      {round === 2 ? "최종" : "1차"} 최고가 ·{" "}
                      <span className="tabular-nums">
                        {v.bids.filter((b) => b.round === round).length}건
                      </span>
                    </span>
                    <span
                      className={cn(
                        "font-bold tabular-nums",
                        mine && t && mine.amount === t.amount ? "text-primary" : "text-ink",
                      )}
                    >
                      {t ? won(t.amount) : "입찰 없음"}
                    </span>
                  </div>
                }
              />
            );
          })
        )}
      </div>

      <div className={cn("min-w-0", !selectedId && "hidden lg:block")}>
        {selectedId ? <BackButton onClick={() => setSelectedId(null)} /> : null}
        {vehicle ? (
          <BuyerDetail vehicle={vehicle} />
        ) : (
          <Empty>왼쪽 목록에서 매물을 선택하세요.</Empty>
        )}
      </div>
    </div>
  );
}

function BuyerDetail({ vehicle }: { vehicle: Vehicle }) {
  const round: 1 | 2 = vehicle.status === "최종 입찰중" ? 2 : 1;
  const biddable =
    vehicle.status === "최종 입찰중" || OPEN_R1.includes(vehicle.status);

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <VehicleHeader vehicle={vehicle} />
        <div className="mt-3">
          <SpecGrid vehicle={vehicle} />
        </div>
        {vehicle.note ? (
          <p className="mt-3 rounded-[5px] bg-soft px-3 py-2 text-xs leading-relaxed text-ink">
            {vehicle.note}
          </p>
        ) : null}
      </Card>

      <AccidentCard vehicle={vehicle} />
      <InspectionResult vehicle={vehicle} />

      <Card className="p-4">
        <SectionTitle icon={TrendingUp}>{round === 2 ? "최종 입찰 현황" : "1차 입찰 현황"}</SectionTitle>
        <BidTable vehicle={vehicle} round={round} maskNames />
      </Card>

      {biddable ? <BidForm vehicle={vehicle} round={round} /> : null}

      <PhotoStrip photos={vehicle.photos} />
      <Timeline vehicle={vehicle} />
    </div>
  );
}

function BidForm({ vehicle, round }: { vehicle: Vehicle; round: 1 | 2 }) {
  const { dispatch } = useDemo();
  const top = topBid(vehicle, round);
  const mine = vehicle.bids.find((b) => b.buyerId === ME_BUYER.id && b.round === round);
  const base = top ?? (round === 2 ? topBid(vehicle, 1) : null);
  const floor = base ? base.amount : Math.round(vehicle.estimate[0] / 100_000) * 100_000;
  const [amount, setAmount] = useState<number>(floor + 100_000);

  useEffect(() => {
    setAmount(floor + 100_000);
  }, [floor, vehicle.id]);

  const tooLow = !!top && amount <= top.amount;

  return (
    <Card className="border-primary/30 p-4">
      <SectionTitle icon={Gavel}>{round === 2 ? "최종(2차) 입찰" : "1차 입찰"}</SectionTitle>

      <div className="flex flex-wrap items-center gap-3">
        <input
          className={cn(inputClass, "max-w-[220px] flex-1 text-right text-base font-bold tabular-nums")}
          value={amount.toLocaleString("ko-KR")}
          inputMode="numeric"
          onChange={(e) => setAmount(Number(e.target.value.replace(/[^0-9]/g, "")) || 0)}
        />
        <span className="text-sm font-semibold text-muted">원</span>
        <div className="flex gap-1.5">
          {[100_000, 500_000, 1_000_000].map((step) => (
            <Button
              key={step}
              variant="outline"
              size="sm"
              onClick={() => setAmount((a) => a + step)}
            >
              +{(step / 10_000).toLocaleString("ko-KR")}만
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <span className="text-muted">
          현재 최고가{" "}
          <b className="text-ink tabular-nums">{top ? won(top.amount) : "없음"}</b>
        </span>
        {mine ? (
          <span className="text-muted">
            내 입찰 <b className="text-primary tabular-nums">{won(mine.amount)}</b>
          </span>
        ) : null}
        {tooLow ? <span className="font-semibold text-red-600">최고가보다 높은 금액을 입력하세요</span> : null}
      </div>

      <Button
        className="mt-3 w-full"
        disabled={tooLow || amount <= 0}
        onClick={() => dispatch({ type: "PLACE_BID", vehicleId: vehicle.id, round, amount })}
      >
        <Gavel className="size-4" />
        {mine ? "입찰가 수정" : "입찰하기"} · {ME_BUYER.name}
      </Button>
    </Card>
  );
}
