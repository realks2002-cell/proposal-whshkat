import {
  GRADES,
  IRR_TYPES,
  MY_SITE,
  type MonthlyRecord,
  type Role,
  type Site,
  type SiteKind,
} from "./data";
import type { DemoState } from "./store";

export type Filters = {
  year: number;
  kind: "전체" | SiteKind;
  site: string;
  month: number;
};

const rk = (c: string, y: number, m: number) => `${c}|${y}|${m}`;

function empty(siteCode: string, year: number, month: number, targetRate: number): MonthlyRecord {
  return {
    siteCode,
    year,
    month,
    inspections: 0,
    irrational: 0,
    byType: {},
    byGrade: {},
    targetRate,
    workStopReceived: 0,
    workStopReleased: 0,
    eduTarget: 0,
    eduDone: 0,
    suggestions: 0,
    suggestionsAdopted: 0,
    alerts: 0,
  };
}

function bump(target: Record<string, number>, src: Record<string, number>) {
  for (const [k, v] of Object.entries(src)) target[k] = (target[k] ?? 0) + v;
}

export function effectiveRecords(state: DemoState): MonthlyRecord[] {
  const map = new Map<string, MonthlyRecord>();
  for (const r of state.records) {
    map.set(rk(r.siteCode, r.year, r.month), { ...r, byType: { ...r.byType }, byGrade: { ...r.byGrade } });
  }
  const kindOf = new Map(state.sites.map((s) => [s.code, s.kind]));
  const ensure = (code: string, y: number, m: number) => {
    const k = rk(code, y, m);
    let rec = map.get(k);
    if (!rec) {
      rec = empty(code, y, m, kindOf.get(code) === "하이테크" ? 2.2 : 2.8);
      map.set(k, rec);
    }
    return rec;
  };

  for (const b of state.batches) {
    if (b.status !== "반영됨") continue;
    const rec = ensure(b.siteCode, b.year, b.month);
    rec.irrational += b.delta.irrational;
    bump(rec.byType, b.delta.byType);
    bump(rec.byGrade, b.delta.byGrade);
  }

  for (const e of state.entries) {
    const y = Number(e.date.slice(0, 4));
    const m = Number(e.date.slice(5, 7));
    if (!y || !m) continue;
    const rec = ensure(e.siteCode, y, m);
    if (e.kind === "irrational") {
      rec.irrational += e.count;
      rec.byType[e.type] = (rec.byType[e.type] ?? 0) + e.count;
      rec.byGrade[e.grade] = (rec.byGrade[e.grade] ?? 0) + e.count;
    } else if (e.kind === "suggestion") {
      rec.suggestions += 1;
      if (e.status === "채택") rec.suggestionsAdopted += 1;
    } else if (e.kind === "workstop") {
      rec.workStopReceived += 1;
      if (e.status === "해제완료") rec.workStopReleased += 1;
    } else if (e.kind === "alert") {
      rec.alerts += 1;
    }
  }

  return [...map.values()];
}

export function scopeSites(sites: Site[], role: Role, filters: Filters): Site[] {
  let list = sites;
  if (role === "site") list = list.filter((s) => s.code === MY_SITE);
  if (filters.kind !== "전체") list = list.filter((s) => s.kind === filters.kind);
  if (filters.site !== "전체") list = list.filter((s) => s.code === filters.site);
  return list;
}

export type Agg = {
  inspections: number;
  irrational: number;
  byType: Record<string, number>;
  byGrade: Record<string, number>;
  targetRate: number;
  workStopReceived: number;
  workStopReleased: number;
  eduTarget: number;
  eduDone: number;
  suggestions: number;
  suggestionsAdopted: number;
  alerts: number;
};

export function aggregate(recs: MonthlyRecord[]): Agg {
  const out: Agg = {
    inspections: 0,
    irrational: 0,
    byType: {},
    byGrade: {},
    targetRate: 0,
    workStopReceived: 0,
    workStopReleased: 0,
    eduTarget: 0,
    eduDone: 0,
    suggestions: 0,
    suggestionsAdopted: 0,
    alerts: 0,
  };
  let tw = 0;
  for (const r of recs) {
    out.inspections += r.inspections;
    out.irrational += r.irrational;
    bump(out.byType, r.byType);
    bump(out.byGrade, r.byGrade);
    out.workStopReceived += r.workStopReceived;
    out.workStopReleased += r.workStopReleased;
    out.eduTarget += r.eduTarget;
    out.eduDone += r.eduDone;
    out.suggestions += r.suggestions;
    out.suggestionsAdopted += r.suggestionsAdopted;
    out.alerts += r.alerts;
    out.targetRate += r.targetRate * Math.max(1, r.inspections);
    tw += Math.max(1, r.inspections);
  }
  out.targetRate = tw ? out.targetRate / tw : 0;
  return out;
}

