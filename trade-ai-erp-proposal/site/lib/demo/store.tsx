"use client";

import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import {
  seedState, type DemoState, type Role, type Quote, type PurchaseOrder,
  type Shipment, type Claim, type QuoteStatus, type PoStatus, type ShipStatus,
  type Customer, type Manufacturer, type Project,
  CLAIM_FLOW,
} from "./data";

const STORAGE_KEY = "trade-erp-demo-v2";

type Action =
  | { type: "HYDRATE"; state: DemoState }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "ADD_QUOTE"; quote: Quote }
  | { type: "SET_QUOTE_STATUS"; id: string; status: QuoteStatus }
  | { type: "ADD_ORDER"; order: PurchaseOrder }
  | { type: "ADVANCE_ORDER"; id: string }
  | { type: "ADD_SHIPMENT"; shipment: Shipment }
  | { type: "ADVANCE_SHIPMENT"; id: string }
  | { type: "GENERATE_CIPL"; id: string }
  | { type: "SET_MAIL_STATUS"; id: string; status: DemoState["mails"][number]["status"] }
  | { type: "ADD_CLAIM"; claim: Claim }
  | { type: "ADVANCE_CLAIM"; id: string }
  | { type: "ADD_CUSTOMER"; customer: Customer }
  | { type: "DELETE_CUSTOMER"; id: string }
  | { type: "ADD_MANUFACTURER"; manufacturer: Manufacturer }
  | { type: "DELETE_MANUFACTURER"; id: string }
  | { type: "ADD_PROJECT"; project: Project }
  | { type: "DELETE_PROJECT"; id: string }
  | { type: "IMPORT_PROJECTS"; projects: Project[] }
  | { type: "TOGGLE_USER"; id: string };

const PO_FLOW: PoStatus[] = ["registered", "producing", "shipped", "done"];
const SHIP_FLOW: ShipStatus[] = ["booked", "loading", "onboard", "arrived", "cleared"];

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.state;
    case "RESET":
      return seedState(state.role);
    case "SET_ROLE":
      return { ...state, role: action.role };
    case "ADD_QUOTE":
      return { ...state, quotes: [action.quote, ...state.quotes] };
    case "SET_QUOTE_STATUS":
      return { ...state, quotes: state.quotes.map((q) => (q.id === action.id ? { ...q, status: action.status } : q)) };
    case "ADD_ORDER":
      return { ...state, orders: [action.order, ...state.orders] };
    case "ADVANCE_ORDER":
      return {
        ...state,
        orders: state.orders.map((o) => {
          if (o.id !== action.id) return o;
          const i = PO_FLOW.indexOf(o.status);
          return { ...o, status: PO_FLOW[Math.min(i + 1, PO_FLOW.length - 1)] };
        }),
      };
    case "ADD_SHIPMENT":
      return { ...state, shipments: [action.shipment, ...state.shipments] };
    case "ADVANCE_SHIPMENT":
      return {
        ...state,
        shipments: state.shipments.map((s) => {
          if (s.id !== action.id) return s;
          const i = SHIP_FLOW.indexOf(s.status);
          return { ...s, status: SHIP_FLOW[Math.min(i + 1, SHIP_FLOW.length - 1)] };
        }),
      };
    case "GENERATE_CIPL":
      return { ...state, shipments: state.shipments.map((s) => (s.id === action.id ? { ...s, ciplGenerated: true } : s)) };
    case "SET_MAIL_STATUS":
      return { ...state, mails: state.mails.map((m) => (m.id === action.id ? { ...m, status: action.status } : m)) };
    case "ADD_CLAIM":
      return { ...state, claims: [action.claim, ...state.claims] };
    case "ADVANCE_CLAIM":
      return {
        ...state,
        claims: state.claims.map((c) => {
          if (c.id !== action.id) return c;
          const i = CLAIM_FLOW.indexOf(c.status);
          return { ...c, status: CLAIM_FLOW[Math.min(i + 1, CLAIM_FLOW.length - 1)] };
        }),
      };
    case "ADD_CUSTOMER":
      return { ...state, customers: [action.customer, ...state.customers] };
    case "DELETE_CUSTOMER":
      return { ...state, customers: state.customers.filter((c) => c.id !== action.id) };
    case "ADD_MANUFACTURER":
      return { ...state, manufacturers: [action.manufacturer, ...state.manufacturers] };
    case "DELETE_MANUFACTURER":
      return { ...state, manufacturers: state.manufacturers.filter((m) => m.id !== action.id) };
    case "ADD_PROJECT":
      return { ...state, projects: [action.project, ...state.projects] };
    case "DELETE_PROJECT":
      return { ...state, projects: state.projects.filter((p) => p.id !== action.id) };
    case "IMPORT_PROJECTS":
      return { ...state, projects: [...action.projects, ...state.projects] };
    case "TOGGLE_USER":
      return { ...state, users: state.users.map((u) => (u.id === action.id ? { ...u, active: !u.active } : u)) };
    default:
      return state;
  }
}

interface Ctx {
  state: DemoState;
  dispatch: React.Dispatch<Action>;
  hydrated: boolean;
}

const DemoCtx = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => seedState());
  const [hydrated, setHydrated] = useReducerHydrated();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "HYDRATE", state: JSON.parse(raw) });
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated();
  }, [setHydrated]);

  useEffect(() => {
    if (!hydrated) return; // 초기 seed가 localStorage를 덮어쓰지 않게 가드
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota */
    }
  }, [state, hydrated]);

  return <DemoCtx.Provider value={{ state, dispatch, hydrated }}>{children}</DemoCtx.Provider>;
}

// 간단한 hydrated 플래그 (boolean reducer)
function useReducerHydrated(): [boolean, () => void] {
  const [v, d] = useReducer(() => true, false);
  return [v, d];
}

export function useDemo(): Ctx {
  const ctx = useContext(DemoCtx);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}

// 파생 셀렉터들
export function customerName(state: DemoState, id?: string): string {
  return state.customers.find((c) => c.id === id)?.name ?? "—";
}
export function projectByCode(state: DemoState, code: string) {
  return state.projects.find((p) => p.code === code);
}
export function projectName(state: DemoState, id: string): string {
  return state.projects.find((p) => p.id === id)?.name ?? "—";
}
export function projectCode(state: DemoState, id: string): string {
  return state.projects.find((p) => p.id === id)?.code ?? "—";
}
export function manufacturerName(state: DemoState, id: string): string {
  return state.manufacturers.find((m) => m.id === id)?.name ?? "—";
}
