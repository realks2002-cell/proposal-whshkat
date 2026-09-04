import { ASSETS, CORPS, PERIODS, type Asset, type AssetClass, type Corp } from "./data";

export const corpOf = (code: string): Corp => CORPS.find((c) => c.code === code)!;

const ym = (s: string) => { const [y, m] = s.split("-").map(Number); return y * 12 + (m - 1); };
export const monthsBetween = (a: string, b: string) => ym(b) - ym(a);

/** 상각 개시 월 (취득월 or 익월) */
export function startMonth(a: Asset): string {
  const c = corpOf(a.corp);
  const [y, m] = a.acqDate.slice(0, 7).split("-").map(Number);
  const t = y * 12 + (m - 1) + (c.startRule === "next" ? 1 : 0);
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
}

export const depreciableBase = (a: Asset) => a.cost - a.residual;
export const totalMonths = (a: Asset) => a.life * 12;

/** 월 상각액 — 마지막 달에 단수 정리 */
export function monthlyDep(a: Asset, idx: number): number {
  const n = totalMonths(a);
  const base = depreciableBase(a);
  if (idx < 0 || idx >= n) return 0;
  const per = Math.floor(base / n);
  return idx === n - 1 ? base - per * (n - 1) : per;
}

/** 특정 기간(YYYY-MM) 말 기준 누계 상각액 */
export function accumAt(a: Asset, period: string): number {
  const s = startMonth(a);
  const elapsed = monthsBetween(s, period) + 1; // 해당 월 포함
  const n = totalMonths(a);
  const k = Math.max(0, Math.min(elapsed, n));
  if (k === 0) return 0;
  const base = depreciableBase(a);
  const per = Math.floor(base / n);
  return k === n ? base : per * k;
}

export function depOf(a: Asset, period: string): number {
  const idx = monthsBetween(startMonth(a), period);
  if (idx < 0) return 0;
  if (a.disposed && period > a.disposed.date.slice(0, 7)) return 0;
  return monthlyDep(a, idx);
}

export const bookValueAt = (a: Asset, period: string) => a.cost - accumAt(a, period);

export const isActiveAt = (a: Asset, period: string) =>
  a.acqDate.slice(0, 7) <= period && (!a.disposed || a.disposed.date.slice(0, 7) > period);

export const acquiredIn = (a: Asset, period: string) => a.acqDate.slice(0, 7) === period;
export const disposedIn = (a: Asset, period: string) => a.disposed?.date.slice(0, 7) === period;

export type Roll = { open: number; acq: number; disp: number; dep: number; fx: number; close: number };
const zero = (): Roll => ({ open: 0, acq: 0, disp: 0, dep: 0, fx: 0, close: 0 });

const prevPeriod = (p: string) => { const t = ym(p) - 1; return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`; };

/** 롤포워드(현지통화): 기초 + 취득 − 처분 − 상각 = 기말 */
export function rollforward(assets: Asset[], period: string): Roll {
  const prev = prevPeriod(period);
  const r = zero();
  for (const a of assets) {
    const wasActive = isActiveAt(a, prev);
    const nowActive = isActiveAt(a, period);
    if (wasActive) r.open += bookValueAt(a, prev);
    if (acquiredIn(a, period)) r.acq += a.cost;
    if (disposedIn(a, period)) r.disp += bookValueAt(a, prev);
    if (nowActive) { r.dep += depOf(a, period); r.close += bookValueAt(a, period); }
  }
  return r;
}

export const rollDiff = (r: Roll) => r.open + r.acq - r.disp - r.dep + r.fx - r.close;

/** 현지통화 → KRW. BS 항목은 기말환율, 손익·거래 항목은 평균환율.
 *  그 차이는 환율변동효과(fx)로 흡수시켜 롤포워드 등식을 성립시킨다. */
export function toKRW(r: Roll, c: Corp): Roll {
  const open = Math.round(r.open * c.rateEnd);
  const acq = Math.round(r.acq * c.rateAvg);
  const disp = Math.round(r.disp * c.rateAvg);
  const dep = Math.round(r.dep * c.rateAvg);
  const close = Math.round(r.close * c.rateEnd);
  return { open, acq, disp, dep, close, fx: close - (open + acq - disp - dep) };
}

export const sumRolls = (rs: Roll[]): Roll => rs.reduce((a, b) => ({
  open: a.open + b.open, acq: a.acq + b.acq, disp: a.disp + b.disp,
  dep: a.dep + b.dep, fx: a.fx + b.fx, close: a.close + b.close,
}), zero());

const CLASSES: AssetClass[] = ["building", "machinery", "vehicle", "fixture", "software", "rights"];

/** (법인 × 분류) 격자에서 한 번만 환산해, 어느 축으로 합쳐도 합계가 같도록 한다 */
function grid(period: string) {
  const cells: { corp: Corp; cls: AssetClass; local: Roll; krw: Roll }[] = [];
  for (const c of CORPS) {
    for (const cls of CLASSES) {
      const list = ASSETS.filter((a) => a.corp === c.code && a.cls === cls);
      if (!list.length) continue;
      const local = rollforward(list, period);
      cells.push({ corp: c, cls, local, krw: toKRW(local, c) });
    }
  }
  return cells;
}

export function byCorp(period: string) {
  const g = grid(period);
  return CORPS.map((c) => {
    const cells = g.filter((x) => x.corp.code === c.code);
    return { corp: c, roll: sumRolls(cells.map((x) => x.local)), krw: sumRolls(cells.map((x) => x.krw)) };
  });
}

export function byClass(period: string, corps?: string[]) {
  const g = grid(period).filter((x) => !corps || corps.includes(x.corp.code));
  return CLASSES.map((cls) => ({ cls, roll: sumRolls(g.filter((x) => x.cls === cls).map((x) => x.krw)) }));
}

/** 분류 → 법인별 내역 (드릴다운 2단계) */
export function classByCorp(period: string, cls: AssetClass) {
  return grid(period).filter((x) => x.cls === cls).map((x) => ({ corp: x.corp, local: x.local, krw: x.krw }));
}

export const fmt = (n: number, dec = 0) =>
  n.toLocaleString("ko-KR", { minimumFractionDigits: dec, maximumFractionDigits: dec });

export { PERIODS };