export const rate = (a: Agg) => (a.inspections ? (a.irrational / a.inspections) * 100 : 0);
export const eduRate = (a: Agg) => (a.eduTarget ? (a.eduDone / a.eduTarget) * 100 : 0);
export const adoptRate = (a: Agg) => (a.suggestions ? (a.suggestionsAdopted / a.suggestions) * 100 : 0);
export const achieve = (a: Agg) => {
  const r = rate(a);
  return r ? (a.targetRate / r) * 100 : 0;
};

export type Scoped = {
  sites: Site[];
  codes: Set<string>;
  yearRecs: MonthlyRecord[];
  periodRecs: MonthlyRecord[];
  focusMonth: number;
  compareLabel: string;
  current: Agg;
  previous: Agg;
};

export function scope(state: DemoState, filters: Filters, all: MonthlyRecord[]): Scoped {
  const sites = scopeSites(state.sites, state.role, filters);
  const codes = new Set(sites.map((s) => s.code));
  const yearRecs = all.filter((r) => r.year === filters.year && codes.has(r.siteCode));
  const periodRecs = filters.month ? yearRecs.filter((r) => r.month === filters.month) : yearRecs;

  const months = [...new Set(yearRecs.filter((r) => r.inspections > 0).map((r) => r.month))].sort((a, b) => a - b);
  const focusMonth = filters.month || months[months.length - 1] || 1;

  const inPeriod = new Set(periodRecs.map((r) => r.month));
  const prevY = filters.month ? (filters.month === 1 ? filters.year - 1 : filters.year) : filters.year - 1;
  const prevM = filters.month === 1 ? 12 : filters.month - 1;
  const prevRecs = filters.month
    ? all.filter((r) => r.year === prevY && r.month === prevM && codes.has(r.siteCode))
    : all.filter((r) => r.year === prevY && inPeriod.has(r.month) && codes.has(r.siteCode));

  return {
    sites,
    codes,
    yearRecs,
    periodRecs,
    focusMonth,
    compareLabel: filters.month ? "전월 대비" : "전년 동기 대비",
    current: aggregate(periodRecs),
    previous: aggregate(prevRecs),
  };
}

export function monthlySeries(recs: MonthlyRecord[]) {
  const byMonth = new Map<number, MonthlyRecord[]>();
  for (const r of recs) {
    const arr = byMonth.get(r.month) ?? [];
    arr.push(r);
    byMonth.set(r.month, arr);
  }
  return [...byMonth.keys()]
    .sort((a, b) => a - b)
    .map((m) => {
      const a = aggregate(byMonth.get(m)!);
      return {
        month: m,
        label: `${m}월`,
        건수: a.irrational,
        발생율: Number(rate(a).toFixed(2)),
        목표: Number(a.targetRate.toFixed(2)),
        이수율: Number(eduRate(a).toFixed(1)),
        접수: a.workStopReceived,
        해제: a.workStopReleased,
        미해제: Math.max(0, a.workStopReceived - a.workStopReleased),
        경보: a.alerts,
        제안: a.suggestions,
        채택: a.suggestionsAdopted,
      };
    });
}

export function siteRows(recs: MonthlyRecord[], sites: Site[]) {
  const bySite = new Map<string, MonthlyRecord[]>();
  for (const r of recs) {
    const arr = bySite.get(r.siteCode) ?? [];
    arr.push(r);
    bySite.set(r.siteCode, arr);
  }
  return sites
    .map((s) => {
      const a = aggregate(bySite.get(s.code) ?? []);
      return {
        code: s.code,
        name: s.name,
        kind: s.kind,
        active: s.active,
        inspections: a.inspections,
        irrational: a.irrational,
        rate: rate(a),
        target: a.targetRate,
        achieve: achieve(a),
        workStop: a.workStopReceived,
        suggestions: a.suggestions,
        adopted: a.suggestionsAdopted,
      };
    })
    .filter((r) => r.inspections > 0 || r.irrational > 0);
}

export function typeDist(a: Agg) {
  return IRR_TYPES.map((t) => ({ name: t, value: a.byType[t] ?? 0 })).filter((d) => d.value > 0);
}

export function gradeDist(a: Agg) {
  return GRADES.map((g) => ({ name: `위험등급 ${g}`, value: a.byGrade[g] ?? 0 })).filter((d) => d.value > 0);
}

export function kindCompare(recs: MonthlyRecord[], sites: Site[]) {
  const kindOf = new Map(sites.map((s) => [s.code, s.kind]));
  const groups: Record<string, MonthlyRecord[]> = { 일반현장: [], 하이테크: [] };
  for (const r of recs) {
    const k = kindOf.get(r.siteCode);
    if (k) groups[k].push(r);
  }
  return (["일반현장", "하이테크"] as const)
    .map((k) => {
      const a = aggregate(groups[k]);
      return { name: k, 건수: a.irrational, 발생율: Number(rate(a).toFixed(2)), 목표: Number(a.targetRate.toFixed(2)) };
    })
    .filter((d) => d.건수 > 0);
}
