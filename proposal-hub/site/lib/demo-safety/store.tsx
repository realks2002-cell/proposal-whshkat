"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";
import {
  buildBatches,
  buildEntries,
  buildRecords,
  SEED_ALIASES,
  SEED_UNMAPPED,
  SITES,
  type Alias,
  type Batch,
  type Entry,
  type MonthlyRecord,
  type Role,
  type Site,
} from "./data";

const KEY = "safety-demo-v1";

export type DemoState = {
  role: Role;
  sites: Site[];
  aliases: Alias[];
  unmapped: string[];
  records: MonthlyRecord[];
  batches: Batch[];
  entries: Entry[];
};

export function seedState(): DemoState {
  return {
    role: "admin",
    sites: SITES.map((s) => ({ ...s })),
    aliases: SEED_ALIASES.map((a) => ({ ...a })),
    unmapped: [...SEED_UNMAPPED],
    records: buildRecords(),
    batches: buildBatches(),
    entries: buildEntries(),
  };
}

type Action =
  | { type: "HYDRATE"; state: DemoState }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "ADD_ALIAS"; raw: string; code: string; source: Alias["source"] }
  | { type: "REMOVE_ALIAS"; id: string }
  | { type: "ADD_UNMAPPED"; raw: string }
  | { type: "ADD_SITE"; site: Site }
  | { type: "UPDATE_SITE"; code: string; patch: Partial<Site> }
  | { type: "APPLY_BATCH"; batch: Batch }
  | { type: "ADD_ENTRY"; entry: Entry }
  | { type: "DELETE_ENTRY"; id: string };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.state;
    case "RESET":
      return seedState();
    case "SET_ROLE":
      return { ...state, role: action.role };
    case "ADD_ALIAS": {
      if (state.aliases.some((a) => a.raw === action.raw && a.code === action.code)) return state;
      const alias: Alias = {
        id: `al-${Date.now()}-${Math.round(Math.random() * 1e4)}`,
        raw: action.raw,
        code: action.code,
        source: action.source,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      return { ...state, aliases: [alias, ...state.aliases], unmapped: state.unmapped.filter((u) => u !== action.raw) };
    }
    case "REMOVE_ALIAS":
      return { ...state, aliases: state.aliases.filter((a) => a.id !== action.id) };
    case "ADD_UNMAPPED":
      return state.unmapped.includes(action.raw) ? state : { ...state, unmapped: [action.raw, ...state.unmapped] };
    case "ADD_SITE":
      return state.sites.some((s) => s.code === action.site.code)
        ? state
        : { ...state, sites: [...state.sites, action.site] };
    case "UPDATE_SITE":
      return { ...state, sites: state.sites.map((s) => (s.code === action.code ? { ...s, ...action.patch } : s)) };
    case "APPLY_BATCH": {
      const b = action.batch;
      const batches = state.batches.map((x) =>
        x.status === "반영됨" && x.siteCode === b.siteCode && x.year === b.year && x.month === b.month
          ? { ...x, status: "대체됨" as const }
          : x,
      );
      return { ...state, batches: [b, ...batches] };
    }
    case "ADD_ENTRY":
      return { ...state, entries: [action.entry, ...state.entries] };
    case "DELETE_ENTRY":
      return { ...state, entries: state.entries.filter((e) => e.id !== action.id) };
    default:
      return state;
  }
}

type Ctx = { state: DemoState; dispatch: React.Dispatch<Action>; hydrated: boolean };

const DemoCtx = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null, seedState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DemoState>;
        if (parsed && Array.isArray(parsed.records) && parsed.records.length > 0) {
          dispatch({ type: "HYDRATE", state: { ...seedState(), ...parsed } as DemoState });
        }
      }
    } catch {
      /* 손상된 저장값은 시드로 진행 */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* 저장 용량 초과 시 무시 */
    }
  }, [state, hydrated]);

  const value = useMemo(() => ({ state, dispatch, hydrated }), [state, hydrated]);
  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoCtx);
  if (!ctx) throw new Error("DemoProvider 안에서만 사용할 수 있습니다.");
  return ctx;
}
