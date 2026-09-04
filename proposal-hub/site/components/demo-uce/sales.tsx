"use client";

import { useState } from "react";
import {
  DEDUCTION_ITEMS,
  DeductionItem,
  PHOTO_ANGLES,
  Vehicle,
  deductionTotal,
  topBid,
  won,
} from "@/lib/demo-uce/data";
import { useDemo } from "@/lib/demo-uce/store";
import { cn } from "@/lib/utils";
import { BackButton, Button, Card, Empty, PhotoTile, SectionTitle, inputClass } from "./ui";
import {
  InspectionResult,
  OwnerCard,
  PhotoStrip,
  SpecGrid,
  Timeline,
  VehicleHeader,
  VehicleListCard,
} from "./vehicle";
import { Camera, ClipboardList, Send, Wrench } from "lucide-react";

const FILTERS = [
  { key: "waiting", label: "검수 대기" },
  { key: "doing", label: "검수 중" },
  { key: "done", label: "검수 완료" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

const CATEGORIES: DeductionItem["category"][] = ["외관·골격", "소모품", "실내", "기타"];

export function SalesView() {
  const { state } = useDemo();
  const [filter, setFilter] = useState<FilterKey>("waiting");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const list = state.vehicles.filter((v) => {
    if (filter === "waiting") return v.status === "1차 입찰중";
    if (filter === "doing") return v.status === "현장 검수중";
    return !!v.inspection?.completedAt;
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
          <Empty>해당 조건의 차량이 없습니다.</Empty>
        ) : (
          list.map((v) => (
            <VehicleListCard
              key={v.id}
              vehicle={v}
              selected={vehicle?.id === v.id}
              onClick={() => setSelectedId(v.id)}
              meta={
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted">{v.ownerName} 고객</span>
                  <span
                    className={cn(
                      "font-bold tabular-nums",
                      v.inspection ? "text-red-600" : "text-muted",
                    )}
                  >
                    {v.inspection
                      ? `−${deductionTotal(v.inspection.checked).toLocaleString("ko-KR")}원`
                      : "감가 미산정"}
                  </span>
                </div>
              }
            />
          ))
        )}
      </div>

      <div className={cn("min-w-0", !selectedId && "hidden lg:block")}>
        {selectedId ? <BackButton onClick={() => setSelectedId(null)} /> : null}
        {vehicle ? (
          <SalesDetail vehicle={vehicle} onPhase={setFilter} />
        ) : (
          <Empty>왼쪽 목록에서 검수할 차량을 선택하세요.</Empty>
        )}
      </div>
    </div>
  );
}

function SalesDetail({
  vehicle,
  onPhase,
}: {
  vehicle: Vehicle;
  onPhase: (f: FilterKey) => void;
}) {
  const { dispatch } = useDemo();
  const inspecting = vehicle.status === "현장 검수중";
  const canStart = vehicle.status === "1차 입찰중";
  const r1 = topBid(vehicle, 1);

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <VehicleHeader vehicle={vehicle} />
        <div className="mt-3">
          <SpecGrid vehicle={vehicle} />
        </div>
      </Card>

      <OwnerCard vehicle={vehicle} />

      {canStart ? (
        <Card className="p-4">
          <SectionTitle icon={Wrench}>현장 검수</SectionTitle>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-muted">
              1차 최고 입찰가{" "}
              <b className="text-ink tabular-nums">{r1 ? won(r1.amount) : "—"}</b>
            </div>
            <Button
              onClick={() => {
                dispatch({ type: "START_INSPECTION", vehicleId: vehicle.id });
                onPhase("doing");
              }}
            >
              <Wrench className="size-4" />
              {vehicle.inspection ? "재검수 시작" : "현장 검수 시작"}
            </Button>
          </div>
        </Card>
      ) : null}

      {inspecting && vehicle.inspection ? (
        <InspectionEditor vehicle={vehicle} onDone={() => onPhase("done")} />
      ) : null}

      {!inspecting ? <InspectionResult vehicle={vehicle} /> : null}

      <PhotoStrip photos={vehicle.photos} title="고객 등록 사진" />
      <Timeline vehicle={vehicle} />
    </div>
  );
}

