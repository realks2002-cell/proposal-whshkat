"use client";

import { use, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { clsx } from "clsx";
import { Check, MapPin, Phone } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Badge, Button, Card, Divider, Segmented } from "@/components/demo/ui";
import { hallById, roomStatus } from "@/lib/demo/data";
import { addDaysKey, manwon, nextDays, won } from "@/lib/demo/format";
import { useDemo } from "@/lib/demo/store";

const DAYS = nextDays(7);

export default function HallDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const hall = hallById(id);
  const router = useRouter();
  const { setDraft } = useDemo();
  const [startIdx, setStartIdx] = useState(0);
  const [days, setDays] = useState<2 | 3>(3);
  const [roomId, setRoomId] = useState<string | null>(null);

  const startKey = DAYS[startIdx].key;

  const rangeKeys = useMemo(() => Array.from({ length: days }, (_, i) => addDaysKey(startKey, i)), [startKey, days]);

  const roomState = useMemo(() => {
    if (!hall) return {};
    const map: Record<string, { bookable: boolean; warn: boolean }> = {};
    for (const r of hall.rooms) {
      const statuses = rangeKeys.map((k) => roomStatus(r.id, k));
      map[r.id] = {
        bookable: statuses.every((s) => s !== "occupied"),
        warn: statuses.some((s) => s === "closing"),
      };
    }
    return map;
  }, [hall, rangeKeys]);

  if (!hall) notFound();

  const selected = hall.rooms.find((r) => r.id === roomId) ?? null;
  const total = selected ? selected.dailyFee * days + selected.parlorFee : 0;

  const submit = () => {
    if (!selected) return;
    setDraft({ hallId: hall.id, roomId: selected.id, startKey, days });
    router.push("/booking");
  };

  return (
    <Page back title={hall.name} wide>
      <Card className="p-5 sm:p-6">
        <h2 className="text-[20px] font-semibold sm:text-[25px]">{hall.name}</h2>
        <div className="mt-3 space-y-1.5 text-[14px] text-ink-soft">
          <p className="flex items-start gap-1.5">
            <MapPin size={16} className="mt-[3px] shrink-0 text-muted" />
            {hall.address}
          </p>
          <p className="flex items-center gap-1.5">
            <Phone size={16} className="shrink-0 text-muted" />
            <span className="num">{hall.phone}</span>
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {hall.facilities.map((f) => (
            <Badge key={f} tone="neutral">
              {f}
            </Badge>
          ))}
        </div>
        {hall.note && <p className="mt-4 border-t border-line pt-4 text-[13px] text-muted">{hall.note}</p>}
      </Card>

      <section className="mt-8">
        <h3 className="mb-3 text-[17px] font-semibold">빈소 현황</h3>
        <Card className="overflow-hidden">
          <div className="no-scrollbar overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-[13px]">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 w-[110px] border-b border-line bg-surface px-4 py-3 text-left text-[12px] font-semibold text-muted">
                    빈소
                  </th>
                  {DAYS.map((d, i) => (
                    <th key={d.key} className="border-b border-line px-2 py-3 text-center font-semibold">
                      <span className={clsx("block text-[11px]", d.isWeekend ? "text-accent" : "text-muted")}>
                        {i === 0 ? "오늘" : d.dow}
                      </span>
                      <span className="num text-[13px] text-ink">{d.day}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hall.rooms.map((r) => (
                  <tr key={r.id}>
                    <td className="sticky left-0 z-10 border-b border-line bg-surface px-4 py-3">
                      <span className="block font-semibold text-ink">{r.name}</span>
                      <span className="num block text-[11px] text-muted">
                        {r.pyeong}평 · {r.capacity}석
                      </span>
                    </td>
                    {DAYS.map((d) => {
                      const s = roomStatus(r.id, d.key);
                      return (
                        <td key={d.key} className="border-b border-line px-1.5 py-3">
                          <span
                            className={clsx(
                              "block rounded-[4px] py-1.5 text-center text-[11px] font-semibold",
                              s === "available" && "bg-ok-soft text-ok",
                              s === "closing" && "bg-warn-soft text-warn",
                              s === "occupied" && "bg-off-soft text-off"
                            )}
                          >
                            {s === "available" ? "가능" : s === "closing" ? "마감임박" : "사용중"}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-4 border-t border-line px-4 py-3 text-[12px] text-muted">
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-[2px] bg-ok" /> 예약 가능
            </span>
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-[2px] bg-warn" /> 마감 임박
            </span>
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-[2px] bg-off" /> 사용 중
            </span>
          </div>
        </Card>
      </section>

      <section className="mt-8">
        <h3 className="mb-3 text-[17px] font-semibold">빈소 선택</h3>

        <Card className="p-4 sm:p-5">
          <p className="mb-2 text-[13px] font-semibold text-ink-soft">입실일</p>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {DAYS.map((d, i) => (
              <button
                key={d.key}
                onClick={() => {
                  setStartIdx(i);
                  setRoomId(null);
                }}
                className={clsx(
                  "flex h-[58px] w-[56px] shrink-0 flex-col items-center justify-center rounded-[8px] border transition-colors duration-150",
                  startIdx === i ? "border-primary bg-primary text-primary-fg" : "border-line bg-surface hover:bg-surface-soft"
                )}
              >
                <span className={clsx("text-[11px]", startIdx === i ? "text-primary-fg/75" : "text-muted")}>
                  {i === 0 ? "오늘" : d.dow}
                </span>
                <span className="num text-[16px] font-semibold">{d.day}</span>
              </button>
            ))}
          </div>

          <div className="mt-4">
            <p className="mb-2 text-[13px] font-semibold text-ink-soft">장례 일정</p>
            <Segmented
              value={String(days)}
              onChange={(v) => {
                setDays(Number(v) as 2 | 3);
                setRoomId(null);
              }}
              options={[
                { value: "2", label: "2일장" },
                { value: "3", label: "3일장" },
              ]}
            />
          </div>
        </Card>

        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          {hall.rooms.map((r) => {
            const st = roomState[r.id];
            const active = roomId === r.id;
            return (
              <button
                key={r.id}
                type="button"
                disabled={!st?.bookable}
                onClick={() => setRoomId(r.id)}
                className={clsx(
                  "rounded-[12px] border bg-surface p-5 text-left transition-colors duration-150",
                  active ? "border-primary ring-1 ring-primary" : "border-line hover:border-line-strong",
                  !st?.bookable && "cursor-not-allowed opacity-55 hover:border-line"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="flex items-center gap-2 text-[17px] font-semibold">
                      {r.name}
                      {active && <Check size={17} className="text-primary" />}
                    </span>
                    <span className="num mt-1 block text-[13px] text-muted">
                      {r.pyeong}평 · 접객실 {r.capacity}석
                    </span>
                  </div>
                  {!st?.bookable ? (
                    <Badge tone="off">기간 중 사용 중</Badge>
                  ) : st.warn ? (
                    <Badge tone="warn">마감 임박</Badge>
                  ) : (
                    <Badge tone="ok">예약 가능</Badge>
                  )}
                </div>

                <Divider className="my-4" />

                <dl className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between">
                    <dt className="text-muted">빈소 사용료 · {days}일</dt>
                    <dd className="num">{won(r.dailyFee * days)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">안치·시설 이용료</dt>
                    <dd className="num">{won(r.parlorFee)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-line pt-2 text-[15px] font-semibold">
                    <dt>합계</dt>
                    <dd className="num">{won(r.dailyFee * days + r.parlorFee)}</dd>
                  </div>
                </dl>
              </button>
            );
          })}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-[64px] z-20 border-t border-line bg-surface/95 backdrop-blur md:bottom-0">
        <div className="mx-auto flex max-w-[1120px] items-center gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            {selected ? (
              <>
                <p className="truncate text-[13px] text-muted">
                  {selected.name} · {days}일장
                </p>
                <p className="num text-[18px] font-semibold">{manwon(total)}</p>
              </>
            ) : (
              <p className="text-[14px] text-muted">빈소를 선택해 주세요</p>
            )}
          </div>
          <Button size="lg" disabled={!selected} onClick={submit} className="w-[150px] sm:w-[200px]">
            예약 신청
          </Button>
        </div>
      </div>
    </Page>
  );
}
