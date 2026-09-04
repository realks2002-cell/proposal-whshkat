import {
  CHANNELS, SEED_FX, salesRow, devById,
  type Collection, type Condition, type Currency, type Game,
} from "./data";

export const won = (n: number) => `${n < 0 ? "-" : ""}₩${Math.abs(Math.round(n)).toLocaleString("ko-KR")}`;
export const num = (n: number) => Math.round(n).toLocaleString("ko-KR");
export const pct = (n: number) => `${(n * 100).toFixed(n * 100 % 1 === 0 ? 0 : 1)}%`;

const SYMBOL: Record<Currency, string> = { KRW: "₩", USD: "$", JPY: "¥", EUR: "€" };

export function money(n: number, cur: Currency) {
  const abs = Math.abs(n);
  const body = cur === "USD" || cur === "EUR"
    ? abs.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.round(abs).toLocaleString("ko-KR");
  return `${n < 0 ? "-" : ""}${SYMBOL[cur]}${body}`;
}

export const fxOf = (quarter: string, cur: Currency) => SEED_FX[quarter]?.[cur] ?? 1;
export const toKRW = (amount: number, cur: Currency, quarter: string) => amount * fxOf(quarter, cur);

/* ── 로열티 산정 ───────────────────────────────────── */

export function royaltyOf(cond: Condition, revenueKRW: number, units: number) {
  switch (cond.type) {
    case "rate":
      return Math.max(revenueKRW * cond.rate, cond.minGuarantee);
    case "unit":
      return Math.max(units * cond.unitPrice, cond.minGuarantee);
    case "tier": {
      let rest = revenueKRW;
      let prev = 0;
      let sum = 0;
      for (const t of cond.tiers) {
        const cap = t.upTo ?? Infinity;
        const band = Math.max(0, Math.min(revenueKRW, cap) - prev);
        if (band <= 0) { prev = cap; continue; }
        sum += band * t.rate;
        rest -= band;
        prev = cap;
        if (rest <= 0) break;
      }
      return Math.max(sum, cond.minGuarantee);
    }
    case "advance": {
      const gross = revenueKRW * cond.rate;
      const remain = Math.max(0, cond.advanceTotal - cond.recouped);
      return Math.max(0, gross - remain);
    }
  }
}

export function effectiveRate(cond: Condition, revenueKRW: number, units: number) {
  if (revenueKRW <= 0) return 0;
  return royaltyOf(cond, revenueKRW, units) / revenueKRW;
}

export function rateLabel(cond: Condition) {
  switch (cond.type) {
    case "rate": return pct(cond.rate);
    case "unit": return `${num(cond.unitPrice)}원/개`;
    case "tier": return cond.tiers.map((t) => pct(t.rate)).join(" · ");
    case "advance": return `${pct(cond.rate)} (선급 차감)`;
  }
}

/* ── 분기 정산 라인 ────────────────────────────────── */

export type Line = {
  gameId: string;
  title: string;
  devId: string;
  devName: string;
  currency: Currency;
  units: number;
  grossKRW: number;
  feeKRW: number;
  revenueKRW: number;
  byChannel: { channelId: string; units: number; gross: number; currency: Currency; feeRate: number; krwGross: number; krwFee: number; krw: number; collected: boolean }[];
  autoRoyalty: number;
  royaltyKRW: number;
  adjusted: boolean;
  reason: string;
  fx: number;
  payout: number;
  cond: Condition;
};

export function buildLines(
  games: Game[],
  quarter: string,
  collections: Record<string, Collection>,
  adjustments: Record<string, { original: number; adjusted: number; reason: string }>,
): Line[] {
  return games
    .filter((g) => g.active)
    .map((g) => {
      const byChannel = g.channels.map((cid) => {
        const row = salesRow(quarter, cid, g.id);
        const ch = CHANNELS.find((x) => x.id === cid);
        const collected = (collections[cid]?.status ?? "미수집") !== "미수집";
        const gross = row && collected && ch ? row.gross : 0;
        const feeRate = ch?.feeRate ?? 0;
        const cur = ch?.currency ?? "KRW";
        const krwGross = toKRW(gross, cur, quarter);
        const krwFee = krwGross * feeRate;
        return {
          channelId: cid,
          units: row && collected ? row.units : 0,
          gross,
          currency: cur,
          feeRate,
          krwGross,
          krwFee,
          krw: krwGross - krwFee,
          collected,
        };
      });
      const units = byChannel.reduce((s, r) => s + r.units, 0);
      const grossKRW = byChannel.reduce((s, r) => s + r.krwGross, 0);
      const feeKRW = byChannel.reduce((s, r) => s + r.krwFee, 0);
      const revenueKRW = grossKRW - feeKRW;
      const autoRoyalty = royaltyOf(g.condition, revenueKRW, units);
      const adj = adjustments[`${quarter}|${g.id}`];
      const royaltyKRW = adj ? adj.adjusted : autoRoyalty;
      const dev = devById(g.devId)!;
      const fx = fxOf(quarter, dev.currency);
      return {
        gameId: g.id,
        title: g.title,
        devId: g.devId,
        devName: dev.name,
        currency: dev.currency,
        units,
        grossKRW,
        feeKRW,
        revenueKRW,
        byChannel,
        autoRoyalty,
        royaltyKRW,
        adjusted: !!adj,
        reason: adj?.reason ?? "",
        fx,
        payout: royaltyKRW / fx,
        cond: g.condition,
      };
    });
}

/* ── 기타 ──────────────────────────────────────────── */

export const uid = (p: string) => `${p}${Math.random().toString(36).slice(2, 8)}`;

export function stamp(d = new Date("2026-08-31T14:20:00")) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export function quarterLabel(q: string) {
  const [y, qq] = q.split("-");
  return `${y}년 ${qq.replace("Q", "")}분기`;
}
