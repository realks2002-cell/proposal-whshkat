"use client";

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";
import { SEED_TUTORS, type MatchRecord, type Tutor } from "./data";

const STORAGE_KEY = "tutor-match-demo-v1";

interface State {
  tutors: Tutor[];
  history: MatchRecord[];
  hydrated: boolean;
}

type Action =
  | { type: "HYDRATE"; loads: Record<string, number>; history: MatchRecord[] }
  | { type: "ASSIGN"; record: MatchRecord }
  | { type: "REJECT"; record: MatchRecord }
  | { type: "RESET" };

function seedTutors(): Tutor[] {
  return SEED_TUTORS.map((t) => ({ ...t }));
}

function initialState(): State {
  return { tutors: seedTutors(), history: [], hydrated: false };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE": {
      const tutors = seedTutors().map((t) =>
        action.loads[t.id] !== undefined ? { ...t, load: action.loads[t.id] } : t
      );
      return { tutors, history: action.history, hydrated: true };
    }
    case "ASSIGN": {
      const tutors = state.tutors.map((t) =>
        t.id === action.record.tutorId
          ? { ...t, load: Math.min(t.capacity, t.load + 1) }
          : t
      );
      return { ...state, tutors, history: [action.record, ...state.history] };
    }
    case "REJECT":
      return { ...state, history: [action.record, ...state.history] };
    case "RESET":
      return { tutors: seedTutors(), history: [], hydrated: true };
    default:
      return state;
  }
}

interface StoreValue {
  tutors: Tutor[];
  history: MatchRecord[];
  hydrated: boolean;
  assign: (record: MatchRecord) => void;
  reject: (record: MatchRecord) => void;
  reset: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          loads?: Record<string, number>;
          history?: MatchRecord[];
        };
        dispatch({
          type: "HYDRATE",
          loads: parsed.loads ?? {},
          history: parsed.history ?? [],
        });
      } else {
        dispatch({ type: "HYDRATE", loads: {}, history: [] });
      }
    } catch {
      dispatch({ type: "HYDRATE", loads: {}, history: [] });
    }
  }, []);

  useEffect(() => {
    if (!state.hydrated) return; // 초기 마운트 전 덮어쓰기 방지
    const loads: Record<string, number> = {};
    for (const t of state.tutors) loads[t.id] = t.load;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ loads, history: state.history }));
  }, [state.tutors, state.history, state.hydrated]);

  const value: StoreValue = {
    tutors: state.tutors,
    history: state.history,
    hydrated: state.hydrated,
    assign: (record) => dispatch({ type: "ASSIGN", record }),
    reject: (record) => dispatch({ type: "REJECT", record }),
    reset: () => {
      localStorage.removeItem(STORAGE_KEY);
      dispatch({ type: "RESET" });
    },
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useDemoStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useDemoStore must be used within DemoStoreProvider");
  return ctx;
}
