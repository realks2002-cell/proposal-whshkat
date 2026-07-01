"use client";

import { createContext, useContext, useEffect, useReducer, useState } from "react";
import { DemoState, Role, Category, Helper, Match, seedState } from "./data";

type Action =
  | { type: "HYDRATE"; payload: DemoState }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "SET_USER_NAME"; name: string }
  | { type: "ADD_HELPER"; helper: Helper }
  | { type: "ADD_CATEGORY"; category: Category }
  | { type: "UPDATE_CATEGORY"; id: string; name: string }
  | { type: "DELETE_CATEGORY"; id: string }
  | { type: "CREATE_MATCH"; match: Match }
  | { type: "MARK_DONE"; matchId: string; by: "user" | "helper" }
  | { type: "ADD_REVIEW"; matchId: string; rating: number; text: string };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return { ...seedState(), ...action.payload };
    case "RESET":
      return seedState();
    case "SET_ROLE":
      return { ...state, role: action.role };
    case "SET_USER_NAME":
      return { ...state, currentUserName: action.name };
    case "ADD_HELPER":
      return { ...state, helpers: [action.helper, ...state.helpers] };
    case "ADD_CATEGORY":
      return { ...state, categories: [...state.categories, action.category] };
    case "UPDATE_CATEGORY":
      return {
        ...state,
        categories: state.categories.map((c) => (c.id === action.id ? { ...c, name: action.name } : c)),
      };
    case "DELETE_CATEGORY":
      return { ...state, categories: state.categories.filter((c) => c.id !== action.id) };
    case "CREATE_MATCH":
      return { ...state, matches: [action.match, ...state.matches] };
    case "MARK_DONE": {
      return {
        ...state,
        matches: state.matches.map((m) => {
          if (m.id !== action.matchId) return m;
          const userDone = action.by === "user" ? true : m.userDone;
          const helperDone = action.by === "helper" ? true : m.helperDone;
          const status: Match["status"] = userDone && helperDone ? "거래완료" : "매칭완료";
          return { ...m, userDone, helperDone, status };
        }),
      };
    }
    case "ADD_REVIEW":
      return {
        ...state,
        matches: state.matches.map((m) =>
          m.id === action.matchId ? { ...m, review: { rating: action.rating, text: action.text } } : m
        ),
      };
    default:
      return state;
  }
}

const KEY = "mpr-demo-v1";

type Ctx = {
  state: DemoState;
  dispatch: React.Dispatch<Action>;
  hydrated: boolean;
};

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, seedState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) dispatch({ type: "HYDRATE", payload: JSON.parse(raw) });
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  return <DemoContext.Provider value={{ state, dispatch, hydrated }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
