"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { DB, Order, OrderLine, SalesDoc, Item } from "./types";
import { seedDB, basePriceOf, TODAY } from "./data";
import { orderTotals, addDays } from "./format";

const KEY = "mmerp.db.v1";

interface Ctx {
  db: DB;
  ready: boolean;
  error: string | null;
  priceFor: (customerId: string, itemId: string) => { price: number; contract: boolean };
  createOrder: (input: {
    customerId: string;
    orderDate: string;
    channel: Order["channel"];
    lines: OrderLine[];
    discount: number;
    memo: string;
    taker: string;
  }) => Order;
  shipOrder: (orderId: string, s: { courier: string; invoiceNo: string; receiver: string; shippedAt: string }) => void;
  setOrderStatus: (orderId: string, status: Order["status"]) => void;
  receiveStock: (itemId: string, qty: number, ref: string, memo: string) => void;
  adjustStock: (itemId: string, to: number, memo: string) => void;
  setContractPrice: (customerId: string, itemId: string, price: number | null) => void;
  addDoc: (d: Omit<SalesDoc, "id" | "docNo">) => SalesDoc;
  reset: () => void;
}

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<DB>(() => seedDB());
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDb(JSON.parse(raw));
    } catch {
      setError("저장된 데이터를 불러오지 못했습니다. 초기 데이터로 시작합니다.");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch {
      setError("브라우저 저장 공간에 기록하지 못했습니다.");
    }
  }, [db, ready]);

  const priceFor = useCallback(
    (customerId: string, itemId: string) => basePriceOf(customerId, itemId, db.prices, db.items),
    [db.prices, db.items]
  );

  const createOrder: Ctx["createOrder"] = useCallback((input) => {
    let created!: Order;
    setDb((prev) => {
      const n = prev.seq.order;
      const order: Order = {
        id: `O${String(n).padStart(3, "0")}`,
        orderNo: `SO-${input.orderDate.slice(0, 7).replace("-", "")}-${String(n).padStart(3, "0")}`,
        customerId: input.customerId,
        orderDate: input.orderDate,
        channel: input.channel,
        status: "접수",
        lines: input.lines,
        discount: input.discount,
        memo: input.memo,
        taker: input.taker,
      };
      created = order;
      return { ...prev, orders: [order, ...prev.orders], seq: { ...prev.seq, order: n + 1 } };
    });
    return created;
  }, []);

  const shipOrder: Ctx["shipOrder"] = useCallback((orderId, s) => {
    setDb((prev) => {
      const order = prev.orders.find((o) => o.id === orderId);
      if (!order || order.status === "출고완료") return prev;
      let logSeq = prev.seq.log;
      const items = prev.items.map((i) => ({ ...i }));
      const logs = [...prev.stockLogs];
      for (const ln of order.lines) {
        const it = items.find((i) => i.id === ln.itemId);
        if (!it) continue;
        const before = it.stock;
        it.stock = before - ln.qty;
        logs.unshift({
          id: `L${logSeq++}`,
          itemId: it.id,
          type: "출고",
          qty: -ln.qty,
          before,
          after: it.stock,
          ref: order.orderNo,
          date: s.shippedAt,
          memo: `${prev.customers.find((c) => c.id === order.customerId)?.name ?? ""} 출고`,
          user: order.taker,
        });
      }
      return {
        ...prev,
        items,
        stockLogs: logs,
        seq: { ...prev.seq, log: logSeq },
        orders: prev.orders.map((o) =>
          o.id === orderId ? { ...o, status: "출고완료" as const, shipping: { ...s } } : o
        ),
      };
    });
  }, []);

  const setOrderStatus: Ctx["setOrderStatus"] = useCallback((orderId, status) => {
    setDb((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  }, []);

  const receiveStock: Ctx["receiveStock"] = useCallback((itemId, qty, ref, memo) => {
    setDb((prev) => {
      const items = prev.items.map((i) => ({ ...i }));
      const it = items.find((i) => i.id === itemId);
      if (!it) return prev;
      const before = it.stock;
      it.stock = before + qty;
      const logSeq = prev.seq.log;
      return {
        ...prev,
        items,
        seq: { ...prev.seq, log: logSeq + 1 },
        stockLogs: [
          { id: `L${logSeq}`, itemId, type: "입고" as const, qty, before, after: it.stock, ref, date: TODAY, memo, user: "김영수" },
          ...prev.stockLogs,
        ],
      };
    });
  }, []);

  const adjustStock: Ctx["adjustStock"] = useCallback((itemId, to, memo) => {
    setDb((prev) => {
      const items = prev.items.map((i) => ({ ...i }));
      const it = items.find((i) => i.id === itemId);
      if (!it) return prev;
      const before = it.stock;
      it.stock = to;
      const logSeq = prev.seq.log;
      return {
        ...prev,
        items,
        seq: { ...prev.seq, log: logSeq + 1 },
        stockLogs: [
          { id: `L${logSeq}`, itemId, type: "조정" as const, qty: to - before, before, after: to, ref: `ADJ-${TODAY.replace(/-/g, "").slice(2)}`, date: TODAY, memo, user: "이준호" },
          ...prev.stockLogs,
        ],
      };
    });
  }, []);

  const setContractPrice: Ctx["setContractPrice"] = useCallback((customerId, itemId, price) => {
    setDb((prev) => {
      const rest = prev.prices.filter((p) => !(p.customerId === customerId && p.itemId === itemId));
      return { ...prev, prices: price === null ? rest : [...rest, { customerId, itemId, price }] };
    });
  }, []);

  const addDoc: Ctx["addDoc"] = useCallback((d) => {
    let created!: SalesDoc;
    setDb((prev) => {
      const n = prev.seq.doc;
      const prefix = d.type === "견적서" ? "QT" : "TX";
      created = { ...d, id: `D${n}`, docNo: `${prefix}-2026-${String(n).padStart(4, "0")}` };
      return { ...prev, docs: [created, ...prev.docs], seq: { ...prev.seq, doc: n + 1 } };
    });
    return created;
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    setDb(seedDB());
  }, []);

  return (
    <StoreContext.Provider
      value={{ db, ready, error, priceFor, createOrder, shipOrder, setOrderStatus, receiveStock, adjustStock, setContractPrice, addDoc, reset }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("StoreProvider 밖에서 useStore 를 사용했습니다.");
  return ctx;
}

export function useDerived() {
  const { db } = useStore();
  const custMap = new Map(db.customers.map((c) => [c.id, c]));
  const itemMap = new Map(db.items.map((i) => [i.id, i]));
  const orderTotal = (o: Order) => orderTotals(o.lines, o.discount);
  const lowStock: Item[] = db.items.filter((i) => i.stock < i.safetyStock);
  return { custMap, itemMap, orderTotal, lowStock };
}

export { orderTotals, addDays, TODAY };
