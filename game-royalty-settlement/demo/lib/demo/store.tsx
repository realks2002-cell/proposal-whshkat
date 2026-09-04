"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  SEED_ACCOUNTS, SEED_ADJUSTMENTS, SEED_COLLECTIONS, SEED_GAMES, SEED_GAPS,
  SEED_MAPPINGS, SEED_OCR, SEED_REPORTS, SEED_TEMPLATES, CHANNELS,
  channelById, collectionOf, toKRW, CURRENT_Q,
  type Account, type Adjustment, type Channel, type Collection, type Game, type GapRow,
  type Mapping, type OcrCell, type ReportDoc, type SettleStatus, type Template,
} from "./data";
import { stamp } from "./calc";

const KEY = "grs-demo-v1";

type State = {
  quarter: string;
  channels: Channel[];
  collections: Record<string, Record<string, Collection>>;
  mappings: Record<string, Mapping>;
  games: Game[];
  gaps: GapRow[];
  ocr: OcrCell[];
  ocrDone: boolean;
  adjustments: Record<string, Adjustment>;
  settle: Record<string, SettleStatus>;
  reports: ReportDoc[];
  templates: Template[];
  accounts: Account[];
};

const initial: State = {
  quarter: CURRENT_Q,
  channels: CHANNELS,
  collections: SEED_COLLECTIONS,
  mappings: SEED_MAPPINGS,
  games: SEED_GAMES,
  gaps: SEED_GAPS,
  ocr: SEED_OCR,
  ocrDone: false,
  adjustments: SEED_ADJUSTMENTS,
  settle: { "2026-Q2": "작성중", "2026-Q1": "확정", "2025-Q4": "확정" },
  reports: SEED_REPORTS,
  templates: SEED_TEMPLATES,
  accounts: SEED_ACCOUNTS,
};

type Ctx = State & {
  ready: boolean;
  toast: string | null;
  notify: (m: string) => void;
  setQuarter: (q: string) => void;
  markCollected: (channelId: string, meta: { file: string; by?: string }) => void;
  fillGaps: () => void;
  saveMapping: (channelId: string, m: Mapping) => void;
  addChannel: (ch: Channel, m: Mapping, columns: string[]) => void;
  updateOcr: (gameId: string, patch: Partial<OcrCell>) => void;
  confirmOcr: () => void;
  addGame: (g: Game) => void;
  updateGame: (id: string, patch: Partial<Game>) => void;
  adjust: (gameId: string, original: number, adjusted: number, reason: string) => void;
  clearAdjust: (gameId: string) => void;
  setSettle: (s: SettleStatus) => void;
  addReport: (r: ReportDoc) => void;
  addTemplate: (t: Template) => void;
  setDevTemplate: (devId: string, templateId: string) => void;
  togglePerm: (accountId: string, menu: string) => void;
  toggleConfirm: (accountId: string) => void;
  reset: () => void;
};

const C = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  }, [state, ready]);

  const notify = useCallback((m: string) => {
    setToast(m);
    window.setTimeout(() => setToast((t) => (t === m ? null : t)), 2600);
  }, []);

  const value = useMemo<Ctx>(() => {
    return {
      ...state,
      ready,
      toast,
      notify,
      setQuarter: (q) => setState((s) => ({ ...s, quarter: q })),

      markCollected: (channelId, meta) =>
        setState((s) => {
          const next = collectionOf(s.quarter, channelId, "완료", {
            updatedAt: stamp(),
            by: meta.by ?? "한지우",
            file: meta.file,
          });
          return { ...s, collections: { ...s.collections, [s.quarter]: { ...s.collections[s.quarter], [channelId]: next } } };
        }),

      fillGaps: () =>
        setState((s) => {
          const cur = s.collections[s.quarter]?.xbox;
          if (!cur) return s;
          const next: Collection = { ...cur, status: "완료", missing: 0, updatedAt: stamp() };
          return { ...s, gaps: [], collections: { ...s.collections, [s.quarter]: { ...s.collections[s.quarter], xbox: next } } };
        }),

      saveMapping: (channelId, m) => setState((s) => ({ ...s, mappings: { ...s.mappings, [channelId]: m } })),

      addChannel: (ch, m, columns) =>
        setState((s) => ({
          ...s,
          channels: [...s.channels, { ...ch, columns } as Channel],
          mappings: { ...s.mappings, [ch.id]: m },
          collections: {
            ...s.collections,
            [s.quarter]: {
              ...s.collections[s.quarter],
              [ch.id]: { status: "미수집", rows: 0, amountKRW: 0, updatedAt: "", by: "", file: "", missing: 0 },
            },
          },
        })),

      updateOcr: (gameId, patch) =>
        setState((s) => ({ ...s, ocr: s.ocr.map((o) => (o.gameId === gameId ? { ...o, ...patch, conf: 1 } : o)) })),

      confirmOcr: () =>
        setState((s) => {
          const ch = channelById("dmm")!;
          const total = s.ocr.reduce((a, o) => a + o.amount, 0);
          const next: Collection = {
            status: "완료",
            rows: s.ocr.length,
            amountKRW: toKRW(total, "JPY", s.quarter),
            updatedAt: stamp(),
            by: "한지우",
            file: `${ch.short}_2026Q2_report.png`,
            missing: 0,
          };
          return { ...s, ocrDone: true, collections: { ...s.collections, [s.quarter]: { ...s.collections[s.quarter], dmm: next } } };
        }),

      addGame: (g) => setState((s) => ({ ...s, games: [...s.games, g] })),
      updateGame: (id, patch) => setState((s) => ({ ...s, games: s.games.map((g) => (g.id === id ? { ...g, ...patch } : g)) })),

      adjust: (gameId, original, adjusted, reason) =>
        setState((s) => ({
          ...s,
          adjustments: {
            ...s.adjustments,
            [`${s.quarter}|${gameId}`]: { original, adjusted, reason, by: "한지우", at: stamp() },
          },
        })),

      clearAdjust: (gameId) =>
        setState((s) => {
          const next = { ...s.adjustments };
          delete next[`${s.quarter}|${gameId}`];
          return { ...s, adjustments: next };
        }),

      setSettle: (st) => setState((s) => ({ ...s, settle: { ...s.settle, [s.quarter]: st } })),

      addReport: (r) => setState((s) => ({ ...s, reports: [r, ...s.reports.filter((x) => x.id !== r.id)] })),
      addTemplate: (t) => setState((s) => ({ ...s, templates: [...s.templates, t] })),
      setDevTemplate: (devId, templateId) =>
        setState((s) => ({ ...s, games: s.games.map((g) => (g.devId === devId ? { ...g, templateId } : g)) })),

      togglePerm: (accountId, menu) =>
        setState((s) => ({
          ...s,
          accounts: s.accounts.map((a) =>
            a.id === accountId
              ? { ...a, view: a.view.includes(menu as never) ? a.view.filter((m) => m !== menu) : [...a.view, menu as never] }
              : a,
          ),
        })),

      toggleConfirm: (accountId) =>
        setState((s) => ({ ...s, accounts: s.accounts.map((a) => (a.id === accountId ? { ...a, confirm: !a.confirm } : a)) })),

      reset: () => {
        try { window.localStorage.removeItem(KEY); } catch {}
        setState(initial);
      },
    } as Ctx;
  }, [state, ready, toast, notify]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useDemo() {
  const ctx = useContext(C);
  if (!ctx) throw new Error("DemoProvider missing");
  return ctx;
}