function InspectionEditor({ vehicle, onDone }: { vehicle: Vehicle; onDone: () => void }) {
  const { dispatch } = useDemo();
  const ins = vehicle.inspection!;
  const total = deductionTotal(ins.checked);
  const r1 = topBid(vehicle, 1);

  return (
    <>
      <Card className="p-4">
        <SectionTitle icon={Camera}>
          검수 사진 등록
          <span className="ml-1 text-xs font-medium text-muted tabular-nums">
            {ins.photos.length}/{PHOTO_ANGLES.length}
          </span>
        </SectionTitle>
        <div className="flex flex-wrap gap-1.5">
          {PHOTO_ANGLES.map((a) => {
            const on = ins.photos.includes(a);
            return (
              <button
                key={a}
                disabled={on}
                onClick={() => dispatch({ type: "ADD_INSPECTION_PHOTO", vehicleId: vehicle.id, angle: a })}
                className={cn(
                  "rounded-[5px] border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                  on
                    ? "cursor-default border-accent/40 bg-accent/10 text-accent"
                    : "border-line bg-surface text-muted hover:border-primary/50 hover:text-ink",
                )}
              >
                {on ? "✓ " : "+ "}
                {a}
              </button>
            );
          })}
        </div>
        {ins.photos.length ? (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {ins.photos.map((p) => (
              <PhotoTile key={p} label={p} />
            ))}
          </div>
        ) : null}
      </Card>

      <Card className="overflow-hidden">
        <div className="p-4 pb-0">
          <SectionTitle icon={ClipboardList}>감가 항목 체크리스트</SectionTitle>
        </div>

        <div className="space-y-4 px-4 pb-4">
          {CATEGORIES.map((cat) => (
            <div key={cat}>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-muted uppercase">{cat}</div>
              <div className="space-y-1.5">
                {DEDUCTION_ITEMS.filter((i) => i.category === cat).map((item) => {
                  const on = ins.checked.includes(item.key);
                  return (
                    <label
                      key={item.key}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-[5px] border px-3 py-2 transition-colors duration-150",
                        on ? "border-red-200 bg-red-50" : "border-line bg-surface hover:border-muted/40",
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() =>
                          dispatch({ type: "TOGGLE_DEDUCTION", vehicleId: vehicle.id, key: item.key })
                        }
                        className="size-4 shrink-0 accent-red-600 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
                      />
                      <span className={cn("flex-1 text-sm", on ? "font-semibold text-ink" : "text-ink")}>
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "text-sm font-bold tabular-nums",
                          on ? "text-red-600" : "text-muted",
                        )}
                      >
                        −{item.amount.toLocaleString("ko-KR")}원
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          <div>
            <div className="mb-1.5 text-[11px] font-bold tracking-wider text-muted uppercase">검수 메모</div>
            <textarea
              className={cn(inputClass, "min-h-20 resize-y")}
              value={ins.memo}
              onChange={(e) =>
                dispatch({ type: "SET_INSPECTION_MEMO", vehicleId: vehicle.id, memo: e.target.value })
              }
              placeholder="현장에서 확인한 상태를 기록하세요."
            />
          </div>
        </div>

        <div className="sticky bottom-0 border-t border-line bg-surface/95 p-4 backdrop-blur-sm">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-muted">감가 합계</div>
              <div className="text-xl font-bold text-red-600 tabular-nums">
                −{total.toLocaleString("ko-KR")}원
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-medium text-muted">1차 최고가 대비</div>
              <div className="text-base font-bold text-ink tabular-nums">
                {r1 ? won(r1.amount - total) : "—"}
              </div>
            </div>
          </div>
          <Button
            className="mt-3 w-full"
            variant="accent"
            onClick={() => {
              dispatch({ type: "COMPLETE_INSPECTION", vehicleId: vehicle.id });
              onDone();
            }}
          >
            <Send className="size-4" />
            검수 완료 · 바이어 재송부
          </Button>
        </div>
      </Card>
    </>
  );
}
