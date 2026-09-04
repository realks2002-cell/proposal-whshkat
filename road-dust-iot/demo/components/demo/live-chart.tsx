"use client";

import { useMemo } from "react";
import type { Sample } from "@/lib/demo/data";
import { fmtClock } from "@/lib/demo/data";

export type SeriesKey = "pm1" | "pm25" | "pm10";

export const SERIES: { key: SeriesKey; label: string; color: string }[] = [
  { key: "pm1", label: "PM1.0", color: "#16325C" },
  { key: "pm25", label: "PM2.5", color: "#0051D5" },
  { key: "pm10", label: "PM10", color: "#D97706" },
];

const W = 600;
const H = 276;

export function LiveChart({
  points,
  visible,
  markerFrom,
}: {
  points: Sample[];
  visible: Record<SeriesKey, boolean>;
  markerFrom?: number | null;
}) {
  const { yMax, ticks, paths, lastPts } = useMemo(() => {
    let max = 0;
    for (const p of points) {
      for (const s of SERIES) if (visible[s.key]) max = Math.max(max, p[s.key]);
    }
    const yMax = Math.max(40, Math.ceil((max * 1.18) / 20) * 20);
    const n = Math.max(points.length - 1, 1);
    const x = (i: number) => (i / n) * W;
    const y = (v: number) => H - (Math.min(v, yMax) / yMax) * H;

    const paths = SERIES.filter((s) => visible[s.key]).map((s) => ({
      ...s,
      d: points.map((p, i) => `${x(i)},${y(p[s.key])}`).join(" "),
      area:
        `0,${H} ` +
        points.map((p, i) => `${x(i)},${y(p[s.key])}`).join(" ") +
        ` ${W},${H}`,
    }));

    const lastPts = SERIES.filter((s) => visible[s.key]).map((s) => ({
      ...s,
      cx: W,
      cy: points.length ? y(points[points.length - 1][s.key]) : H,
    }));

    const ticks = [0, 1, 2, 3, 4].map((i) => ({
      v: Math.round((yMax / 4) * (4 - i)),
      top: (i / 4) * 100,
    }));

    return { yMax, ticks, paths, lastPts };
  }, [points, visible]);

  const markerX = useMemo(() => {
    if (!markerFrom || points.length < 2) return null;
    const idx = points.findIndex((p) => p.ts >= markerFrom);
    if (idx <= 0) return null;
    return (idx / (points.length - 1)) * 100;
  }, [markerFrom, points]);

  return (
    <div className="min-w-0">
      <div className="relative pl-[38px] pr-1">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[38px]">
          {ticks.map((t) => (
            <span
              key={t.v}
              className="tnum absolute right-1.5 -translate-y-1/2 text-[10px] text-muted"
              style={{ top: `${t.top}%` }}
            >
              {t.v}
            </span>
          ))}
        </div>

        <div className="relative h-[276px] w-full overflow-hidden rounded-[6px] border border-line bg-soft/40">
          {ticks.map((t) => (
            <span
              key={t.v}
              className="absolute left-0 right-0 border-t border-dashed border-line"
              style={{ top: `${t.top}%` }}
            />
          ))}

          {markerX !== null ? (
            <span
              className="absolute bottom-0 top-0 w-px bg-primary/45"
              style={{ left: `${markerX}%` }}
            />
          ) : null}

          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden
          >
            {paths
              .filter((p) => p.key === "pm25")
              .map((p) => (
                <polygon key={p.key} points={p.area} fill={p.color} opacity={0.07} />
              ))}
            {paths.map((p) => (
              <polyline
                key={p.key}
                points={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth={1.8}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden
          >
            {lastPts.map((p) => (
              <circle
                key={p.key}
                cx={p.cx - 3}
                cy={p.cy}
                r={3}
                fill={p.color}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        </div>

        <div className="mt-1.5 flex justify-between text-[10px] text-muted">
          <span className="tnum">
            {points.length ? fmtClock(points[0].ts) : "--:--:--"}
          </span>
          <span className="tnum">
            {points.length
              ? fmtClock(points[Math.floor(points.length / 2)].ts)
              : "--:--:--"}
          </span>
          <span className="tnum">
            {points.length ? fmtClock(points[points.length - 1].ts) : "--:--:--"}
          </span>
        </div>
      </div>
      <span className="sr-only">최대 눈금 {yMax} ㎍/m³</span>
    </div>
  );
}
