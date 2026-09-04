"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SEED_LEADS, THERAPISTS, now, type Lead, type Stage, type Pay } from "./data";

const KEY = "srp-demo-v1";

type State = { leads: Lead[]; seq: number };
const initial: State = { leads: SEED_LEADS, seq: 15 };

type NewLead = {
  guardian: string; phone: string; senior: string; age: number;
  region: string; disease: string; goal: string; mobility: string;
};

type Ctx = State & {
  ready: boolean;
  toast: string | null;
  notify: (m: string) => void;
  createLead: (d: NewLead) => string;
  payLead: (id: string, ok: boolean) => void;
  setStage: (id: string, s: Stage) => void;
  assign: (id: string, therapistId: string) => void;
  setMemo: (id: string, memo: string) => void;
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

  const push = (l: Lead, text: string, by: string): Lead => ({
    ...l, history: [...l.history, { at: now(), text, by }],
  });

  const value = useMemo<Ctx>(() => ({
    ...state,
    ready,
    toast,
    notify,

    createLead: (d) => {
      const id = `l${Date.now()}`;
      const dt = new Date();
      const p = (x: number) => String(x).padStart(2, "0");
      const code = `R-${String(dt.getFullYear()).slice(2)}${p(dt.getMonth() + 1)}${p(dt.getDate())}-${String(state.seq).padStart(3, "0")}`;
      setState((s) => ({
        seq: s.seq + 1,
        leads: [{
          id, code, ...d, stage: "신청" as Stage, pay: "미결제" as Pay,
          source: "meta_carousel_a", createdAt: now(), therapistId: null, memo: "",
          history: [{ at: now(), text: "신청 접수", by: "고객" }],
        }, ...s.leads],
      }));
      return id;
    },

    payLead: (id, ok) =>
      setState((s) => ({
        ...s,
        leads: s.leads.map((l) => l.id !== id ? l : push(
          { ...l, pay: ok ? "결제완료" : "결제실패" },
          ok ? "계약금 결제 완료 (168,000원)" : "결제 실패 — 재시도 안내",
          ok ? "고객" : "시스템",
        )),
      })),

    setStage: (id, st) =>
      setState((s) => ({
        ...s,
        leads: s.leads.map((l) => l.id !== id ? l : push({ ...l, stage: st }, `상태 변경 → ${st}`, "관리자")),
      })),

    assign: (id, tid) =>
      setState((s) => ({
        ...s,
        leads: s.leads.map((l) => l.id !== id ? l : push(
          { ...l, therapistId: tid, stage: "배정" as Stage },
          `${THERAPISTS.find((t) => t.id === tid)?.name} 배정`,
          "관리자",
        )),
      })),

    setMemo: (id, memo) => setState((s) => ({ ...s, leads: s.leads.map((l) => l.id === id ? { ...l, memo } : l) })),

    reset: () => {
      try { window.localStorage.removeItem(KEY); } catch {}
      setState(initial);
    },
  }), [state, ready, toast, notify]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useDemo() {
  const ctx = useContext(C);
  if (!ctx) throw new Error("DemoProvider missing");
  return ctx;
}
