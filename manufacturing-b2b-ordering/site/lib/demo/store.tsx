"use client";

import { createContext, useContext, useEffect, useReducer, useState, useCallback } from "react";
import {
  Affiliate, Product, Pricing, Order, OrderStatus,
  AFFILIATES, PRODUCTS, SEED_ORDERS, buildSeedPricing, priceFor,
} from "./data";

type Role = "affiliate" | "admin";
type CartLine = { productId: string; qty: number };

type State = {
  role: Role;
  currentAffiliateId: string;
  affiliates: Affiliate[];
  products: Product[];
  pricing: Pricing;
  orders: Order[];
  cart: CartLine[];
};

function seedState(): State {
  return {
    role: "affiliate",
    currentAffiliateId: "c1",
    affiliates: AFFILIATES,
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
  | { type: "SET_AFFILIATE"; id: string }
  | { type: "ADD_TO_CART"; productId: string; qty: number }
  | { type: "SET_CART_QTY"; productId: string; qty: number }
  | { type: "REMOVE_FROM_CART"; productId: string }
  | { type: "CLEAR_CART" }
  | { type: "PLACE_ORDER"; order: Order }
  | { type: "ADD_PRODUCT"; product: Product }
  | { type: "DELETE_PRODUCT"; id: string }
  | { type: "SET_PRICE"; affiliateId: string; productId: string; price: number }
  | { type: "BULK_SET_PRICES"; affiliateId: string; entries: { productId: string; price: number }[] }
  | { type: "APPLY_ERP"; updates: { orderId: string; status: OrderStatus }[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return { ...seedState(), ...action.payload };
    case "RESET":
      return seedState();
    case "SET_ROLE":
      return { ...state, role: action.role };
    case "SET_AFFILIATE":
      return { ...state, currentAffiliateId: action.id, cart: [] };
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
      for (const cid of Object.keys(pricing)) pricing[cid] = { ...pricing[cid], [action.product.id]: action.product.basePrice };
      return { ...state, products: [...state.products, action.product], pricing };
    }
    case "DELETE_PRODUCT":
      return { ...state, products: state.products.filter((p) => p.id !== action.id) };
    case "SET_PRICE": {
      const cp = { ...(state.pricing[action.affiliateId] ?? {}), [action.productId]: action.price };
      return { ...state, pricing: { ...state.pricing, [action.affiliateId]: cp } };
    }
    case "BULK_SET_PRICES": {
      const cp = { ...(state.pricing[action.affiliateId] ?? {}) };
      for (const e of action.entries) cp[e.productId] = e.price;
      return { ...state, pricing: { ...state.pricing, [action.affiliateId]: cp } };
    }
    case "APPLY_ERP": {
      const map = new Map(action.updates.map((u) => [u.orderId, u.status]));
      return {
        ...state,
        orders: state.orders.map((o) => {
          const st = map.get(o.id);
          if (!st) return o;
          return { ...o, status: st, settle: st === "입고완료" ? "정산완료" : o.settle };
        }),
      };
    }
    default:
      return state;
  }
}

const KEY = "mfg-demo-v2";

type Ctx = {
  state: State;
  dispatch: React.Dispatch<Action>;
  hydrated: boolean;
  priceFor: (affiliateId: string, p: Product) => number;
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

  const price = useCallback((affiliateId: string, p: Product) => priceFor(state.pricing, affiliateId, p), [state.pricing]);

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
  const prefix = `PR-${yy}${mm}${dd}`;
  const todays = existing.filter((o) => o.id.startsWith(prefix)).length;
  return `${prefix}${String(todays + 1).padStart(2, "0")}`;
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
