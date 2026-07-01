"use client";

import { createContext, useContext, useEffect, useReducer, useState, useCallback } from "react";
import {
  Hospital, Product, Pricing, Order, OrderStatus,
  HOSPITALS, PRODUCTS, SEED_ORDERS, buildSeedPricing, priceFor,
} from "./data";

type Role = "hospital" | "admin";
type CartLine = { productId: string; qty: number };

type State = {
  role: Role;
  currentHospitalId: string;
  hospitals: Hospital[];
  products: Product[];
  pricing: Pricing;
  orders: Order[];
  cart: CartLine[];
};

function seedState(): State {
  return {
    role: "hospital",
    currentHospitalId: "h1",
    hospitals: HOSPITALS,
    products: PRODUCTS,
    pricing: buildSeedPricing(),
    orders: SEED_ORDERS,
    cart: [],
  };
}

type Action =
  | { type: "HYDRATE"; payload: State }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "SET_HOSPITAL"; id: string }
  | { type: "ADD_TO_CART"; productId: string; qty: number }
  | { type: "SET_CART_QTY"; productId: string; qty: number }
  | { type: "REMOVE_FROM_CART"; productId: string }
  | { type: "CLEAR_CART" }
  | { type: "PLACE_ORDER"; order: Order }
  | { type: "ADD_PRODUCT"; product: Product }
  | { type: "DELETE_PRODUCT"; id: string }
  | { type: "SET_PRICE"; hospitalId: string; productId: string; price: number }
  | { type: "BULK_SET_PRICES"; hospitalId: string; entries: { productId: string; price: number }[] }
  | { type: "APPLY_ERP"; updates: { orderId: string; status: OrderStatus }[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return { ...seedState(), ...action.payload };
    case "RESET":
      return seedState();
    case "SET_ROLE":
      return { ...state, role: action.role };
    case "SET_HOSPITAL":
      return { ...state, currentHospitalId: action.id, cart: [] };
    case "ADD_TO_CART": {
      const found = state.cart.find((l) => l.productId === action.productId);
      const cart = found
        ? state.cart.map((l) => (l.productId === action.productId ? { ...l, qty: l.qty + action.qty } : l))
        : [...state.cart, { productId: action.productId, qty: action.qty }];
      return { ...state, cart };
    }
    case "SET_CART_QTY":
      return {
        ...state,
        cart: state.cart.map((l) => (l.productId === action.productId ? { ...l, qty: Math.max(1, action.qty) } : l)),
      };
    case "REMOVE_FROM_CART":
      return { ...state, cart: state.cart.filter((l) => l.productId !== action.productId) };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "PLACE_ORDER":
      return { ...state, orders: [action.order, ...state.orders], cart: [] };
    case "ADD_PRODUCT": {
      const pricing = { ...state.pricing };
      for (const hid of Object.keys(pricing)) pricing[hid] = { ...pricing[hid], [action.product.id]: action.product.basePrice };
      return { ...state, products: [...state.products, action.product], pricing };
    }
    case "DELETE_PRODUCT":
      return { ...state, products: state.products.filter((p) => p.id !== action.id) };
    case "SET_PRICE": {
      const hp = { ...(state.pricing[action.hospitalId] ?? {}), [action.productId]: action.price };
      return { ...state, pricing: { ...state.pricing, [action.hospitalId]: hp } };
    }
    case "BULK_SET_PRICES": {
      const hp = { ...(state.pricing[action.hospitalId] ?? {}) };
      for (const e of action.entries) hp[e.productId] = e.price;
      return { ...state, pricing: { ...state.pricing, [action.hospitalId]: hp } };
    }
    case "APPLY_ERP": {
      const map = new Map(action.updates.map((u) => [u.orderId, u.status]));
      return {
        ...state,
        orders: state.orders.map((o) => {
          const st = map.get(o.id);
          if (!st) return o;
          return { ...o, status: st, settle: st === "배송완료" ? "정산완료" : o.settle };
        }),
      };
    }
    default:
      return state;
  }
}

const KEY = "nh-demo-v1";

type Ctx = {
  state: State;
  dispatch: React.Dispatch<Action>;
  hydrated: boolean;
  priceFor: (hospitalId: string, p: Product) => number;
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

  const price = useCallback((hospitalId: string, p: Product) => priceFor(state.pricing, hospitalId, p), [state.pricing]);

  return <DemoContext.Provider value={{ state, dispatch, hydrated, priceFor: price }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}

export function makeOrderId(existing: Order[]): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const prefix = `ORD-${yy}${mm}${dd}`;
  const todays = existing.filter((o) => o.id.startsWith(prefix)).length;
  return `${prefix}${String(todays + 1).padStart(2, "0")}`;
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
