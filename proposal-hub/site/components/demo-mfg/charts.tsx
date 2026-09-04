"use client";

import { clsx } from "clsx";

export function ColumnChart({
  data,
  height = 150,
  format = (v: number) => v.toLocaleString("ko-KR"),
  highlightLast = true,
}: {
  data: { label: string; value: number }[];
  height?: number;
  format?: (v: number) => string;
  highlightLast?: boolean;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {data.map((d, i) => {
        const last = highlightLast && i === data.length - 1;
        return (
          <div key={d.label} className="group flex flex-1 flex-col items-center gap-1">
            <span className="text-[10px] font-semibold tabular-nums text-[#6B7280] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              {format(d.value)}
            </span>
            <div className="flex w-full flex-1 items-end">
              <div
                className={clsx(
                  "w-full rounded-t-[3px] transition-colors duration-150",
                  last ? "bg-[#FE7743]" : "bg-[#447D9B] group-hover:bg-[#366379]"
                )}
                style={{ height: `${(d.value / max) * 100}%` }}
              />
            </div>
            <span className="text-[9px] tabular-nums text-[#9CA3AF]">{d.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function BarList({
  data,
  format = (v: number) => v.toLocaleString("ko-KR"),
  color = "#447D9B",
}: {
  data: { label: string; value: number; sub?: string }[];
  format?: (v: number) => string;
  color?: string;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="space-y-2.5">
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[12px] text-[#091413]">{d.label}</span>
            <span className="shrink-0 text-[12px] font-semibold tabular-nums text-[#091413]">
              {format(d.value)}
            </span>
          </div>
          <div className="mt-1 h-[6px] w-full rounded-full bg-[#F5F5F5]">
            <div
              className="h-full rounded-full transition-[width] duration-300"
              style={{ width: `${(d.value / max) * 100}%`, background: color }}
            />
          </div>
          {d.sub && (
            <p className="mt-0.5 text-[10px] tabular-nums text-[#9CA3AF]">{d.sub}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export function Donut({
  items,
  size = 148,
  thickness = 26,
  centerLabel,
  centerValue,
}: {
  items: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const total = items.reduce((s, i) => s + i.value, 0);
  let acc = 0;
  const stops = items
    .map((i) => {
      const from = (acc / total) * 100;
      acc += i.value;
      const to = (acc / total) * 100;
      return `${i.color} ${from}% ${to}%`;
    })
    .join(", ");

  return (
    <div className="flex items-center gap-5">
      <div
        className="relative shrink-0 rounded-full"
        style={{ width: size, height: size, background: `conic-gradient(${stops})` }}
      >
        <div
          className="absolute rounded-full bg-white"
          style={{
            inset: thickness,
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {centerLabel && (
            <span className="text-[10px] text-[#6B7280]">{centerLabel}</span>
          )}
          {centerValue && (
            <span className="text-[15px] font-bold tabular-nums text-[#091413]">
              {centerValue}
            </span>
          )}
        </div>
      </div>
      <ul className="min-w-0 flex-1 space-y-1.5">
        {items.map((i) => (
          <li key={i.label} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
              style={{ background: i.color }}
            />
            <span className="min-w-0 flex-1 truncate text-[12px] text-[#091413]">
              {i.label}
            </span>
            <span className="text-[12px] font-semibold tabular-nums text-[#091413]">
              {((i.value / total) * 100).toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LineChart({
  labels,
  series,
  height = 190,
  unitSuffix = "",
}: {
  labels: string[];
  series: { name: string; values: number[]; color: string }[];
  height?: number;
  unitSuffix?: string;
}) {
  const all = series.flatMap((s) => s.values);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const pad = (max - min) * 0.15 || 1;
  const lo = min - pad;
  const hi = max + pad;
  const w = 640;
  const h = height;
  const padL = 40;
  const padB = 22;
  const padT = 10;
  const padR = 8;

  const x = (i: number) =>
    padL + (i / Math.max(1, labels.length - 1)) * (w - padL - padR);
  const y = (v: number) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);

  const ticks = [lo, lo + (hi - lo) / 2, hi];

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }}>
        {ticks.map((t, i) => (
          <g key={i}>
            <line
              x1={padL}
              x2={w - padR}
              y1={y(t)}
              y2={y(t)}
              stroke="#EDEDED"
              strokeWidth={1}
            />
            <text
              x={padL - 6}
              y={y(t) + 3}
              textAnchor="end"
              fontSize={9}
              fill="#9CA3AF"
            >
              {t.toFixed(0)}
            </text>
          </g>
        ))}
        {labels.map((l, i) => (
          <text
            key={l}
            x={x(i)}
            y={h - 6}
            textAnchor="middle"
            fontSize={9}
            fill="#9CA3AF"
          >
            {l}
          </text>
        ))}
        {series.map((s) => (
          <g key={s.name}>
            <polyline
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {s.values.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={2.5} fill={s.color} />
            ))}
          </g>
        ))}
      </svg>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-1.5">
            <span
              className="h-[3px] w-4 rounded-full"
              style={{ background: s.color }}
            />
            <span className="text-[11px] text-[#4B5563]">
              {s.name}
              {unitSuffix}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Waterfall({
  base,
  steps,
  total,
  format,
}: {
  base: { label: string; value: number };
  steps: { label: string; value: number; color: string }[];
  total: { label: string; value: number };
  format: (v: number) => string;
}) {
  const max = total.value * 1.06;
  const h = 200;
  let running = base.value;
  const bars: {
    label: string;
    bottom: number;
    height: number;
    color: string;
    value: string;
    strong?: boolean;
  }[] = [
    {
      label: base.label,
      bottom: 0,
      height: (base.value / max) * 100,
      color: "#C7D4DC",
      value: format(base.value),
      strong: true,
    },
  ];
  for (const s of steps) {
    bars.push({
      label: s.label,
      bottom: (running / max) * 100,
      height: (s.value / max) * 100,
      color: s.color,
      value: "+" + format(s.value),
    });
    running += s.value;
  }
  bars.push({
    label: total.label,
    bottom: 0,
    height: (total.value / max) * 100,
    color: "#273F4F",
    value: format(total.value),
    strong: true,
  });

  return (
    <div>
      <div className="relative flex gap-2" style={{ height: h }}>
        {bars.map((b, i) => (
          <div key={i} className="relative flex-1">
            <div
              className="absolute w-full rounded-[3px] transition-all duration-300"
              style={{
                bottom: `${b.bottom}%`,
                height: `${Math.max(b.height, 1.2)}%`,
                background: b.color,
              }}
            />
            <span
              className="absolute w-full text-center text-[10px] font-semibold tabular-nums text-[#091413]"
              style={{ bottom: `calc(${b.bottom + b.height}% + 4px)` }}
            >
              {b.value}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 border-t border-[#D7D7D7] pt-2">
        {bars.map((b, i) => (
          <span
            key={i}
            className={clsx(
              "flex-1 text-center text-[10px] leading-tight",
              b.strong ? "font-semibold text-[#091413]" : "text-[#6B7280]"
            )}
          >
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StackedBars({
  labels,
  series,
  format,
  height = 160,
}: {
  labels: string[];
  series: { name: string; values: number[]; color: string }[];
  format: (v: number) => string;
  height?: number;
}) {
  const totals = labels.map((_, i) =>
    series.reduce((s, ser) => s + ser.values[i], 0)
  );
  const max = Math.max(...totals);
  return (
    <div>
      <div className="flex items-end gap-3" style={{ height }}>
        {labels.map((l, i) => (
          <div key={l} className="group flex flex-1 flex-col items-center gap-1">
            <span className="text-[10px] font-semibold tabular-nums text-[#6B7280] opacity-0 transition-opacity group-hover:opacity-100">
              {format(totals[i])}
            </span>
            <div className="flex w-full flex-1 flex-col justify-end">
              {series.map((s) => (
                <div
                  key={s.name}
                  style={{
                    height: `${(s.values[i] / max) * 100}%`,
                    background: s.color,
                  }}
                />
              ))}
            </div>
            <span className="text-[9px] tabular-nums text-[#9CA3AF]">{l}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-[2px]"
              style={{ background: s.color }}
            />
            <span className="text-[11px] text-[#4B5563]">{s.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
