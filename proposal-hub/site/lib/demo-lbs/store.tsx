"use client";

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  SEED_STATE,
  type DemoState,
  type Store,
  type Reservation,
  type ReservationStatus,
  type Post,
} from "./data";

const STORAGE_KEY = "lbs-demo-v3";

type Action =
  | { type: "HYDRATE"; payload: DemoState }
  | { type: "RESET" }
  | { type: "ADD_STORE"; payload: Store }
  | { type: "ADD_RESERVATION"; payload: Reservation }
  | { type: "SET_RESERVATION_STATUS"; id: string; status: ReservationStatus }
  | { type: "ADD_POST"; payload: Post };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "RESET":
      return structuredClone(SEED_STATE);
    case "ADD_STORE":
      return { ...state, stores: [action.payload, ...state.stores] };
    case "ADD_RESERVATION":
      return {
        ...state,
        reservations: [action.payload, ...state.reservations],
      };
    case "SET_RESERVATION_STATUS":
      return {
        ...state,
        reservations: state.reservations.map((r) =>
          r.id === action.id ? { ...r, status: action.status } : r,
        ),
      };
    case "ADD_POST":
      return { ...state, posts: [action.payload, ...state.posts] };
    default:
      return state;
  }
}

interface Ctx {
  state: DemoState;
  hydrated: boolean;
  addStore: (s: Store) => void;
  addReservation: (r: Reservation) => void;
  setReservationStatus: (id: string, status: ReservationStatus) => void;
  addPost: (p: Post) => void;
  reset: () => void;
}

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  // SSR·첫 렌더는 항상 seed로 → 하이드레이션 불일치 방지
  const [state, dispatch] = useReducer(reducer, SEED_STATE);
  const [hydrated, setHydrated] = useState(false);
  const canPersist = useRef(false);

  // 마운트 시 localStorage에서 복원
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        if (parsed?.stores && parsed?.reservations && parsed?.posts) {
          dispatch({ type: "HYDRATE", payload: parsed });
        }
      }
    } catch {
      // 손상된 데이터면 무시하고 seed 유지
    }
    setHydrated(true);
    canPersist.current = true;
  }, []);

  // 하이드레이션 이후의 변경만 저장
  useEffect(() => {
    if (!canPersist.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 저장 실패는 무시(용량 초과 등)
    }
  }, [state]);

  const value: Ctx = {
    state,
    hydrated,
    addStore: (s) => dispatch({ type: "ADD_STORE", payload: s }),
    addReservation: (r) => dispatch({ type: "ADD_RESERVATION", payload: r }),
    setReservationStatus: (id, status) =>
      dispatch({ type: "SET_RESERVATION_STATUS", id, status }),
    addPost: (p) => dispatch({ type: "ADD_POST", payload: p }),
    reset: () => {
      dispatch({ type: "RESET" });
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* noop */
      }
    },
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): Ctx {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
