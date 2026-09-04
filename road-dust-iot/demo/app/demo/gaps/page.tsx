"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CloudOff, History, RefreshCw, ShieldCheck } from "lucide-react";
import { Btn, Panel, Pill, Stat, Th, Td, PageHead } from "@/components/demo/ui";
import { useNow, useStore } from "@/lib/demo/store";
import {
  dayGaps,
  deviceById,
  fmtDuration,
  fmtMinOfDay,
  fmtNum,
  gapRecords,
  startOfDay,
} from "@/lib/demo/data";
import { cn } from "@/lib/utils";

export default function GapsPage() {
  const { deviceId, periodSec, resentIds, markResent } = useStore();
  const now = useNow(5000);
  const dev = deviceById(deviceId);

  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  useEffect(() => {
    setProgress(0);
    setRunning(false);
  }, [deviceId]);

  const day0 = now ? startOfDay(now) : 0;
  const nowMin = now ? Math.floor((now - day0) / 60000) : 0;

  const gaps = useMemo(() => (now ? dayGaps(deviceId, now) : []), [deviceId, now]);

  const rows = useMemo(
    () =>
      gaps.map((g) => ({
        ...g,
        records: gapRecords(g, periodSec),
        stored: g.autoResent || resentIds.includes(g.id),
      })),
    [gaps, periodSec, resentIds]
  );

  const queueRows = rows.filter((r) => !r.stored && !r.ongoing);
  const animDone = Math.floor(progress * queueRows.length);
  const animIds = new Set(queueRows.slice(0, animDone).map((r) => r.id));

  const resolved = (r: (typeof rows)[number]) => r.stored || animIds.has(r.id);

  const totals = useMemo(() => {
    let outMin = 0;
    let recovered = 0;
    let pending = 0;
    for (const r of rows) {
      outMin += r.endMin - r.startMin;
      if (resolved(r)) recovered += r.records;
      else pending += r.records;
    }
    return { outMin, recovered, pending, count: rows.length };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, animDone]);

  const canResend = queueRows.length > 0 && !running;

  function runResend() {
    if (!canResend) return;
    setRunning(true);
    setProgress(0);
    const steps = 40;
    let i = 0;
    timer.current = setInterval(() => {
      i += 1;
      setProgress(i / steps);
      if (i >= steps) {
        if (timer.current) clearInterval(timer.current);
        markResent(queueRows.map((r) => r.id));
        setRunning(false);
        setProgress(0);
      }
    }, 45);
  }

  const remaining = running
    ? Math.max(
        0,
        queueRows.reduce((s, r) => s + r.records, 0) -
          queueRows.slice(0, animDone).reduce((s, r) => s + r.records, 0)
      )
    : totals.pending;

  const uptimePct = nowMin ? ((nowMin - totals.outMin) / nowMin) * 100 : 100;

  return (
    <div className="flex flex-col gap-4">
      <PageHead
        title="결측·재전송 현황"
        right={
          <>
            <Pill tone={totals.pending ? "warn" : "good"}>
              미전송 {fmtNum(remaining)}건
            </Pill>
            <Btn variant="dark" onClick={runResend} disabled={!canResend}>
              <RefreshCw
                size={14}
                strokeWidth={2.2}
                className={running ? "animate-spin" : undefined}
              />
              {running ? "재전송 중…" : "재전송 실행"}
            </Btn>
          </>
        }
      >
        <span className="pb-[3px] text-[12px] text-muted">
          {dev.id} · {dev.name} · 오늘 00:00 ~ 현재
        </span>
      </PageHead>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="오늘 끊김 횟수"
          sub="Disconnections"
          value={now ? String(totals.count) : "—"}
          unit="회"
          gauge={Math.min(100, totals.count * 20)}
          gaugeClass={totals.count > 2 ? "bg-warning" : "bg-primary"}
          foot={`누적 ${fmtDuration(totals.outMin)} 단절`}
        />
        <Stat
          label="수집 가동률"
          sub="Uptime Today"
          value={now ? uptimePct.toFixed(2) : "—"}
          unit="%"
          gauge={uptimePct}
          gaugeClass={uptimePct > 98 ? "bg-success" : "bg-warning"}
          foot={`정상 수집 ${fmtDuration(Math.max(0, nowMin - totals.outMin))}`}
        />
        <Stat
          label="재전송 복구"
          sub="Recovered Records"
          value={now ? fmtNum(totals.recovered) : "—"}
          unit="건"
          gauge={
            totals.recovered + totals.pending
              ? (totals.recovered / (totals.recovered + totals.pending)) * 100
              : 100
          }
          gaugeClass="bg-success"
          tone="dark"
          right={
            <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-success-soft text-success">
              <ShieldCheck size={14} strokeWidth={2.2} />
            </span>
          }
          foot="장치 버퍼에서 서버로 재적재 완료"
        />
        <Stat
          label="미전송 대기"
          sub="Pending Queue"
          value={now ? fmtNum(remaining) : "—"}
          unit="건"
          gauge={
            totals.recovered + totals.pending
              ? (remaining / (totals.recovered + totals.pending)) * 100
              : 0
          }
          gaugeClass={remaining ? "bg-warning" : "bg-success"}
          right={
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-[6px]",
                remaining
                  ? "bg-warning-soft text-warning"
                  : "bg-success-soft text-success"
              )}
            >
              <CloudOff size={14} strokeWidth={2.2} />
            </span>
          }
          foot={
            remaining ? "장치 내 보관 중 · 재전송 대기" : "대기 큐 비어 있음"
          }
        />
      </div>

      <Panel
        title="24시간 수집 타임라인"
        icon={<History size={15} strokeWidth={2.2} />}
        bodyClass="px-4 py-5"
      >
        <div className="relative h-[46px] w-full overflow-hidden rounded-[6px] border border-line bg-primary-line">
          <div
            className="absolute inset-y-0 left-0 bg-soft"
            style={{ left: `${(nowMin / 1440) * 100}%`, right: 0 }}
          />
          {rows.map((r) => {
            const left = (r.startMin / 1440) * 100;
            const width = Math.max(0.4, ((r.endMin - r.startMin) / 1440) * 100);
            const ok = resolved(r);
            return (
              <div
                key={r.id}
                title={`${fmtMinOfDay(day0, r.startMin)}–${fmtMinOfDay(
                  day0,
                  r.endMin
                )} · ${r.records}건 ${ok ? "복구 완료" : "미전송"}`}
                className={cn(
                  "absolute inset-y-0 transition-all duration-300",
                  ok ? "hatch-fill" : "bg-muted-strong"
                )}
                style={{ left: `${left}%`, width: `${width}%` }}
              />
            );
          })}
          <div
            className="absolute inset-y-0 w-[2px] bg-dark"
            style={{ left: `calc(${(nowMin / 1440) * 100}% - 1px)` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-muted">
          {["00", "03", "06", "09", "12", "15", "18", "21", "24"].map((h) => (
            <span key={h} className="tnum">
              {h}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-[11.5px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[10px] w-[16px] rounded-[3px] bg-primary-line" />
            정상 수집
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[10px] w-[16px] rounded-[3px] bg-muted-strong" />
            통신 단절 (미전송)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="hatch-fill h-[10px] w-[16px] rounded-[3px]" />
            재전송으로 복구
          </span>
          {running ? (
            <span className="ml-auto inline-flex items-center gap-2 font-semibold text-primary">
              <span className="h-[6px] w-[110px] overflow-hidden rounded-full bg-soft-2">
                <span
                  className="block h-full bg-primary"
                  style={{ width: `${progress * 100}%` }}
                />
              </span>
              큐 {fmtNum(remaining)}건 남음
            </span>
          ) : null}
        </div>
      </Panel>

      <Panel
        title="끊김 구간 목록"
        sub={`측정 주기 ${
          periodSec < 60 ? `${periodSec}초` : `${periodSec / 60}분`
        } 기준 환산`}
        icon={<CloudOff size={15} strokeWidth={2.2} />}
        bodyClass="p-0"
      >
        <div className="scroll-thin overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse">
            <thead>
              <tr className="bg-soft/60">
                <Th>끊김 시작</Th>
                <Th>복구 시각</Th>
                <Th align="right">끊긴 시간</Th>
                <Th align="right">구간 측정 건수</Th>
                <Th align="center">재전송</Th>
                <Th>비고</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const ok = resolved(r);
                return (
                  <tr
                    key={r.id}
                    className={cn(
                      "transition-colors duration-200",
                      !ok && "bg-warning-soft/50",
                      r.ongoing && "bg-danger-soft/60"
                    )}
                  >
                    <Td className="tnum font-semibold">
                      {fmtMinOfDay(day0, r.startMin)}
                    </Td>
                    <Td className="tnum">
                      {r.ongoing ? (
                        <span className="text-danger">복구 안 됨</span>
                      ) : (
                        fmtMinOfDay(day0, r.endMin)
                      )}
                    </Td>
                    <Td align="right">{fmtDuration(r.endMin - r.startMin)}</Td>
                    <Td align="right">{fmtNum(r.records)}</Td>
                    <Td align="center">
                      {r.ongoing ? (
                        <Pill tone="bad">연결 대기</Pill>
                      ) : ok ? (
                        <Pill tone="good">완료</Pill>
                      ) : (
                        <Pill tone="warn">대기</Pill>
                      )}
                    </Td>
                    <Td className="text-muted">
                      {r.ongoing
                        ? "장치 미응답 · 버퍼 누적 중"
                        : ok
                        ? "장치 버퍼 → 서버 재적재 완료"
                        : "장치 내 보관 중"}
                    </Td>
                  </tr>
                );
              })}
              {now && !rows.length ? (
                <tr>
                  <Td colSpan={6} align="center">
                    <span className="block py-10 text-muted">
                      오늘 끊김 구간이 없습니다
                    </span>
                  </Td>
                </tr>
              ) : null}
              {!now
                ? Array.from({ length: 3 }).map((_, i) => (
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
    </div>
  );
}
