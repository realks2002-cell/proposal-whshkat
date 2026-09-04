"use client";

import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import {
  SEED_BOOKINGS, SEED_REVIEWS, SEED_INGREDIENTS, SEED_APPLICANTS,
  SEED_PAYMENTS, SEED_PRESCRIPTIONS,
  type Booking, type Review, type Ingredient, type Applicant,
  type Payment, type Prescription,
} from "./data";

const KEY = "mhtm-demo-v1";

type State = {
  bookings: Booking[];
  reviews: Review[];
  ingredients: Ingredient[];
  applicants: Applicant[];
  payments: Payment[];
  prescriptions: Prescription[];
  activeConsultId: string | null;
};

const initial: State = {
  bookings: SEED_BOOKINGS,
  reviews: SEED_REVIEWS,
  ingredients: SEED_INGREDIENTS,
  applicants: SEED_APPLICANTS,
  payments: SEED_PAYMENTS,
  prescriptions: SEED_PRESCRIPTIONS,
  activeConsultId: null,
};

type Ctx = State & {
  set: <K extends keyof State>(k: K, v: State[K] | ((prev: State[K]) => State[K])) => void;
  addBooking: (b: Booking) => void;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  addPayment: (p: Payment) => void;
  addReview: (r: Review) => void;
  addPrescription: (rx: Prescription) => void;
  toggleReview: (id: string) => void;
  toggleIngredient: (id: string) => void;
  decideApplicant: (id: string, status: "승인" | "반려") => void;
  reset: () => void;
  toast: string | null;
  notify: (msg: string) => void;
  ready: boolean;
};

const DemoCtx = createContext<Ctx | null>(null);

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
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, ready]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2400);
  }, []);

  const set = useCallback<Ctx["set"]>((k, v) => {
    setState((s) => ({ ...s, [k]: typeof v === "function" ? (v as (p: State[typeof k]) => State[typeof k])(s[k]) : v }));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      ready,
      toast,
      notify,
      set,
      addBooking: (b) => setState((s) => ({ ...s, bookings: [b, ...s.bookings] })),
      updateBooking: (id, patch) =>
        setState((s) => ({ ...s, bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) })),
      addPayment: (p) => setState((s) => ({ ...s, payments: [p, ...s.payments] })),
      addReview: (r) => setState((s) => ({ ...s, reviews: [r, ...s.reviews] })),
      addPrescription: (rx) => setState((s) => ({ ...s, prescriptions: [rx, ...s.prescriptions] })),
      toggleReview: (id) =>
        setState((s) => ({ ...s, reviews: s.reviews.map((r) => (r.id === id ? { ...r, visible: !r.visible } : r)) })),
      toggleIngredient: (id) =>
        setState((s) => ({ ...s, ingredients: s.ingredients.map((i) => (i.id === id ? { ...i, enabled: !i.enabled } : i)) })),
      decideApplicant: (id, status) =>
        setState((s) => ({ ...s, applicants: s.applicants.map((a) => (a.id === id ? { ...a, status } : a)) })),
      reset: () => {
        try { window.localStorage.removeItem(KEY); } catch {}
        setState(initial);
      },
    }),
    [state, ready, toast, notify, set],
  );

  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoCtx);
  if (!ctx) throw new Error("DemoProvider missing");
  return ctx;
}
