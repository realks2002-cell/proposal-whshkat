"use client";

import {
  Bid,
  DEDUCTION_ITEMS,
  ME_BUYER,
  Vehicle,
  deductionTotal,
  km,
  topBid,
  won,
} from "@/lib/demo-uce/data";
import { cn } from "@/lib/utils";
import { Card, PhotoTile, SectionTitle, StatusPill } from "./ui";
import { ClipboardCheck, FileText, Gauge, History, Images, Users } from "lucide-react";

export function VehicleListCard({
  vehicle,
  selected,
  onClick,
  meta,
}: {
  vehicle: Vehicle;
  selected: boolean;
  onClick: () => void;
  meta?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full rounded-[5px] border bg-surface p-3 text-left transition-colors duration-150",
        "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
        selected ? "border-primary ring-1 ring-primary/30" : "border-line hover:border-primary/50",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-sm font-bold text-ink">{vehicle.model}</div>
          <div className="mt-0.5 text-xs text-muted tabular-nums">
            {vehicle.plate} · {vehicle.year}년 · {km(vehicle.mileage)}
          </div>
        </div>
        <StatusPill status={vehicle.status} />
      </div>
      {meta ? <div className="mt-2 border-t border-line pt-2">{meta}</div> : null}
    </button>
  );
}

export function VehicleHeader({ vehicle }: { vehicle: Vehicle }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold tracking-tight text-ink">{vehicle.model}</h2>
          <StatusPill status={vehicle.status} />
        </div>
        <div className="mt-1 text-sm text-muted tabular-nums">
          {vehicle.plate} · {vehicle.year}년식 · {km(vehicle.mileage)} · {vehicle.color}
        </div>
      </div>
      {vehicle.round > 1 ? (
        <span className="rounded-[5px] border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
          {vehicle.round}회차 재경매
        </span>
      ) : null}
    </div>
  );
}

