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
import { CLOSET_SEED, ADMIN_STATS, type Body, type ClosetItem } from "./data";

const STORAGE_KEY = "sizefit-demo:state";

export interface DemoState {
  member: boolean;
  body: Body | null;
  closet: ClosetItem[];
  requests: number; // 어드민 집계용 누적 추천 요청수
}

const seed: DemoState = {
  member: false,
  body: null,
  closet: CLOSET_SEED.map((c) => ({ ...c })),
  requests: ADMIN_STATS.requests7d,
};

type Action =
  | { type: "HYDRATE"; payload: DemoState }
  | { type: "LOGIN" }
  | { type: "LOGOUT" }
  | { type: "SET_BODY"; body: Body }
  | { type: "ADD_TO_CLOSET"; item: ClosetItem }
  | { type: "REMOVE_CLOSET"; id: string }
  | { type: "INC_REQUESTS" }
  | { type: "RESET" };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "LOGIN":
      return { ...state, member: true };
    case "LOGOUT":
      return { ...state, member: false };
    case "SET_BODY":
      return { ...state, body: action.body };
    case "ADD_TO_CLOSET":
      if (state.closet.some((c) => c.id === action.item.id)) return state;
      return { ...state, closet: [action.item, ...state.closet] };
    case "REMOVE_CLOSET":
      return { ...state, closet: state.closet.filter((c) => c.id !== action.id) };
    case "INC_REQUESTS":
      return { ...state, requests: state.requests + 1 };
    case "RESET":
      return { member: false, body: null, closet: CLOSET_SEED.map((c) => ({ ...c })), requests: ADMIN_STATS.requests7d };
    default:
      return state;
  }
}

interface Ctx {
  state: DemoState;
  hydrated: boolean;
  login: () => void;
  logout: () => void;
  setBody: (body: Body) => void;
  addToCloset: (item: ClosetItem) => void;
  removeCloset: (id: string) => void;
  incRequests: () => void;
  reset: () => void;
}

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, seed);
  const [hydrated, setHydrated] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        dispatch({ type: "HYDRATE", payload: { ...seed, ...parsed } });
      }
    } catch {
      // 손상 시 시드 유지
    }
    hydratedRef.current = true;
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 무시
    }
  }, [state]);

  const value: Ctx = {
    state,
    hydrated,
    login: () => dispatch({ type: "LOGIN" }),
    logout: () => dispatch({ type: "LOGOUT" }),
    setBody: (body) => dispatch({ type: "SET_BODY", body }),
    addToCloset: (item) => dispatch({ type: "ADD_TO_CLOSET", item }),
    removeCloset: (id) => dispatch({ type: "REMOVE_CLOSET", id }),
    incRequests: () => dispatch({ type: "INC_REQUESTS" }),
    reset: () => dispatch({ type: "RESET" }),
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
