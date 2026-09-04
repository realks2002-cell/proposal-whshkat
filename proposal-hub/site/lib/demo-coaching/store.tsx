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
  type Role,
  type Goal,
  type CheckIn,
  type Feedback,
} from "./data";

const STORAGE_KEY = "coaching-demo-v1";

type Action =
  | { type: "HYDRATE"; payload: DemoState }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "ADD_GOAL"; payload: Goal }
  | { type: "ADD_CHECKIN"; payload: CheckIn }
  | { type: "ADD_FEEDBACK"; payload: Feedback };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "RESET":
      return structuredClone(SEED_STATE);
    case "SET_ROLE":
      return { ...state, role: action.role };
    case "ADD_GOAL":
      return { ...state, goals: [action.payload, ...state.goals] };
    case "ADD_CHECKIN": {
      // 체크인 진척도를 목표 진행률에 반영
      const goals = state.goals.map((g) =>
        g.id === action.payload.goalId
          ? { ...g, progress: action.payload.progress }
          : g,
      );
      return {
        ...state,
        goals,
        checkIns: [action.payload, ...state.checkIns],
      };
    }
    case "ADD_FEEDBACK": {
      // 해당 체크인을 '피드백 완료'로 표시
      const checkIns = state.checkIns.map((c) =>
        c.id === action.payload.checkInId ? { ...c, hasFeedback: true } : c,
      );
      return {
        ...state,
        checkIns,
        feedbacks: [action.payload, ...state.feedbacks],
      };
    }
    default:
      return state;
  }
}

interface Ctx {
  state: DemoState;
  hydrated: boolean;
  setRole: (role: Role) => void;
  addGoal: (g: Goal) => void;
  addCheckIn: (c: CheckIn) => void;
  addFeedback: (f: Feedback) => void;
  reset: () => void;
}

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  // SSR·첫 렌더는 항상 seed로 → 하이드레이션 불일치 방지
  const [state, dispatch] = useReducer(reducer, SEED_STATE);
  const [hydrated, setHydrated] = useState(false);
  const canPersist = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        if (parsed?.goals && parsed?.checkIns && parsed?.coachees) {
          dispatch({ type: "HYDRATE", payload: parsed });
        }
      }
    } catch {
      // 손상된 데이터면 무시하고 seed 유지
    }
    setHydrated(true);
    canPersist.current = true;
  }, []);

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
    setRole: (role) => dispatch({ type: "SET_ROLE", role }),
    addGoal: (g) => dispatch({ type: "ADD_GOAL", payload: g }),
    addCheckIn: (c) => dispatch({ type: "ADD_CHECKIN", payload: c }),
    addFeedback: (f) => dispatch({ type: "ADD_FEEDBACK", payload: f }),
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