export function SpecGrid({ vehicle }: { vehicle: Vehicle }) {
  const items = [
    ["차종", vehicle.model],
    ["연식", `${vehicle.year}년`],
    ["배기량", `${vehicle.engineCc.toLocaleString("ko-KR")}cc`],
    ["최초등록일", vehicle.firstRegistered],
    ["연료", vehicle.fuel],
    ["변속기", vehicle.transmission],
    ["주행거리", km(vehicle.mileage)],
    ["색상", vehicle.color],
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-0 sm:grid-cols-4">
      {items.map(([k, v]) => (
        <div key={k} className="border-b border-line py-2">
          <dt className="text-[11px] font-medium text-muted">{k}</dt>
          <dd className="mt-0.5 text-sm font-semibold text-ink tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function AccidentCard({ vehicle }: { vehicle: Vehicle }) {
  const a = vehicle.accident;
  const rows: [string, string][] = [
    ["사고 이력", `${a.records}건`],
    ["내 차 피해액", won(a.myRepair)],
    ["상대 차 피해액", won(a.otherRepair)],
    ["소유자 변경", `${a.owners}회`],
    ["용도 이력", a.usage],
    ["침수 이력", a.flood ? "있음" : "없음"],
  ];
  return (
    <Card className="p-4">
      <SectionTitle icon={FileText}>카히스토리 요약</SectionTitle>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <tbody>
            {rows.map(([k, v], i) => (
              <tr key={k} className={i % 2 ? "bg-soft/40" : ""}>
                <th scope="row" className="w-1/2 px-2 py-1.5 text-left text-xs font-medium text-muted">
                  {k}
                </th>
                <td className="px-2 py-1.5 text-right font-semibold text-ink tabular-nums">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export function PhotoStrip({ photos, title = "차량 사진" }: { photos: string[]; title?: string }) {
  return (
    <Card className="p-4">
      <SectionTitle icon={Images}>
        {title}
        <span className="ml-1 text-xs font-medium text-muted tabular-nums">{photos.length}장</span>
      </SectionTitle>
      {photos.length === 0 ? (
        <div className="rounded-[5px] border border-dashed border-line py-8 text-center text-xs text-muted">
          등록된 사진 없음
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {photos.map((p) => (
            <PhotoTile key={p} label={p} />
          ))}
        </div>
      )}
    </Card>
  );
}

export function InspectionResult({ vehicle }: { vehicle: Vehicle }) {
  const ins = vehicle.inspection;
  if (!ins || !ins.completedAt) return null;
  const items = DEDUCTION_ITEMS.filter((i) => ins.checked.includes(i.key));
  const total = deductionTotal(ins.checked);
  return (
    <Card className="p-4">
      <SectionTitle icon={ClipboardCheck} right={<span className="text-xs text-muted tabular-nums">{ins.completedAt}</span>}>
        현장 검수 결과
      </SectionTitle>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[260px] text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="px-2 py-1.5 text-left text-xs font-semibold text-muted">감가 항목</th>
              <th className="px-2 py-1.5 text-right text-xs font-semibold text-muted">감가액</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-2 py-4 text-center text-xs text-muted">
                  감가 항목 없음
                </td>
              </tr>
            ) : (
              items.map((i) => (
                <tr key={i.key} className="border-b border-line/60">
                  <td className="px-2 py-1.5 text-ink">{i.label}</td>
                  <td className="px-2 py-1.5 text-right font-semibold text-red-600 tabular-nums">
                    −{i.amount.toLocaleString("ko-KR")}원
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr>
              <td className="px-2 py-2 text-xs font-semibold text-muted">감가 합계</td>
              <td className="px-2 py-2 text-right text-base font-bold text-red-600 tabular-nums">
                −{total.toLocaleString("ko-KR")}원
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      {ins.memo ? (
        <p className="mt-2 rounded-[5px] bg-soft px-3 py-2 text-xs leading-relaxed text-ink">{ins.memo}</p>
      ) : null}
      {ins.photos.length ? (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {ins.photos.map((p) => (
            <PhotoTile key={p} label={p} />
          ))}
        </div>
      ) : null}
    </Card>
  );
}

export function BidTable({
  vehicle,
  round,
  maskNames = false,
  showMine = true,
}: {
  vehicle: Vehicle;
  round: 1 | 2;
  maskNames?: boolean;
  showMine?: boolean;
}) {
  const bids: Bid[] = vehicle.bids
    .filter((b) => b.round === round)
    .slice()
    .sort((a, b) => b.amount - a.amount);
  const best = bids[0];
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[300px] text-sm">
        <thead>
          <tr className="border-b border-line">
            <th className="px-2 py-1.5 text-left text-xs font-semibold text-muted">순위</th>
            <th className="px-2 py-1.5 text-left text-xs font-semibold text-muted">바이어</th>
            <th className="px-2 py-1.5 text-right text-xs font-semibold text-muted">입찰가</th>
            <th className="hidden px-2 py-1.5 text-right text-xs font-semibold text-muted sm:table-cell">
              입찰 시각
            </th>
          </tr>
        </thead>
        <tbody>
          {bids.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-2 py-6 text-center text-xs text-muted">
                아직 입찰이 없습니다
              </td>
            </tr>
          ) : (
            bids.map((b, i) => {
              const mine = showMine && b.buyerId === ME_BUYER.id;
              return (
                <tr key={b.id} className={cn("border-b border-line/60", b === best && "bg-blue-50/60")}>
                  <td className="px-2 py-2 text-xs font-semibold text-muted tabular-nums">{i + 1}</td>
                  <td className="px-2 py-2">
                    <span className={cn("font-medium", mine ? "text-primary" : "text-ink")}>
                      {maskNames && !mine ? `${b.buyerName.slice(0, 1)}○○ 수출사` : b.buyerName}
                    </span>
                    {mine ? (
                      <span className="ml-1.5 rounded-[5px] bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                        내 입찰
                      </span>
                    ) : null}
                  </td>
                  <td
                    className={cn(
                      "px-2 py-2 text-right font-bold tabular-nums",
                      b === best ? "text-primary" : "text-ink",
                    )}
                  >
                    {b.amount.toLocaleString("ko-KR")}원
                  </td>
                  <td className="hidden px-2 py-2 text-right text-xs text-muted tabular-nums sm:table-cell">
                    {b.at}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export function BidSummary({ vehicle }: { vehicle: Vehicle }) {
  const r1 = topBid(vehicle, 1);
  const r2 = topBid(vehicle, 2);
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-[5px] border border-line bg-surface px-3 py-2">
        <div className="text-[11px] font-medium text-muted">
          1차 최고가 · {vehicle.bids.filter((b) => b.round === 1).length}건
        </div>
        <div className="mt-0.5 text-sm font-bold text-ink tabular-nums">
          {r1 ? won(r1.amount) : "—"}
        </div>
      </div>
      <div className="rounded-[5px] border border-line bg-surface px-3 py-2">
        <div className="text-[11px] font-medium text-muted">
          최종 최고가 · {vehicle.bids.filter((b) => b.round === 2).length}건
        </div>
        <div className="mt-0.5 text-sm font-bold text-primary tabular-nums">
          {r2 ? won(r2.amount) : "—"}
        </div>
      </div>
    </div>
  );
}

export function Timeline({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card className="p-4">
      <SectionTitle icon={History}>진행 이력</SectionTitle>
      <ol className="relative space-y-3 border-l border-line pl-4">
        {vehicle.history
          .slice()
          .reverse()
          .map((h, i) => (
            <li key={`${h.at}-${i}`} className="relative">
              <span
                className={cn(
                  "absolute -left-[21px] top-1.5 size-2 rounded-full",
                  i === 0 ? "bg-primary" : "bg-line",
                )}
              />
              <div className="text-xs text-muted tabular-nums">{h.at}</div>
              <div className="text-sm text-ink">{h.text}</div>
            </li>
          ))}
      </ol>
    </Card>
  );
}

export function EstimateBar({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card className="border-primary/30 bg-gradient-to-r from-blue-50 to-teal-50 p-4">
      <SectionTitle icon={Gauge}>예상 수출가 범위</SectionTitle>
      <div className="text-xl font-bold text-primary tabular-nums">
        {vehicle.estimate[0].toLocaleString("ko-KR")} ~ {vehicle.estimate[1].toLocaleString("ko-KR")}원
      </div>
    </Card>
  );
}

export function OwnerCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card className="p-4">
      <SectionTitle icon={Users}>고객 정보</SectionTitle>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span className="text-ink">
          <span className="mr-2 text-xs text-muted">이름</span>
          <span className="font-semibold">{vehicle.ownerName}</span>
        </span>
        <span className="text-ink tabular-nums">
          <span className="mr-2 text-xs text-muted">연락처</span>
          <span className="font-semibold">{vehicle.ownerPhone}</span>
        </span>
        <span className="text-ink tabular-nums">
          <span className="mr-2 text-xs text-muted">신청일</span>
          <span className="font-semibold">{vehicle.createdAt}</span>
        </span>
      </div>
      {vehicle.note ? (
        <p className="mt-2 rounded-[5px] bg-soft px-3 py-2 text-xs leading-relaxed text-ink">
          {vehicle.note}
        </p>
      ) : null}
    </Card>
  );
}
