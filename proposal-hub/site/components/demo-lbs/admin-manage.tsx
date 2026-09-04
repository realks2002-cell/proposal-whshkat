"use client";

import { Check, X, Store as StoreIcon, Inbox, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-lbs/store";
import type { ReservationStatus } from "@/lib/demo-lbs/data";
import { isOpenNow } from "@/lib/demo-lbs/geo";
import { useToast } from "./toast";
import { Button, CategoryBadge, EmptyState, OpenBadge, StorePlaceholder } from "./ui";

const STATUS_STYLE: Record<ReservationStatus, string> = {
  대기: "bg-amber-50 text-amber-700",
  승인: "bg-emerald-50 text-emerald-700",
  거절: "bg-rose-50 text-rose-600",
};

export default function AdminManage() {
  const { state, hydrated, setReservationStatus } = useDemo();
  const toast = useToast();

  const pending = state.reservations.filter((r) => r.status === "대기").length;

  return (
    <div className="space-y-8">
      {/* 예약 요청 관리 */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold text-ink">
            <Inbox className="h-4 w-4 text-primary" /> 예약 요청 관리
            {pending > 0 && (
              <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-medium text-white">
                대기 {pending}
              </span>
            )}
          </h3>
        </div>

        {!hydrated ? (
          <div className="h-24 animate-pulse rounded-[5px] border border-line bg-soft/50" />
        ) : state.reservations.length === 0 ? (
          <EmptyState icon={Inbox} title="예약 요청이 없습니다" />
        ) : (
          <div className="space-y-2">
            {state.reservations.map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center gap-3 rounded-[5px] border border-line bg-surface p-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold text-ink">
                      {r.storeName}
                    </span>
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
                    <span className="text-muted/70">요청 {r.createdAtLabel}</span>
                  </p>
                  {r.note && (
                    <p className="mt-1 truncate text-xs text-muted/80">
                      “{r.note}”
                    </p>
                  )}
                </div>

                {r.status === "대기" ? (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        setReservationStatus(r.id, "승인");
                        toast(`${r.storeName} 예약을 승인했습니다.`);
                      }}
                    >
                      <Check className="h-3.5 w-3.5" /> 승인
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setReservationStatus(r.id, "거절");
                        toast(`${r.storeName} 예약을 거절했습니다.`, "info");
                      }}
                    >
                      <X className="h-3.5 w-3.5" /> 거절
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => setReservationStatus(r.id, "대기")}
                    className="text-xs text-muted hover:text-ink hover:underline"
                  >
                    상태 되돌리기
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 등록 매장 목록 */}
      <section>
        <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-ink">
          <StoreIcon className="h-4 w-4 text-primary" /> 등록 매장
          <span className="text-sm font-normal text-muted">
            ({state.stores.length})
          </span>
        </h3>

        <div className="overflow-x-auto rounded-[5px] border border-line">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-line bg-soft/50 text-left text-xs text-muted">
                <th className="px-3 py-2 font-medium">매장</th>
                <th className="px-3 py-2 font-medium">카테고리</th>
                <th className="px-3 py-2 font-medium">주소</th>
                <th className="px-3 py-2 font-medium">영업</th>
                <th className="px-3 py-2 font-medium">좌표</th>
              </tr>
            </thead>
            <tbody>
              {state.stores.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-line/60 last:border-0 hover:bg-soft/30"
                >
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <StorePlaceholder
                        category={s.category}
                        className="h-8 w-8 shrink-0 rounded-[5px]"
                        iconClassName="h-3.5 w-3.5"
                      />
                      <span className="font-medium text-ink">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <CategoryBadge category={s.category} />
                  </td>
                  <td className="px-3 py-2 text-muted">{s.addr}</td>
                  <td className="px-3 py-2">
                    <OpenBadge open={isOpenNow(s.hours)} />
                  </td>
                  <td className="px-3 py-2">
                    <code className="font-mono text-xs text-muted">
                      {s.lat.toFixed(4)}, {s.lng.toFixed(4)}
                    </code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
