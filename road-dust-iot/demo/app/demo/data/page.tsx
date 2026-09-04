"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Filter, Table2 } from "lucide-react";
import {
  Btn,
  Field,
  Panel,
  Pill,
  Th,
  Td,
  PageHead,
  inputCls,
} from "@/components/demo/ui";
import { useStore } from "@/lib/demo/store";
import {
  DEVICES,
  METRICS,
  buildRows,
  deviceById,
  fmtDateTime,
  fmtNum,
  fromDateInput,
  toDateInput,
  type MetricKey,
} from "@/lib/demo/data";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 50;
const MAX_DAYS = 7;

export default function DataPage() {
  const { deviceId, periodSec, set } = useStore();

  const [range, setRange] = useState<{ from: string; to: string } | null>(null);
  const [bucket, setBucket] = useState<number>(0); // 0 = 원본
  const [metrics, setMetrics] = useState<Record<MetricKey, boolean>>({
    pm1: true,
    pm25: true,
    pm10: true,
    temp: true,
    hum: true,
  });
  const [page, setPage] = useState(0);

  useEffect(() => {
    const y = Date.now() - 86400000;
    setRange({ from: toDateInput(y), to: toDateInput(y) });
  }, []);

  const bucketSec = bucket === 0 ? periodSec : bucket;

  const rows = useMemo(() => {
    if (!range) return null;
    const from = fromDateInput(range.from);
    let to = fromDateInput(range.to) + 86400000;
    if (to <= from) to = from + 86400000;
    if (to - from > MAX_DAYS * 86400000) to = from + MAX_DAYS * 86400000;
    return buildRows(deviceId, from, to, periodSec, bucketSec);
  }, [range, deviceId, periodSec, bucketSec]);

  useEffect(() => {
    setPage(0);
  }, [bucket, deviceId, range, periodSec]);

  const total = rows?.length ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const view = rows ? rows.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE) : [];
  const activeMetrics = METRICS.filter((m) => metrics[m.key]);

  const avg = useMemo(() => {
    if (!rows || !rows.length) return null;
    const acc: Record<MetricKey, number> = { pm1: 0, pm25: 0, pm10: 0, temp: 0, hum: 0 };
    for (const r of rows) {
      acc.pm1 += r.pm1;
      acc.pm25 += r.pm25;
      acc.pm10 += r.pm10;
      acc.temp += r.temp;
      acc.hum += r.hum;
    }
    (Object.keys(acc) as MetricKey[]).forEach((k) => (acc[k] = acc[k] / rows.length));
    return acc;
  }, [rows]);

  const bucketLabel =
    bucket === 0
      ? `원본 ${periodSec < 60 ? `${periodSec}초` : `${periodSec / 60}분`}`
      : bucket === 60
      ? "1분 평균"
      : bucket === 600
      ? "10분 평균"
      : "1시간 평균";

  function downloadCsv() {
    if (!rows || !range) return;
    const head = ["측정시각", "장치ID", "장치명", ...activeMetrics.map((m) => `${m.label}(${m.unit})`)];
    const lines = [head.join(",")];
    const dev = deviceById(deviceId);
    for (const r of rows) {
      const cols = [
        fmtDateTime(r.ts),
        dev.id,
        dev.name,
        ...activeMetrics.map((m) => String(r[m.key])),
      ];
      lines.push(cols.join(","));
    }
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${deviceId}_${range.from}_${range.to}_${
      bucket === 0 ? `raw${periodSec}s` : `${bucketSec}s`
    }.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHead
        title="로우 데이터 조회"
        right={
          <Btn variant="dark" onClick={downloadCsv} disabled={!rows || !total}>
            <Download size={14} strokeWidth={2.2} />
            CSV 다운로드
          </Btn>
        }
      >
        <span className="pb-[3px] text-[12px] text-muted">
          {bucketLabel} · {fmtNum(total)}행
        </span>
      </PageHead>

      <Panel
        title="조회 조건"
        icon={<Filter size={15} strokeWidth={2.2} />}
        bodyClass="p-4"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Field label="기간 시작">
            <input
              type="date"
              className={inputCls}
              value={range?.from ?? ""}
              onChange={(e) =>
                setRange((r) => (r ? { ...r, from: e.target.value } : r))
              }
            />
          </Field>
          <Field label="기간 종료" hint={`최대 ${MAX_DAYS}일 범위`}>
            <input
              type="date"
              className={inputCls}
              value={range?.to ?? ""}
              onChange={(e) =>
                setRange((r) => (r ? { ...r, to: e.target.value } : r))
              }
            />
          </Field>
          <Field label="장치">
            <select
              className={inputCls}
              value={deviceId}
              onChange={(e) => set({ deviceId: e.target.value })}
            >
              {DEVICES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.id} · {d.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="집계 단위">
            <div className="flex h-[34px] items-center gap-1 rounded-[6px] bg-soft p-[3px]">
              {[
                { v: 0, l: periodSec < 60 ? `원본 ${periodSec}초` : `원본 ${periodSec / 60}분` },
                { v: 60, l: "1분" },
                { v: 600, l: "10분" },
                { v: 3600, l: "1시간" },
              ].map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => setBucket(o.v)}
                  className={cn(
                    "h-full flex-1 whitespace-nowrap rounded-[4px] px-1.5 text-[11.5px] font-semibold transition-colors duration-150",
                    bucket === o.v
                      ? "bg-surface text-ink shadow-[0_1px_2px_rgba(11,28,48,0.08)]"
                      : "text-muted hover:text-ink"
                  )}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </Field>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <span className="sec-label">Metrics</span>
          {METRICS.map((m) => (
            <label
              key={m.key}
              className={cn(
                "inline-flex cursor-pointer select-none items-center gap-1.5 rounded-[6px] border px-2 py-[5px] text-[11.5px] font-semibold transition-colors duration-150",
                metrics[m.key]
                  ? "border-primary-line bg-primary-soft text-primary"
                  : "border-line bg-surface text-muted hover:bg-soft"
              )}
            >
              <input
                type="checkbox"
                className="h-[13px] w-[13px] accent-[var(--primary)]"
                checked={metrics[m.key]}
                onChange={() =>
                  setMetrics((s) => ({ ...s, [m.key]: !s[m.key] }))
                }
              />
              {m.label}
            </label>
          ))}
          {avg ? (
            <div className="ml-auto flex flex-wrap items-center gap-1.5">
              {activeMetrics.map((m) => (
                <Pill key={m.key} tone="mute">
                  {m.label} 평균{" "}
                  <span className="tnum text-ink">{avg[m.key].toFixed(1)}</span>
                </Pill>
              ))}
            </div>
          ) : null}
        </div>
      </Panel>

      <Panel
        title="측정 이력"
        sub={`${bucketLabel} 기준 · 총 ${fmtNum(total)}행`}
        icon={<Table2 size={15} strokeWidth={2.2} />}
        bodyClass="p-0"
        action={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="flex h-[28px] w-[28px] items-center justify-center rounded-[6px] border border-line text-ink disabled:opacity-40"
              aria-label="이전 페이지"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="tnum min-w-[74px] text-center text-[11.5px] text-muted">
              {page + 1} / {fmtNum(pages)}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
              disabled={page >= pages - 1}
              className="flex h-[28px] w-[28px] items-center justify-center rounded-[6px] border border-line text-ink disabled:opacity-40"
              aria-label="다음 페이지"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        }
      >
        <div className="scroll-thin max-h-[560px] overflow-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead className="sticky top-0 z-10 bg-soft/95 backdrop-blur">
              <tr>
                <Th className="w-[180px]">측정 시각</Th>
                <Th className="w-[150px]">장치</Th>
                {activeMetrics.map((m) => (
                  <Th key={m.key} align="right">
                    {m.label}
                    <span className="ml-1 font-medium normal-case text-muted/70">
                      {m.unit}
                    </span>
                  </Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {view.map((r) => (
                <tr key={r.ts} className="hover:bg-soft/60">
                  <Td className="tnum text-muted-strong">{fmtDateTime(r.ts)}</Td>
                  <Td>
                    <span className="font-semibold">{deviceId}</span>
                    <span className="ml-1.5 text-muted">
                      {deviceById(deviceId).name}
                    </span>
                  </Td>
                  {activeMetrics.map((m) => (
                    <Td key={m.key} align="right">
                      {r[m.key].toFixed(1)}
                    </Td>
                  ))}
                </tr>
              ))}
              {rows && !total ? (
                <tr>
                  <Td colSpan={2 + activeMetrics.length} align="center">
                    <span className="block py-10 text-muted">
                      조건에 해당하는 측정값이 없습니다
                    </span>
                  </Td>
                </tr>
              ) : null}
              {!rows
                ? Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i}>
                      <Td colSpan={2 + activeMetrics.length} className="py-3">
                        <span className="block h-3 w-full animate-pulse rounded bg-soft-2" />
                      </Td>
                    </tr>
                  ))
                : null}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5 text-[11.5px] text-muted">
          <span className="tnum">
            {total
              ? `${fmtNum(page * PAGE_SIZE + 1)}–${fmtNum(
                  Math.min(total, (page + 1) * PAGE_SIZE)
                )} / ${fmtNum(total)}행`
              : "0행"}
          </span>
          <span className="tnum">
            CSV 예상 용량 약 {Math.max(1, Math.round((total * 60) / 1000))} KB
          </span>
        </div>
      </Panel>
    </div>
  );
}
