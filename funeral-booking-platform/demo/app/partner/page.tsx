"use client";

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import { Check, X } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Badge, Button, Card, Segmented } from "@/components/demo/ui";
import { GOODS, PARTNER_REQUESTS, hallById, roomStatus, type PartnerRequest } from "@/lib/demo/data";
import { nextDays, won } from "@/lib/demo/format";
import { useDemo } from "@/lib/demo/store";

const DAYS = nextDays(7);
const HALL = hallById("h-cheongdam")!;

export default function PartnerPage() {
  const { partnerActions, setPartnerAction } = useDemo();
  const [tab, setTab] = useState<"requests" | "rooms" | "price">("requests");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const requests = useMemo<PartnerRequest[]>(
    () => PARTNER_REQUESTS.map((r) => ({ ...r, status: partnerActions[r.id] ?? r.status })),
    [partnerActions]
  );
  const pending = requests.filter((r) => r.status === "pending").length;
  const todayOpen = HALL.rooms.filter((r) => roomStatus(r.id, DAYS[0].key) === "available").length;
  const approvedAmount = requests.filter((r) => r.status === "approved").reduce((s, r) => s + r.total, 0);

  return (
    <Page title="파트너오피스" wide>
      <div className="mb-5">
        <p className="text-[13px] text-muted">{HALL.name}</p>
        <h2 className="text-[22px] font-semibold sm:text-[25px]">파트너오피스</h2>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-3">
        <Kpi label="승인 대기" value={`${pending}건`} tone={pending > 0 ? "warn" : "neutral"} />
        <Kpi label="오늘 가용 빈소" value={`${todayOpen} / ${HALL.rooms.length}실`} />
        <Kpi label="확정 예약 금액" value={won(approvedAmount)} />
      </div>

      <div className="mb-5 max-w-[420px]">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { value: "requests", label: "예약 요청" },
            { value: "rooms", label: "빈소 현황" },
            { value: "price", label: "용품 단가" },
          ]}
        />
      </div>

      {tab === "requests" && (
        <div className="space-y-3">
          {requests.map((r) => (
            <Card key={r.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="num text-[12px] text-muted">{r.id}</span>
                  <h3 className="text-[16px] font-semibold">
                    {r.applicant} <span className="text-[13px] font-normal text-muted">{r.relation}</span>
                  </h3>
                </div>
                {r.status === "pending" ? (
                  <Badge tone="warn">승인 대기</Badge>
                ) : r.status === "approved" ? (
                  <Badge tone="ok">승인 완료</Badge>
                ) : (
                  <Badge tone="off">거절</Badge>
                )}
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-4 text-[13px] sm:grid-cols-4">
                <Cell label="빈소" value={`${r.roomName} · ${r.days}일장`} />
                <Cell label="입실" value={r.startAt} />
                <Cell label="연락처" value={r.phone} num />
                <Cell label="예약금" value={won(r.deposit)} num />
              </dl>

              {r.status === "pending" && (
                <div className="mt-4 flex gap-2">
                  <Button
                    size="md"
                    className="flex-1"
                    onClick={() => {
                      setPartnerAction(r.id, "approved");
                      setToast(`${r.applicant} 님 예약을 승인했습니다`);
                    }}
                  >
                    <Check size={17} />
                    승인
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    className="flex-1"
                    onClick={() => {
                      setPartnerAction(r.id, "rejected");
                      setToast(`${r.applicant} 님 예약을 거절했습니다`);
                    }}
                  >
                    <X size={17} />
                    거절
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {tab === "rooms" && (
        <Card className="overflow-hidden">
          <div className="no-scrollbar overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-[13px]">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 w-[110px] border-b border-line bg-surface px-4 py-3 text-left text-[12px] font-semibold text-muted">
                    빈소
                  </th>
                  {DAYS.map((d, i) => (
                    <th key={d.key} className="border-b border-line px-2 py-3 text-center">
                      <span className={clsx("block text-[11px]", d.isWeekend ? "text-accent" : "text-muted")}>
                        {i === 0 ? "오늘" : d.dow}
                      </span>
                      <span className="num text-[13px] font-semibold">{d.day}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HALL.rooms.map((r) => (
                  <tr key={r.id}>
                    <td className="sticky left-0 z-10 border-b border-line bg-surface px-4 py-3">
                      <span className="block font-semibold">{r.name}</span>
                      <span className="num block text-[11px] text-muted">{won(r.dailyFee)}/일</span>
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
        </Card>
      )}

      {tab === "price" && <PriceTable onSaved={() => setToast("용품 단가를 저장했습니다")} />}

      {toast && (
        <div className="fixed inset-x-0 bottom-[88px] z-50 flex justify-center px-4 md:bottom-8">
          <div className="sheet-up rounded-[8px] bg-ink px-5 py-3 text-[14px] font-medium text-white shadow-lg">{toast}</div>
        </div>
      )}
    </Page>
  );
}

function Kpi({ label, value, tone = "neutral" }: { label: string; value: string; tone?: "neutral" | "warn" }) {
  return (
    <Card className="px-4 py-4">
      <p className="text-[12px] text-muted">{label}</p>
      <p className={clsx("num mt-1 text-[18px] font-semibold sm:text-[20px]", tone === "warn" && "text-warn")}>{value}</p>
    </Card>
  );
}

function Cell({ label, value, num }: { label: string; value: string; num?: boolean }) {
  return (
    <div>
      <dt className="text-[12px] text-muted">{label}</dt>
      <dd className={clsx("font-medium", num && "num")}>{value}</dd>
    </div>
  );
}

function PriceTable({ onSaved }: { onSaved: () => void }) {
  const [prices, setPrices] = useState<Record<string, number>>(() =>
    Object.fromEntries(GOODS.flatMap((c) => c.options.map((o) => [o.id, o.price])))
  );
  const [active, setActive] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(GOODS.flatMap((c) => c.options.map((o) => [o.id, true])))
  );

  return (
    <>
      <Card className="overflow-hidden">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-surface-soft/70">
              <th className="border-b border-line px-4 py-3 text-left text-[12px] font-semibold text-muted">품목</th>
              <th className="border-b border-line px-4 py-3 text-right text-[12px] font-semibold text-muted">판매 단가</th>
              <th className="border-b border-line px-4 py-3 text-center text-[12px] font-semibold text-muted">노출</th>
            </tr>
          </thead>
          <tbody>
            {GOODS.map((c) =>
              c.options.map((o, i) => (
                <tr key={o.id}>
                  <td className="border-b border-line px-4 py-3">
                    {i === 0 && <span className="block text-[11px] text-muted">{c.name}</span>}
                    <span className="font-medium">{o.name}</span>
                  </td>
                  <td className="border-b border-line px-4 py-2 text-right">
                    <input
                      value={prices[o.id].toLocaleString("ko-KR")}
                      onChange={(e) => {
                        const n = Number(e.target.value.replace(/[^0-9]/g, ""));
                        setPrices((p) => ({ ...p, [o.id]: Number.isFinite(n) ? n : 0 }));
                      }}
                      className="num h-[38px] w-[130px] rounded-[6px] border border-line bg-surface px-3 text-right focus:border-primary"
                      inputMode="numeric"
                      aria-label={`${o.name} 단가`}
                    />
                  </td>
                  <td className="border-b border-line px-4 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => setActive((a) => ({ ...a, [o.id]: !a[o.id] }))}
                      className={clsx(
                        "relative h-[24px] w-[42px] rounded-full transition-colors duration-150",
                        active[o.id] ? "bg-primary" : "bg-line-strong"
                      )}
                      aria-label={`${o.name} 노출 전환`}
                    >
                      <span
                        className={clsx(
                          "absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white transition-transform duration-150",
                          active[o.id] ? "translate-x-[21px]" : "translate-x-[3px]"
                        )}
                      />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
      <Button size="lg" className="mt-4 w-full sm:w-[200px]" onClick={onSaved}>
        단가 저장
      </Button>
    </>
  );
}
