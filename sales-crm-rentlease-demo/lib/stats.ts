import type { DB, Lead, LeadEvent } from "./types";
import { dateToDay } from "./data";

export const hasCall = (l: Lead) => l.events.some((e) => e.type === "통화" && e.result === "통화성공");
export const hasQuote = (l: Lead) => l.events.some((e) => e.type === "견적");
export const isContracted = (l: Lead) => l.status === "계약완료";
export const ownerTrail = (l: Lead) => {
  const out: string[] = [];
  for (const e of l.events) if (e.repId && !out.includes(e.repId)) out.push(e.repId);
  return out;
};
export const callAttempts = (l: Lead) => l.events.filter((e) => e.type === "통화").length;

export function firstContactMinutes(l: Lead): number | null {
  const first = l.events.find((e) => e.type === "통화");
  if (!first) return null;
  return Math.max(1, first.ts - l.createdTs);
}

export function pickEvent(l: Lead): LeadEvent | undefined {
  return l.events.find((e) => e.type === "획득");
}

export interface MediaRow {
  id: string;
  name: string;
  channel: string;
  spend: number;
  leads: Lead[];
  valid: Lead[];
  called: Lead[];
  quoted: Lead[];
  contracted: Lead[];
  rate: number;
  cpa: number;
  revenue: number;
  profit: number;
}

export function mediaRows(db: DB): MediaRow[] {
  return db.media.map((m) => {
    const leads = db.leads.filter((l) => l.mediaId === m.id);
    const valid = leads.filter((l) => l.valid);
    const called = valid.filter(hasCall);
    const quoted = called.filter(hasQuote);
    const contracted = leads.filter(isContracted);
    const revenue = contracted.reduce((s, l) => s + (l.contract?.commission ?? 0), 0);
    return {
      id: m.id,
      name: m.name,
      channel: m.channel,
      spend: m.spend,
      leads, valid, called, quoted, contracted,
      rate: leads.length ? (contracted.length / leads.length) * 100 : 0,
      cpa: contracted.length ? m.spend / contracted.length : 0,
      revenue,
      profit: revenue - m.spend,
    };
  });
}

export interface RepRow {
  id: string;
  name: string;
  team: string;
  role: string;
  assigned: Lead[];
  called: Lead[];
  quoted: Lead[];
  contracted: Lead[];
  picked: Lead[];
  pickedContracted: Lead[];
  recontacted: Lead[];
  callRate: number;
  quoteRate: number;
  contractRate: number;
  pickContractRate: number;
  recontactRate: number;
  firstContact: number | null;
  revenue: number;
}

export function repRows(db: DB): RepRow[] {
  return db.reps
    .filter((r) => r.role !== "관리자")
    .map((r) => {
      const assigned = db.leads.filter((l) =>
        l.events.some((e) => (e.type === "배정" || e.type === "획득") && e.repId === r.id)
      );
      const called = assigned.filter((l) =>
        l.events.some((e) => e.type === "통화" && e.result === "통화성공" && e.repId === r.id)
      );
      const quoted = assigned.filter((l) => l.events.some((e) => e.type === "견적" && e.repId === r.id));
      const contracted = db.leads.filter((l) => isContracted(l) && l.contract?.repId === r.id);
      const picked = db.leads.filter((l) => l.events.some((e) => e.type === "획득" && e.repId === r.id));
      const pickedContracted = picked.filter((l) => isContracted(l) && l.contract?.repId === r.id);
      const recontacted = assigned.filter(
        (l) => l.events.filter((e) => (e.type === "통화" || e.type === "상담") && e.repId === r.id).length >= 2
      );
      const fcs = assigned
        .map(firstContactMinutes)
        .filter((v): v is number => v !== null);
      const revenue = contracted.reduce((s, l) => s + (l.contract?.commission ?? 0), 0);
      return {
        id: r.id, name: r.name, team: r.team, role: r.role,
        assigned, called, quoted, contracted, picked, pickedContracted, recontacted,
        callRate: assigned.length ? (called.length / assigned.length) * 100 : 0,
        quoteRate: called.length ? (quoted.length / called.length) * 100 : 0,
        contractRate: assigned.length ? (contracted.length / assigned.length) * 100 : 0,
        pickContractRate: picked.length ? (pickedContracted.length / picked.length) * 100 : 0,
        recontactRate: assigned.length ? (recontacted.length / assigned.length) * 100 : 0,
        firstContact: fcs.length ? Math.round(fcs.reduce((a, b) => a + b, 0) / fcs.length) : null,
        revenue,
      };
    });
}

export function openStats(db: DB) {
  const opened = db.leads.filter((l) => l.openCount > 0);
  const byReason = (["3차부재", "7일 무접촉"] as const).map((reason) => ({
    reason,
    leads: db.leads.filter((l) => l.events.some((e) => e.type === "오픈" && e.reason === reason)),
  }));
  const picked = opened.filter((l) => l.events.some((e) => e.type === "획득"));
  const reConsult = picked.filter((l) => {
    const idx = l.events.findIndex((e) => e.type === "획득");
    return l.events.slice(idx).some((e) => e.type === "통화" && e.result === "통화성공");
  });
  const reQuoted = picked.filter((l) => {
    const idx = l.events.findIndex((e) => e.type === "획득");
    return l.events.slice(idx).some((e) => e.type === "견적");
  });
  const reContracted = picked.filter(isContracted);
  const pool = db.leads.filter((l) => l.isOpen);

  const dist = [1, 2].map((n) => ({
    n,
    leads: reContracted.filter((l) => l.openCount === n),
  }));

  const days = reContracted
    .map((l) => dateToDay(l.contract!.signedAt) - dateToDay(l.createdAt))
    .filter((d) => d >= 0);
  const avgDays = days.length ? days.reduce((a, b) => a + b, 0) / days.length : 0;

  const perRep = db.reps
    .filter((r) => r.role !== "관리자")
    .map((r) => {
      const p = db.leads.filter((l) => l.events.some((e) => e.type === "획득" && e.repId === r.id));
      const c = p.filter((l) => isContracted(l) && l.contract?.repId === r.id);
      return { rep: r, picked: p, contracted: c, rate: p.length ? (c.length / p.length) * 100 : 0 };
    })
    .sort((a, b) => b.picked.length - a.picked.length);

  return { opened, byReason, picked, reConsult, reQuoted, reContracted, pool, dist, avgDays, perRep };
}

export function funnel(db: DB) {
  const spend = db.media.reduce((s, m) => s + m.spend, 0);
  const leads = db.leads;
  const valid = leads.filter((l) => l.valid);
  const called = valid.filter(hasCall);
  const quoted = called.filter(hasQuote);
  const contracted = leads.filter(isContracted);
  return { spend, leads, valid, called, quoted, contracted };
}

export function statusCount(db: DB, status: Lead["status"]) {
  return db.leads.filter((l) => l.status === status);
}

export function todayCalls(db: DB, today: string) {
  return db.leads
    .filter((l) => l.nextCallAt?.startsWith(today) && l.repId)
    .sort((a, b) => (a.nextCallAt! < b.nextCallAt! ? -1 : 1));
}
