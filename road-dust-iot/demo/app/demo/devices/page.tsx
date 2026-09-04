"use client";

import { useMemo } from "react";
import { Cpu, MapPin, Radio } from "lucide-react";
import { Panel, Pill, Th, Td, PageHead } from "@/components/demo/ui";
import { useNow, useStore } from "@/lib/demo/store";
import {
  DEVICES,
  STATUS_LABEL,
  buildRows,
  dayGaps,
  deviceById,
  fmtClock,
  fmtElapsed,
  fmtNum,
  gapRecords,
  gradePm25,
  GRADE_CLASS,
  GRADE_LABEL,
  startOfDay,
  statusOf,
} from "@/lib/demo/data";
import { cn } from "@/lib/utils";

const TONE = { online: "good", delayed: "warn", offline: "bad" } as const;

export default function DevicesPage() {
  const { deviceId, set, periodSec, resentIds } = useStore();
  const now = useNow(1000);

  const rows = useMemo(() => {
    if (!now) return null;
    const day0 = startOfDay(now);
    const expected = Math.floor((now - day0) / 1000 / periodSec);
    return DEVICES.map((d) => {
      const gaps = dayGaps(d.id, now);
      let pending = 0;
      for (const g of gaps) {
        if (!(g.autoResent || resentIds.includes(g.id)))
          pending += gapRecords(g, periodSec);
      }
      const collected = Math.max(0, expected - pending);
      return {
        dev: d,
        status: statusOf(d),
        lastSeen: now - d.lastSeenSec * 1000,
        expected,
        collected,
        pending,
        lossPct: expected ? (pending / expected) * 100 : 0,
        gapCount: gaps.length,
      };
    });
  }, [now, periodSec, resentIds]);

  const sel = deviceById(deviceId);
  const selRow = rows?.find((r) => r.dev.id === deviceId) ?? null;

  const hourly = useMemo(() => {
    if (!now) return [];
    const day0 = startOfDay(now);
    return buildRows(deviceId, day0, now, 600, 3600);
  }, [deviceId, now]);

  const hMax = Math.max(40, ...hourly.map((h) => h.pm25));

  return (
    <div className="flex flex-col gap-4">
      <PageHead title="장치 목록">
        <span className="pb-[3px] text-[12px] text-muted">
          등록 {DEVICES.length}대 ·{" "}
          {rows
            ? `정상 ${rows.filter((r) => r.status === "online").length} / 지연 ${
                rows.filter((r) => r.status === "delayed").length
              } / 오프라인 ${rows.filter((r) => r.status === "offline").length}`
            : "—"}
        </span>
      </PageHead>

      <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-[1.8fr_1fr]">
        <Panel
          title="등록 장치"
          sub="행을 클릭하면 상세가 열립니다"
          icon={<Cpu size={15} strokeWidth={2.2} />}
          bodyClass="p-0"
        >
          <div className="scroll-thin overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse">
              <thead>
                <tr className="bg-soft/60">
                  <Th>장치</Th>
                  <Th>설치 위치</Th>
                  <Th align="center">상태</Th>
                  <Th align="right">마지막 수신</Th>
                  <Th align="right">오늘 수집</Th>
                  <Th align="right">결측률</Th>
                </tr>
              </thead>
              <tbody>
                {(rows ?? []).map((r) => {
                  const active = r.dev.id === deviceId;
                  return (
                    <tr
                      key={r.dev.id}
                      onClick={() => set({ deviceId: r.dev.id })}
                      className={cn(
                        "cursor-pointer transition-colors duration-150",
                        r.status === "offline" && "bg-danger-soft/60",
                        active ? "bg-primary-soft" : "hover:bg-soft"
                      )}
                    >
                      <Td>
                        <span className="flex items-center gap-2">
                          <span
                            className={cn(
                              "h-[7px] w-[7px] shrink-0 rounded-full",
                              r.status === "online" && "bg-success",
                              r.status === "delayed" && "bg-accent",
                              r.status === "offline" && "bg-danger"
                            )}
                          />
                          <span
                            className={cn(
                              "font-semibold",
                              r.status === "offline" && "text-danger"
                            )}
                          >
                            {r.dev.id}
                          </span>
                          <span className="text-muted">{r.dev.name}</span>
                        </span>
                      </Td>
                      <Td className="max-w-[230px] overflow-hidden text-ellipsis text-muted">
                        {r.dev.addr}
                      </Td>
                      <Td align="center">
                        <Pill tone={TONE[r.status]}>
                          {STATUS_LABEL[r.status]}
                        </Pill>
                      </Td>
                      <Td
                        align="right"
                        className={cn(
                          r.status === "offline" && "font-semibold text-danger",
                          r.status === "delayed" && "font-semibold text-warning"
                        )}
                      >
                        {fmtElapsed(r.dev.lastSeenSec)}
                      </Td>
                      <Td align="right">{fmtNum(r.collected)}</Td>
                      <Td
                        align="right"
                        className={cn(
                          r.lossPct >= 1 ? "font-semibold text-warning" : ""
                        )}
                      >
                        {r.lossPct.toFixed(2)}%
                      </Td>
                    </tr>
                  );
                })}
                {!rows
                  ? [0, 1, 2, 3].map((i) => (
                      <tr key={i}>
                        <Td colSpan={6} className="py-3">
                          <span className="block h-3 w-full animate-pulse rounded bg-soft-2" />
                        </Td>
                      </tr>
                    ))
                  : null}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          title={`${sel.id} · ${sel.name}`}
          sub="장치 상세"
          icon={<MapPin size={15} strokeWidth={2.2} />}
          action={
            selRow ? (
              <Pill tone={TONE[selRow.status]}>
                {STATUS_LABEL[selRow.status]}
              </Pill>
            ) : null
          }
          bodyClass="flex flex-col gap-3 p-4"
        >
          <dl className="rounded-[6px] border border-line px-3 py-2 text-[12px]">
            {[
              { k: "설치 위치", v: sel.addr },
              { k: "설치일", v: sel.installedAt },
              { k: "펌웨어", v: sel.fw },
              { k: "센서 구성", v: "PMS7003 + BME280" },
              {
                k: "마지막 수신",
                v: selRow ? fmtClock(selRow.lastSeen) : "—",
              },
            ].map((r) => (
              <div
                key={r.k}
                className="flex items-start justify-between gap-3 border-b border-line/60 py-[6px] last:border-0"
              >
                <dt className="shrink-0 text-muted">{r.k}</dt>
                <dd className="text-right font-medium text-ink">{r.v}</dd>
              </div>
            ))}
          </dl>

          <div className="rounded-[6px] border border-line p-3">
            <div className="mb-2 flex items-baseline justify-between">
              <p className="sec-label">PM2.5 · 최근 24시간</p>
              <span className="tnum text-[11px] text-muted">
                최대 {hMax.toFixed(0)} ㎍/m³
              </span>
            </div>
            <div className="flex h-[86px] items-end gap-[3px]">
              {hourly.length ? (
                hourly.map((h) => {
                  const g = gradePm25(h.pm25);
                  return (
                    <div
                      key={h.ts}
                      className="group relative flex-1 rounded-t-[2px]"
                      style={{
                        height: `${Math.max(6, (h.pm25 / hMax) * 100)}%`,
                        background:
                          g === "worst"
                            ? "var(--danger)"
                            : g === "bad"
                            ? "var(--accent)"
                            : g === "normal"
                            ? "var(--primary)"
                            : "var(--primary-line)",
                      }}
                      title={`${new Date(h.ts).getHours()}시 · ${h.pm25.toFixed(
                        1
                      )} ㎍/m³`}
                    />
                  );
                })
              ) : (
                <div className="h-full w-full animate-pulse rounded bg-soft-2" />
              )}
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-muted">
              <span>00시</span>
              <span>12시</span>
              <span className="tnum">
                {hourly.length
                  ? `${new Date(hourly[hourly.length - 1].ts).getHours()}시`
                  : "—"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-[6px] border border-line px-3 py-2.5">
              <p className="sec-label">미전송 큐</p>
              <p
                className={cn(
                  "tnum mt-1 text-[24px] font-bold leading-none",
                  selRow && selRow.pending > 0 ? "text-warning" : "text-success"
                )}
              >
                {selRow ? fmtNum(selRow.pending) : "—"}
              </p>
              <p className="mt-1 text-[11px] text-muted">건 대기</p>
            </div>
            <div className="rounded-[6px] border border-line px-3 py-2.5">
              <p className="sec-label">오늘 끊김</p>
              <p className="tnum mt-1 text-[24px] font-bold leading-none text-ink">
                {selRow ? selRow.gapCount : "—"}
              </p>
              <p className="mt-1 text-[11px] text-muted">회 발생</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-[6px] border border-line bg-soft px-3 py-2">
            <Radio size={14} className="text-primary" strokeWidth={2.2} />
            <span className="text-[11.5px] text-muted">현재 등급</span>
            {hourly.length ? (
              <span
                className={cn(
                  "ml-auto rounded-[5px] border px-1.5 py-[2px] text-[11px] font-bold",
                  GRADE_CLASS[gradePm25(hourly[hourly.length - 1].pm25)]
                )}
              >
                {GRADE_LABEL[gradePm25(hourly[hourly.length - 1].pm25)]}
              </span>
            ) : null}
          </div>
        </Panel>
      </div>
    </div>
  );
}
