"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  CircleCheck,
  Gauge,
  Inbox,
  Thermometer,
  TriangleAlert,
  Wind,
} from "lucide-react";
import { LiveChart, SERIES, type SeriesKey } from "@/components/demo/live-chart";
import { Panel, Pill, Stat, Switch, PageHead } from "@/components/demo/ui";
import { useNow, useStore } from "@/lib/demo/store";
import {
  GRADE_CLASS,
  GRADE_LABEL,
  dayGaps,
  deviceById,
  fmtClock,
  fmtElapsed,
  fmtNum,
  gapRecords,
  gradePm10,
  gradePm25,
  sampleAt,
  startOfDay,
  statusOf,
  type Sample,
} from "@/lib/demo/data";
import { cn } from "@/lib/utils";

const POINTS = 60;
const TICK = 1000;
const CAPTURE_TARGET = 0.42;

export default function LivePage() {
  const { deviceId, periodSec, captureOn, set, resentIds } = useStore();
  const dev = deviceById(deviceId);
  const status = statusOf(dev);
  const offline = status === "offline";

  const [points, setPoints] = useState<Sample[]>([]);
  const [factor, setFactor] = useState(1);
  const [lastRecv, setLastRecv] = useState<number | null>(null);
  const [toggleTs, setToggleTs] = useState<number | null>(null);
  const [visible, setVisible] = useState<Record<SeriesKey, boolean>>({
    pm1: true,
    pm25: true,
    pm10: true,
  });

  const factorRef = useRef(1);
  const captureRef = useRef(captureOn);
  captureRef.current = captureOn;

  const now = useNow(1000);

  useEffect(() => {
    factorRef.current = 1;
    setFactor(1);
    setToggleTs(null);
    const t0 = Date.now();
    const seed: Sample[] = [];
    for (let i = POINTS - 1; i >= 0; i--) {
      seed.push(sampleAt(deviceId, t0 - i * TICK));
    }
    setPoints(seed);
    setLastRecv(offline ? t0 - dev.lastSeenSec * 1000 : t0);
  }, [deviceId, offline, dev.lastSeenSec]);

  useEffect(() => {
    if (offline) return;
    const id = setInterval(() => {
      const target = captureRef.current ? CAPTURE_TARGET : 1;
      const next = factorRef.current + (target - factorRef.current) * 0.28;
      factorRef.current = Math.abs(next - target) < 0.004 ? target : next;
      setFactor(factorRef.current);
      const t = Date.now();
      setPoints((prev) => [
        ...prev.slice(-(POINTS - 1)),
        sampleAt(deviceId, t, factorRef.current),
      ]);
      setLastRecv(t);
    }, TICK);
    return () => clearInterval(id);
  }, [deviceId, offline]);

  const last = points.length ? points[points.length - 1] : null;
  const reduction = Math.round((1 - factor) * 100);

  const today = useMemo(() => {
    if (!now) return null;
    const day0 = startOfDay(now);
    const expected = Math.floor((now - day0) / 1000 / periodSec);
    const gaps = dayGaps(deviceId, now);
    let missing = 0;
    let recovered = 0;
    for (const g of gaps) {
      const rec = gapRecords(g, periodSec);
      if (g.autoResent || resentIds.includes(g.id)) recovered += rec;
      else missing += rec;
    }
    return {
      expected,
      missing,
      recovered,
      collected: Math.max(0, expected - missing),
    };
  }, [now, deviceId, periodSec, resentIds]);

  const elapsed =
    now && lastRecv ? Math.max(0, Math.floor((now - lastRecv) / 1000)) : null;

  return (
    <div className="flex flex-col gap-4">
      <PageHead
        title="실시간 모니터링"
        right={
          <>
            <Pill tone={offline ? "bad" : "ok"}>
              <span
                className={cn(
                  "h-[6px] w-[6px] rounded-full",
                  offline ? "bg-danger" : "dot-live bg-primary"
                )}
              />
              {offline ? "수신 중단" : "실시간 수신"}
            </Pill>
            <span className="tnum hidden text-[11.5px] text-muted sm:inline">
              {now ? fmtClock(now) : "--:--:--"} 기준
            </span>
          </>
        }
      >
        <span className="pb-[3px] text-[12px] text-muted">
          {dev.id} · {dev.name}
        </span>
      </PageHead>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="PM2.5 현재값"
          sub="Fine Dust PM2.5"
          value={last ? last.pm25.toFixed(1) : "—"}
          unit="㎍/m³"
          gauge={last ? (last.pm25 / 75) * 100 : 0}
          gaugeClass={
            last && last.pm25 > 35
              ? last.pm25 > 75
                ? "bg-danger"
                : "bg-warning"
              : "bg-primary"
          }
          right={
            last ? (
              <span
                className={cn(
                  "rounded-[5px] border px-1.5 py-[2px] text-[11px] font-bold",
                  GRADE_CLASS[gradePm25(last.pm25)]
                )}
              >
                {GRADE_LABEL[gradePm25(last.pm25)]}
              </span>
            ) : null
          }
          foot={
            captureOn && reduction > 3 ? (
              <span className="font-semibold text-primary">
                포집 가동 · 기준 대비 {reduction}% 감소
              </span>
            ) : (
              "기준: 좋음 0–15 / 보통 16–35 / 나쁨 36–75"
            )
          }
        />
        <Stat
          label="PM10 현재값"
          sub="Coarse Dust PM10"
          value={last ? last.pm10.toFixed(1) : "—"}
          unit="㎍/m³"
          gauge={last ? (last.pm10 / 150) * 100 : 0}
          gaugeClass={
            last && last.pm10 > 80
              ? last.pm10 > 150
                ? "bg-danger"
                : "bg-warning"
              : "bg-primary"
          }
          right={
            last ? (
              <span
                className={cn(
                  "rounded-[5px] border px-1.5 py-[2px] text-[11px] font-bold",
                  GRADE_CLASS[gradePm10(last.pm10)]
                )}
              >
                {GRADE_LABEL[gradePm10(last.pm10)]}
              </span>
            ) : null
          }
          foot={`PM1.0 ${last ? last.pm1.toFixed(1) : "—"} ㎍/m³ 동시 측정`}
        />
        <Stat
          label="온도 / 습도"
          sub="Temperature · Humidity"
          value={last ? last.temp.toFixed(1) : "—"}
          unit="℃"
          gauge={last ? ((last.temp - 10) / 25) * 100 : 0}
          gaugeClass="bg-dark"
          tone="dark"
          right={
            <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-dark-soft text-dark">
              <Thermometer size={14} strokeWidth={2.2} />
            </span>
          }
          foot={`상대습도 ${last ? last.hum.toFixed(1) : "—"} %RH · BME280`}
        />
        <Stat
          label="오늘 수집 건수"
          sub="Records Collected Today"
          value={today ? fmtNum(today.collected) : "—"}
          unit="건"
          gauge={today && today.expected ? (today.collected / today.expected) * 100 : 0}
          gaugeClass={today && today.missing > 0 ? "bg-warning" : "bg-success"}
          right={
            <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-soft text-muted-strong">
              <Inbox size={14} strokeWidth={2.2} />
            </span>
          }
          foot={
            today ? (
              <>
                예상 {fmtNum(today.expected)}건 ·{" "}
                <span
                  className={
                    today.missing ? "font-semibold text-warning" : "text-success"
                  }
                >
                  결측 {fmtNum(today.missing)}건
                </span>
              </>
            ) : null
          }
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-[1.6fr_1fr]">
        <Panel
          title="측정 항목 시계열"
          sub={`최근 ${POINTS}초 · 1초 단위 수신 스트림`}
          icon={<Activity size={15} strokeWidth={2.2} />}
          action={
            <div className="flex items-center gap-1">
              {SERIES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() =>
                    setVisible((v) => ({ ...v, [s.key]: !v[s.key] }))
                  }
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-[5px] text-[11.5px] font-semibold transition-colors duration-150",
                    visible[s.key]
                      ? "border-line bg-surface text-ink shadow-[0_1px_2px_rgba(11,28,48,0.05)]"
                      : "border-transparent bg-soft text-muted"
                  )}
                  aria-pressed={visible[s.key]}
                >
                  <span
                    className="h-[7px] w-[7px] rounded-full"
                    style={{
                      background: visible[s.key] ? s.color : "var(--line-strong)",
                    }}
                  />
                  {s.label}
                </button>
              ))}
            </div>
          }
        >
          <LiveChart points={points} visible={visible} markerFrom={toggleTs} />

          <div
            className={cn(
              "mt-3 flex flex-wrap items-center gap-3 rounded-[6px] border px-3 py-2.5 transition-colors duration-200",
              captureOn
                ? "border-primary-line bg-primary-soft"
                : "border-line bg-soft"
            )}
          >
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-[6px]",
                captureOn ? "bg-primary text-white" : "bg-surface text-muted"
              )}
            >
              <Wind size={16} strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-ink">포집 장치</p>
              <p className="text-[11.5px] text-muted">
                {captureOn
                  ? `가동 중 · PM2.5 ${reduction}% 저감`
                  : "정지 · 기준값 측정"}
              </p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden items-center gap-2 sm:flex">
                <span className="tnum text-[11px] text-muted">저감률</span>
                <div className="h-[6px] w-[90px] overflow-hidden rounded-full bg-surface">
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-500"
                    style={{ width: `${Math.max(0, reduction)}%` }}
                  />
                </div>
                <span className="tnum w-[34px] text-[12px] font-bold text-primary">
                  {Math.max(0, reduction)}%
                </span>
              </div>
              <Switch
                checked={captureOn}
                label="포집 장치 전원"
                onChange={(v) => {
                  set({ captureOn: v });
                  setToggleTs(Date.now());
                }}
              />
            </div>
          </div>
        </Panel>

        <Panel
          title="장치 상태"
          sub={dev.addr}
          icon={<Gauge size={15} strokeWidth={2.2} />}
          action={
            <Pill tone={offline ? "bad" : status === "delayed" ? "warn" : "good"}>
              {offline ? "오프라인" : status === "delayed" ? "지연" : "정상"}
            </Pill>
          }
          bodyClass="flex flex-col gap-3 p-4"
        >
          <div className="rounded-[6px] border border-line bg-soft px-3 py-2.5">
            <p className="sec-label">Last Received</p>
            <p
              className={cn(
                "tnum mt-1 text-[22px] font-bold leading-none",
                offline ? "text-danger" : "text-ink"
              )}
            >
              {elapsed !== null ? fmtElapsed(elapsed) : "—"}
            </p>
            <p className="tnum mt-1 text-[11.5px] text-muted">
              {lastRecv ? fmtClock(lastRecv) : "--:--:--"} 수신
            </p>
          </div>

          <ul className="flex flex-col gap-2">
            {[
              {
                name: "PMS7003",
                desc: "미세먼지 · PM1.0/2.5/10",
                ok: !offline,
              },
              { name: "BME280", desc: "온도 · 습도 · 기압", ok: true },
            ].map((s) => (
              <li
                key={s.name}
                className="flex items-center gap-2.5 rounded-[6px] border border-line px-3 py-2"
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-[6px]",
                    s.ok
                      ? "bg-success-soft text-success"
                      : "bg-danger-soft text-danger"
                  )}
                >
                  {s.ok ? (
                    <CircleCheck size={14} strokeWidth={2.2} />
                  ) : (
                    <TriangleAlert size={14} strokeWidth={2.2} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-ink">{s.name}</p>
                  <p className="truncate text-[11px] text-muted">{s.desc}</p>
                </div>
                <span
                  className={cn(
                    "ml-auto text-[11.5px] font-semibold",
                    s.ok ? "text-success" : "text-danger"
                  )}
                >
                  {s.ok ? "연결됨" : "응답 없음"}
                </span>
              </li>
            ))}
          </ul>

          <dl className="rounded-[6px] border border-line px-3 py-2.5 text-[12px]">
            {[
              {
                k: "미전송 대기",
                v: today ? `${fmtNum(today.missing)} 건` : "—",
                warn: !!today && today.missing > 0,
              },
              {
                k: "재전송 복구",
                v: today ? `${fmtNum(today.recovered)} 건` : "—",
                warn: false,
              },
              { k: "펌웨어", v: dev.fw, warn: false },
              { k: "설치일", v: dev.installedAt, warn: false },
            ].map((r) => (
              <div
                key={r.k}
                className="flex items-center justify-between border-b border-line/60 py-[6px] last:border-0"
              >
                <dt className="text-muted">{r.k}</dt>
                <dd
                  className={cn(
                    "tnum font-semibold",
                    r.warn ? "text-warning" : "text-ink"
                  )}
                >
                  {r.v}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/demo/gaps"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-[6px] border border-dark bg-dark px-3 py-[7px] text-[12px] font-semibold text-white transition-colors duration-150 hover:bg-dark-hover"
          >
            결측 구간 확인
          </Link>
        </Panel>
      </div>
    </div>
  );
}
