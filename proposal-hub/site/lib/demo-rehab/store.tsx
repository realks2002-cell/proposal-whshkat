"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";
import {
  Booking,
  DemoState,
  Evaluation,
  Journal,
  ME_CUSTOMER,
  Role,
  SEED,
  Teacher,
} from "./data";

const KEY = "rehab-booking-demo-v1";

function now(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export type Action =
  | { type: "HYDRATE"; state: DemoState }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "CREATE_BOOKING"; teacherId: string; date: string; time: string }
  | { type: "CONFIRM_PAYMENT"; bookingId: string }
  | { type: "COMPLETE_CLASS"; bookingId: string; journal: Journal; evaluation: Evaluation }
  | { type: "ADD_REVIEW"; bookingId: string; rating: number; comment: string }
  | { type: "SEND_MESSAGE"; bookingId: string; from: "customer" | "teacher"; text: string }
  | { type: "SET_TEACHER_RATE"; teacherId: string; price: number }
  | { type: "SET_COMMISSION"; rate: number };

function patch(state: DemoState, id: string, fn: (b: Booking) => Booking): DemoState {
  return { ...state, bookings: state.bookings.map((b) => (b.id === id ? fn(b) : b)) };
}

function log(b: Booking, text: string): Booking["history"] {
  return [...b.history, { at: now(), text }];
}

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.state;

    case "RESET":
      return { ...SEED, teachers: SEED.teachers.map((t) => ({ ...t })), role: state.role };

    case "SET_ROLE":
      return { ...state, role: action.role };

    case "CREATE_BOOKING": {
      const t = state.teachers.find((x) => x.id === action.teacherId);
      if (!t) return state;
      const seq = state.seq + 1;
      const at = now();
      const booking: Booking = {
        id: `bk${seq}`,
        teacherId: t.id,
        customerName: ME_CUSTOMER,
        program: t.program,
        date: action.date,
        time: action.time,
        price: t.price,
        status: "입금대기",
        createdAt: at,
        paymentConfirmedAt: null,
        completedAt: null,
        journal: null,
        evaluation: null,
        review: null,
        messages: [],
        history: [{ at, text: "예약 신청 · 무통장 입금 안내 발송" }],
      };
      return { ...state, seq, bookings: [booking, ...state.bookings] };
    }

    case "CONFIRM_PAYMENT":
      return patch(state, action.bookingId, (b) => ({
        ...b,
        status: "예약확정",
        paymentConfirmedAt: now(),
        history: log(b, "입금 확인 · 예약 확정"),
      }));

    case "COMPLETE_CLASS":
      return patch(state, action.bookingId, (b) => ({
        ...b,
        status: "수업완료",
        completedAt: now(),
        journal: action.journal,
        evaluation: action.evaluation,
        history: log(b, "수업 완료 · 재활일지 · 평가지 작성"),
      }));

    case "ADD_REVIEW":
      return patch(state, action.bookingId, (b) => ({
        ...b,
        review: { rating: action.rating, comment: action.comment, at: now() },
        history: log(b, "고객 후기 · 별점 등록"),
      }));

    case "SEND_MESSAGE":
      return patch(state, action.bookingId, (b) => ({
        ...b,
        messages: [
          ...b.messages,
          { id: `m${b.messages.length + 1}-${Date.now()}`, from: action.from, text: action.text, at: now() },
        ],
      }));

    case "SET_TEACHER_RATE":
      return {
        ...state,
        teachers: state.teachers.map((t: Teacher) =>
          t.id === action.teacherId ? { ...t, price: action.price } : t,
        ),
      };

    case "SET_COMMISSION":
      return { ...state, commissionRate: action.rate };

    default:
      return state;
  }
}

type Ctx = {
  state: DemoState;
  dispatch: React.Dispatch<Action>;
  hydrated: boolean;
};

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, SEED);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        if (parsed && Array.isArray(parsed.bookings) && Array.isArray(parsed.teachers)) {
          dispatch({ type: "HYDRATE", state: parsed });
        }
      }
    } catch {
      /* 저장된 상태가 없거나 손상된 경우 시드로 시작 */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* 저장 실패 시 메모리 상태로만 동작 */
    }
  }, [state, hydrated]);

  const value = useMemo(() => ({ state, dispatch, hydrated }), [state, hydrated]);
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
