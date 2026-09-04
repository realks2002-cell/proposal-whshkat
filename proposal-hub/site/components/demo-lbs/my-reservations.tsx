"use client";

import { CalendarX, Clock, Users, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-lbs/store";
import type { ReservationStatus } from "@/lib/demo-lbs/data";
import { CategoryBadge, EmptyState, StorePlaceholder } from "./ui";

const STATUS_STYLE: Record<ReservationStatus, string> = {
  대기: "bg-amber-50 text-amber-700",
  승인: "bg-emerald-50 text-emerald-700",
  거절: "bg-rose-50 text-rose-600",
};

export default function MyReservations({
  onOpenStore,
}: {
  onOpenStore: (id: string) => void;
}) {
  const { state, hydrated } = useDemo();

  return (
    <div className="mx-auto max-w-2xl px-4 py-5">
      <h2 className="mb-1 text-lg font-bold text-ink">내 예약</h2>
      <p className="mb-4 text-sm text-muted">
        요청한 예약과 매장 승인 상태를 확인할 수 있습니다.
      </p>

      {!hydrated ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-[5px] border border-line bg-soft/50"
            />
          ))}
        </div>
      ) : state.reservations.length === 0 ? (
        <EmptyState
          icon={CalendarX}
          title="아직 예약이 없어요"
          desc="주변 탐색에서 매장을 골라 예약해 보세요."
        />
      ) : (
        <div className="space-y-2">
          {state.reservations.map((r) => {
            const store = state.stores.find((s) => s.id === r.storeId);
            return (
              <div
                key={r.id}
                className="flex items-center gap-3 rounded-[5px] border border-line bg-surface p-3"
              >
                {store ? (
                  <StorePlaceholder
                    category={store.category}
                    className="h-14 w-14 shrink-0 rounded-[5px]"
                    iconClassName="h-5 w-5"
                  />
                ) : (
                  <div className="h-14 w-14 shrink-0 rounded-[5px] bg-soft" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-semibold text-ink">
                      {r.storeName}
                    </h3>
                    <span
                      className={cn(
                        "rounded-[5px] px-1.5 py-0.5 text-xs font-medium",
                        STATUS_STYLE[r.status],
                      )}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {r.date} {r.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {r.people}명
                    </span>
                    {store && <CategoryBadge category={store.category} />}
                  </p>
                  {r.note && (
                    <p className="mt-1 truncate text-xs text-muted/80">
                      요청: {r.note}
                    </p>
                  )}
                </div>
                {store && (
                  <button
                    onClick={() => onOpenStore(store.id)}
                    className="flex shrink-0 items-center gap-0.5 text-xs text-primary hover:underline"
                  >
                    매장 <ChevronRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
