"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Draft = {
  hallId: string;
  roomId: string;
  startKey: string;
  days: number;
};

export type Booking = {
  no: string;
  hallId: string;
  hallName: string;
  roomName: string;
  startKey: string;
  days: number;
  applicant: string;
  relation: string;
  phone: string;
  deceased: string;
  method: string;
  payType: "deposit" | "full";
  paid: number;
  total: number;
  createdAt: number;
};

export type EstimateState = {
  selection: Record<string, string | null>;
  qty: Record<string, number>;
};

export type Obituary = {
  deceased: string;
  age: string;
  gender: string;
  passedAt: string;
  hallName: string;
  roomName: string;
  address: string;
  coffinAt: string;
  funeralAt: string;
  burial: string;
  chiefs: { relation: string; name: string }[];
  contact: string;
  account: string;
  message: string;
};

type Store = {
  ready: boolean;
  draft: Draft | null;
  setDraft: (d: Draft | null) => void;
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  estimate: EstimateState;
  setEstimate: (e: EstimateState) => void;
  obituary: Obituary;
  setObituary: (o: Obituary) => void;
  partnerActions: Record<string, "approved" | "rejected">;
  setPartnerAction: (id: string, v: "approved" | "rejected") => void;
};

export const DEFAULT_OBITUARY: Obituary = {
  deceased: "김철수",
  age: "83",
  gender: "남",
  passedAt: "2026년 8월 14일 04시 20분",
  hallName: "청담추모관 장례식장",
  roomName: "1호실",
  address: "서울특별시 강남구 삼성로 512",
  coffinAt: "2026년 8월 15일 10시",
  funeralAt: "2026년 8월 16일 07시",
  burial: "서울추모공원 봉안당",
  chiefs: [
    { relation: "배우자", name: "이순옥" },
    { relation: "장남", name: "김성호" },
    { relation: "장녀", name: "김미연" },
  ],
  contact: "010-2841-7745",
  account: "국민 123456-01-778899 김성호",
  message: "생전에 베풀어 주신 온정에 깊이 감사드립니다.",
};

const DEFAULT_ESTIMATE: EstimateState = {
  selection: {
    coffin: "coffin-2",
    shroud: "shroud-2",
    altar: "altar-2",
    urn: null,
    vehicle: "vehicle-2",
    director: "director-1",
    staff: "staff-1",
    dress: null,
  },
  qty: { vehicle: 1, director: 1, staff: 2, dress: 4 },
};

const KEY = "funeral-demo-v1";

const Ctx = createContext<Store | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [draft, setDraftState] = useState<Draft | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [estimate, setEstimateState] = useState<EstimateState>(DEFAULT_ESTIMATE);
  const [obituary, setObituaryState] = useState<Obituary>(DEFAULT_OBITUARY);
  const [partnerActions, setPartnerActions] = useState<Record<string, "approved" | "rejected">>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p.draft) setDraftState(p.draft);
        if (p.bookings) setBookings(p.bookings);
        if (p.estimate) setEstimateState(p.estimate);
        if (p.obituary) setObituaryState(p.obituary);
        if (p.partnerActions) setPartnerActions(p.partnerActions);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify({ draft, bookings, estimate, obituary, partnerActions }));
  }, [ready, draft, bookings, estimate, obituary, partnerActions]);

  const setDraft = useCallback((d: Draft | null) => setDraftState(d), []);
  const addBooking = useCallback((b: Booking) => setBookings((prev) => [b, ...prev]), []);
  const setEstimate = useCallback((e: EstimateState) => setEstimateState(e), []);
  const setObituary = useCallback((o: Obituary) => setObituaryState(o), []);
  const setPartnerAction = useCallback(
    (id: string, v: "approved" | "rejected") => setPartnerActions((prev) => ({ ...prev, [id]: v })),
    []
  );

  const value = useMemo<Store>(
    () => ({
      ready,
      draft,
      setDraft,
      bookings,
      addBooking,
      estimate,
      setEstimate,
      obituary,
      setObituary,
      partnerActions,
      setPartnerAction,
    }),
    [ready, draft, setDraft, bookings, addBooking, estimate, setEstimate, obituary, setObituary, partnerActions, setPartnerAction]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDemo must be used inside DemoProvider");
  return v;
}
