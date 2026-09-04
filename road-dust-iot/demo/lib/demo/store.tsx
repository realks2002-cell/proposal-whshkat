"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEVICES } from "./data";

const KEY = "dust-monitor.v1";

export type Settings = {
  serverUrl: string;
  ingestPath: string;
  deviceUid: string;
  retrySec: number;
  bufferHours: number;
  tlsOn: boolean;
};

export type StoreState = {
  deviceId: string;
  periodSec: number;
  captureOn: boolean;
  resentIds: string[];
  settings: Settings;
};

const DEFAULTS: StoreState = {
  deviceId: DEVICES[0].id,
  periodSec: 10,
  captureOn: false,
  resentIds: [],
  settings: {
    serverUrl: "https://ingest.dust-monitor.kr",
    ingestPath: "/v1/measurements",
    deviceUid: "RD-001-8F2A41",
    retrySec: 30,
    bufferHours: 72,
    tlsOn: true,
  },
};

type Ctx = StoreState & {
  ready: boolean;
  set: (patch: Partial<StoreState>) => void;
  setSettings: (patch: Partial<Settings>) => void;
  markResent: (ids: string[]) => void;
};

const StoreCtx = createContext<Ctx | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoreState>;
        setState((s) => ({
          ...s,
          ...parsed,
          settings: { ...s.settings, ...(parsed.settings ?? {}) },
        }));
      }
    } catch {
      /* 저장값 없음 */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* 저장 불가 */
    }
  }, [state, ready]);

  const set = useCallback((patch: Partial<StoreState>) => {
    setState((s) => ({ ...s, ...patch }));
  }, []);

  const setSettings = useCallback((patch: Partial<Settings>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }, []);

  const markResent = useCallback((ids: string[]) => {
    setState((s) => ({
      ...s,
      resentIds: Array.from(new Set([...s.resentIds, ...ids])),
    }));
  }, []);

  const value = useMemo<Ctx>(
    () => ({ ...state, ready, set, setSettings, markResent }),
    [state, ready, set, setSettings, markResent]
  );

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore(): Ctx {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("DemoStoreProvider 밖에서 useStore 사용");
  return c;
}

/** 클라이언트 마운트 이후에만 흐르는 현재 시각(ms). SSR 불일치 방지. */
export function useNow(intervalMs = 1000): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}
