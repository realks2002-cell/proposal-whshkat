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
  type Project,
  type PurchaseOrder,
  type QualityRecord,
  type Claim,
} from "./data";

const STORAGE_KEY = "eden-demo-v1";

type Action =
  | { type: "HYDRATE"; payload: DemoState }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "ADD_PO"; payload: PurchaseOrder }
  | { type: "ADD_QUALITY"; payload: QualityRecord }
  | { type: "ADD_CLAIM"; payload: Claim }
  | { type: "REFRESH_FX" };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "RESET":
      return structuredClone(SEED_STATE);
    case "SET_ROLE":
      return { ...state, role: action.role };
    case "ADD_PROJECT":
      return { ...state, projects: [action.payload, ...state.projects] };
    case "ADD_PO":
      return { ...state, pos: [action.payload, ...state.pos] };
    case "ADD_QUALITY":
      return { ...state, quality: [action.payload, ...state.quality] };
    case "ADD_CLAIM":
      return { ...state, claims: [action.payload, ...state.claims] };
    case "REFRESH_FX": {
      // 시연용 미세 변동(환율 실시간 수신 시뮬레이션)
      const fx = state.fx.map((f) => {
        const delta = ((Math.random() - 0.5) * 2 * f.rate * 0.004);
        const rate = Math.round((f.rate + delta) * 10) / 10;
        const change = Math.round(((rate - f.rate + f.rate * (f.change / 100)) / f.rate) * 1000) / 10;
        return { ...f, rate, change };
      });
      return { ...state, fx };
    }
    default:
      return state;
  }
}

interface Ctx {
  state: DemoState;
  hydrated: boolean;
  setRole: (role: Role) => void;
  addProject: (p: Project) => void;
  addPO: (p: PurchaseOrder) => void;
  addQuality: (q: QualityRecord) => void;
  addClaim: (c: Claim) => void;
  refreshFx: () => void;
  reset: () => void;
}

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, SEED_STATE);
  const [hydrated, setHydrated] = useState(false);
  const canPersist = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        if (parsed?.projects && parsed?.fx && parsed?.quality) {
          dispatch({ type: "HYDRATE", payload: parsed });
        }
      }
    } catch {
      // 손상 데이터면 seed 유지
    }
    setHydrated(true);
    canPersist.current = true;
  }, []);

  useEffect(() => {
    if (!canPersist.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* 용량 초과 등 무시 */
    }
  }, [state]);

  const value: Ctx = {
    state,
    hydrated,
    setRole: (role) => dispatch({ type: "SET_ROLE", role }),
    addProject: (p) => dispatch({ type: "ADD_PROJECT", payload: p }),
    addPO: (p) => dispatch({ type: "ADD_PO", payload: p }),
    addQuality: (q) => dispatch({ type: "ADD_QUALITY", payload: q }),
    addClaim: (c) => dispatch({ type: "ADD_CLAIM", payload: c }),
    refreshFx: () => dispatch({ type: "REFRESH_FX" }),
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
