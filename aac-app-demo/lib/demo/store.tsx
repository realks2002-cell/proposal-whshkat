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
import { PRESET_SEEDS } from "./data";

const STORAGE_KEY = "aac-demo:state";

export interface Preset {
  id: string;
  text: string;
  emoji: string;
}

export interface HistoryItem {
  id: string;
  text: string;
  at: number;
}

export interface Settings {
  rate: number; // TTS 발화 속도
  showHints: boolean; // 보호자 프리셋 힌트 노출
}

export interface AacState {
  presets: Preset[];
  history: HistoryItem[];
  settings: Settings;
}

const seed: AacState = {
  presets: PRESET_SEEDS.map((p) => ({ ...p })),
  history: [],
  settings: { rate: 1, showHints: true },
};

type Action =
  | { type: "HYDRATE"; payload: AacState }
  | { type: "ADD_PRESET"; text: string; emoji: string }
  | { type: "REMOVE_PRESET"; id: string }
  | { type: "PUSH_HISTORY"; text: string }
  | { type: "CLEAR_HISTORY" }
  | { type: "SET_RATE"; rate: number }
  | { type: "TOGGLE_HINTS" }
  | { type: "RESET" };

function reducer(state: AacState, action: Action): AacState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "ADD_PRESET":
      return {
        ...state,
        presets: [
          { id: `preset-${Date.now()}`, text: action.text, emoji: action.emoji },
          ...state.presets,
        ],
      };
    case "REMOVE_PRESET":
      return { ...state, presets: state.presets.filter((p) => p.id !== action.id) };
    case "PUSH_HISTORY": {
      const item: HistoryItem = { id: `h-${Date.now()}`, text: action.text, at: Date.now() };
      return { ...state, history: [item, ...state.history].slice(0, 30) };
    }
    case "CLEAR_HISTORY":
      return { ...state, history: [] };
    case "SET_RATE":
      return { ...state, settings: { ...state.settings, rate: action.rate } };
    case "TOGGLE_HINTS":
      return { ...state, settings: { ...state.settings, showHints: !state.settings.showHints } };
    case "RESET":
      return { presets: PRESET_SEEDS.map((p) => ({ ...p })), history: [], settings: { rate: 1, showHints: true } };
    default:
      return state;
  }
}

interface Ctx {
  state: AacState;
  hydrated: boolean;
  addPreset: (text: string, emoji: string) => void;
  removePreset: (id: string) => void;
  pushHistory: (text: string) => void;
  clearHistory: () => void;
  setRate: (rate: number) => void;
  toggleHints: () => void;
  reset: () => void;
}

const AacContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, seed);
  const [hydrated, setHydrated] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AacState;
        dispatch({ type: "HYDRATE", payload: { ...seed, ...parsed } });
      }
    } catch {
      // 저장 데이터 손상 시 시드 유지
    }
    hydratedRef.current = true;
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 저장 실패 무시
    }
  }, [state]);

  const value: Ctx = {
    state,
    hydrated,
    addPreset: (text, emoji) => dispatch({ type: "ADD_PRESET", text, emoji }),
    removePreset: (id) => dispatch({ type: "REMOVE_PRESET", id }),
    pushHistory: (text) => dispatch({ type: "PUSH_HISTORY", text }),
    clearHistory: () => dispatch({ type: "CLEAR_HISTORY" }),
    setRate: (rate) => dispatch({ type: "SET_RATE", rate }),
    toggleHints: () => dispatch({ type: "TOGGLE_HINTS" }),
    reset: () => dispatch({ type: "RESET" }),
  };

  return <AacContext.Provider value={value}>{children}</AacContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(AacContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
