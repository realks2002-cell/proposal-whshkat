"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const C = {
  primary: "var(--primary)",
  accent: "var(--accent)",
  violet: "#7C6CFF",
  amber: "#F59E0B",
  red: "#EF4444",
  slate: "#94A3B8",
};

export const SERIES = [C.primary, C.accent, C.violet, C.amber, C.red, C.slate];

const AXIS = { fontSize: 11, fill: "var(--muted)" } as const;
const GRID = "var(--line)";

const TOOLTIP = {
  contentStyle: {
    borderRadius: 5,
    border: "1px solid var(--line)",
    fontSize: 12,
    padding: "6px 10px",
    boxShadow: "0 4px 16px rgba(26,23,38,.08)",
  },
  labelStyle: { fontSize: 11, color: "var(--muted)", marginBottom: 2 },
  itemStyle: { fontSize: 12, padding: 0 },
} as const;

const LEGEND = { wrapperStyle: { fontSize: 11, paddingTop: 4 } } as const;

export type MonthPoint = {
  month: number;
  label: string;
  건수: number;
  발생율: number;
  목표: number;
  이수율: number;
  접수: number;
  해제: number;
  미해제: number;
  경보: number;
  제안: number;
  채택: number;
};

function Frame({ children, height = 220 }: { children: React.ReactElement; height?: number }) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}

export function TrendChart({ data, focus }: { data: MonthPoint[]; focus: number }) {
  return (
    <Frame height={240}>
      <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={{ stroke: GRID }} />
        <YAxis yAxisId="l" tick={AXIS} tickLine={false} axisLine={false} width={52} />
        <YAxis yAxisId="r" orientation="right" tick={AXIS} tickLine={false} axisLine={false} width={48} unit="%" />
        <Tooltip {...TOOLTIP} />
        <Legend {...LEGEND} />
        <ReferenceLine yAxisId="l" x={`${focus}월`} stroke={C.violet} strokeDasharray="3 3" />
        <Bar isAnimationActive={false} yAxisId="l" dataKey="건수" fill={C.primary} radius={[3, 3, 0, 0]} maxBarSize={26} />
        <Line isAnimationActive={false} yAxisId="r" type="monotone" dataKey="발생율" stroke={C.accent} strokeWidth={2} dot={{ r: 2 }} />
        <Line isAnimationActive={false} yAxisId="r" type="monotone" dataKey="목표" stroke={C.red} strokeWidth={1.5} strokeDasharray="4 3" dot={false} />
      </ComposedChart>
    </Frame>
  );
}

export function TopSitesChart({ data }: { data: Array<{ name: string; 건수: number }> }) {
  return (
    <Frame height={Math.max(220, data.length * 30 + 36)}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, bottom: 0, left: 8 }}>
        <CartesianGrid stroke={GRID} horizontal={false} />
        <XAxis type="number" tick={AXIS} tickLine={false} axisLine={{ stroke: GRID }} />
        <YAxis type="category" dataKey="name" tick={{ ...AXIS, fontSize: 10 }} tickLine={false} axisLine={false} width={160} interval={0} />
        <Tooltip {...TOOLTIP} cursor={{ fill: "var(--soft)" }} />
        <Bar isAnimationActive={false} dataKey="건수" fill={C.primary} radius={[0, 3, 3, 0]} maxBarSize={14} />
      </BarChart>
    </Frame>
  );
}

export function DonutChart({
  data,
  center,
  centerLabel,
  colors = SERIES,
  height = 220,
}: {
  data: Array<{ name: string; value: number }>;
  center?: string;
  centerLabel?: string;
  colors?: string[];
  height?: number;
}) {
  return (
    <div className="relative">
      <Frame height={height}>
        <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <Tooltip {...TOOLTIP} />
          <Legend {...LEGEND} />
          <Pie
            isAnimationActive={false}
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="56%"
            outerRadius="80%"
            paddingAngle={2}
            stroke="var(--surface)"
            strokeWidth={2}
          >
            {data.map((d, i) => (
              <Cell key={d.name} fill={colors[i % colors.length]} />
            ))}
          </Pie>
        </PieChart>
      </Frame>
      {center ? (
        <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center justify-center" style={{ height: height - 24 }}>
          <span className="text-[20px] font-bold tabular-nums leading-none text-ink">{center}</span>
          {centerLabel ? <span className="mt-1 text-[11px] text-muted">{centerLabel}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

export function KindCompareChart({ data }: { data: Array<{ name: string; 건수: number; 발생율: number; 목표: number }> }) {
  return (
    <Frame>
      <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="name" tick={AXIS} tickLine={false} axisLine={{ stroke: GRID }} />
        <YAxis yAxisId="l" tick={AXIS} tickLine={false} axisLine={false} width={52} />
        <YAxis yAxisId="r" orientation="right" tick={AXIS} tickLine={false} axisLine={false} width={48} unit="%" />
        <Tooltip {...TOOLTIP} cursor={{ fill: "var(--soft)" }} />
        <Legend {...LEGEND} />
        <Bar isAnimationActive={false} yAxisId="l" dataKey="건수" fill={C.primary} radius={[3, 3, 0, 0]} maxBarSize={44} />
        <Line isAnimationActive={false} yAxisId="r" type="monotone" dataKey="발생율" stroke={C.accent} strokeWidth={2} dot={{ r: 3 }} />
      </ComposedChart>
    </Frame>
  );
}

export function EduChart({ data, focus }: { data: MonthPoint[]; focus: number }) {
  return (
    <Frame>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
        <defs>
          <linearGradient id="eduFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.accent} stopOpacity={0.28} />
            <stop offset="100%" stopColor={C.accent} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={{ stroke: GRID }} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} width={52} domain={[60, 100]} unit="%" />
        <Tooltip {...TOOLTIP} />
        <ReferenceLine x={`${focus}월`} stroke={C.violet} strokeDasharray="3 3" />
        <ReferenceLine y={95} stroke={C.red} strokeDasharray="4 3" />
        <Area isAnimationActive={false} type="monotone" dataKey="이수율" stroke={C.accent} strokeWidth={2} fill="url(#eduFill)" />
      </AreaChart>
    </Frame>
  );
}

export function WorkStopChart({ data, focus }: { data: MonthPoint[]; focus: number }) {
  return (
    <Frame>
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={{ stroke: GRID }} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} width={48} allowDecimals={false} />
        <Tooltip {...TOOLTIP} cursor={{ fill: "var(--soft)" }} />
        <Legend {...LEGEND} />
        <ReferenceLine x={`${focus}월`} stroke={C.violet} strokeDasharray="3 3" />
        <Bar isAnimationActive={false} dataKey="해제" stackId="ws" fill={C.accent} maxBarSize={26} />
        <Bar isAnimationActive={false} dataKey="미해제" stackId="ws" fill={C.amber} radius={[3, 3, 0, 0]} maxBarSize={26} />
      </BarChart>
    </Frame>
  );
}

export function AlertChart({ data, focus }: { data: MonthPoint[]; focus: number }) {
  return (
    <Frame>
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={{ stroke: GRID }} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} width={48} allowDecimals={false} />
        <Tooltip {...TOOLTIP} cursor={{ fill: "var(--soft)" }} />
        <Bar isAnimationActive={false} dataKey="경보" fill={C.violet} radius={[3, 3, 0, 0]} maxBarSize={22}>
          {data.map((d) => (
            <Cell key={d.label} fill={d.month === focus ? C.primary : C.violet} />
          ))}
        </Bar>
      </BarChart>
    </Frame>
  );
}
