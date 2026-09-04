"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";
import {
  BUYERS,
  DemoState,
  Role,
  SEED,
  Vehicle,
  computePayout,
  deductionTotal,
  topBid,
} from "./data";

const KEY = "cx-export-auction-demo-v1";

function now(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export type NewRequest = {
  ownerName: string;
  plate: string;
  model: string;
  year: number;
  engineCc: number;
  firstRegistered: string;
  fuel: string;
  transmission: string;
  color: string;
  mileage: number;
  note: string;
  photos: string[];
  estimate: [number, number];
};

type Action =
  | { type: "HYDRATE"; state: DemoState }
  | { type: "RESET" }
  | { type: "SET_ROLE"; role: Role }
  | { type: "CREATE_REQUEST"; payload: NewRequest }
  | { type: "PLACE_BID"; vehicleId: string; round: 1 | 2; amount: number }
  | { type: "START_INSPECTION"; vehicleId: string }
  | { type: "TOGGLE_DEDUCTION"; vehicleId: string; key: string }
  | { type: "ADD_INSPECTION_PHOTO"; vehicleId: string; angle: string }
  | { type: "SET_INSPECTION_MEMO"; vehicleId: string; memo: string }
  | { type: "COMPLETE_INSPECTION"; vehicleId: string }
  | { type: "SET_SETTINGS"; settings: Partial<DemoState["settings"]> }
  | { type: "APPROVE_OFFER"; vehicleId: string }
  | { type: "ACCEPT_OFFER"; vehicleId: string }
  | { type: "REJECT_OFFER"; vehicleId: string };

function patch(state: DemoState, id: string, fn: (v: Vehicle) => Vehicle): DemoState {
  return { ...state, vehicles: state.vehicles.map((v) => (v.id === id ? fn(v) : v)) };
}

function log(v: Vehicle, text: string): Vehicle["history"] {
  return [...v.history, { at: now(), text }];
}

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "HYDRATE":
      return action.state;

    case "RESET":
      return { ...SEED, role: state.role };

    case "SET_ROLE":
      return { ...state, role: action.role };

    case "CREATE_REQUEST": {
      const p = action.payload;
      const id = `v${state.seq + 1}`;
      const at = now();
      const vehicle: Vehicle = {
        id,
        plate: p.plate,
        ownerName: p.ownerName,
        ownerPhone: "010-4821-7734",
        model: p.model,
        year: p.year,
        engineCc: p.engineCc,
        firstRegistered: p.firstRegistered,
        fuel: p.fuel,
        transmission: p.transmission,
        color: p.color,
        mileage: p.mileage,
        note: p.note,
        photos: p.photos,
        estimate: p.estimate,
        accident: { records: 0, myRepair: 0, otherRepair: 0, owners: 1, usage: "자가용", flood: false },
        status: "견적신청",
        bids: [],
        inspection: null,
        offer: null,
        round: 1,
        createdAt: at,
        history: [{ at, text: "견적 신청 접수" }],
      };
      return { ...state, seq: state.seq + 1, vehicles: [vehicle, ...state.vehicles] };
    }

    case "PLACE_BID": {
      const me = BUYERS[0];
      const id = `b${state.seq + 1}`;
      return patch({ ...state, seq: state.seq + 1 }, action.vehicleId, (v) => {
        const bids = [
          ...v.bids.filter((b) => !(b.round === action.round && b.buyerId === me.id)),
          { id, buyerId: me.id, buyerName: me.name, amount: action.amount, round: action.round, at: now() },
        ];
        return {
          ...v,
          bids,
          status: action.round === 1 && v.status === "견적신청" ? "1차 입찰중" : v.status,
          history: log(v, `${action.round}차 입찰 ${action.amount.toLocaleString("ko-KR")}원 · ${me.name}`),
        };
      });
    }

    case "START_INSPECTION":
      return patch(state, action.vehicleId, (v) => ({
        ...v,
        status: "현장 검수중",
        inspection: v.inspection
          ? { ...v.inspection, completedAt: null }
          : { checked: [], photos: [], memo: "", startedAt: now(), completedAt: null },
        history: log(v, "현장 검수 배정 · 영업팀 방문"),
      }));

    case "TOGGLE_DEDUCTION":
      return patch(state, action.vehicleId, (v) => {
        if (!v.inspection) return v;
        const checked = v.inspection.checked.includes(action.key)
          ? v.inspection.checked.filter((k) => k !== action.key)
          : [...v.inspection.checked, action.key];
        return { ...v, inspection: { ...v.inspection, checked } };
      });

    case "ADD_INSPECTION_PHOTO":
      return patch(state, action.vehicleId, (v) => {
        if (!v.inspection || v.inspection.photos.includes(action.angle)) return v;
        return { ...v, inspection: { ...v.inspection, photos: [...v.inspection.photos, action.angle] } };
      });

    case "SET_INSPECTION_MEMO":
      return patch(state, action.vehicleId, (v) =>
        v.inspection ? { ...v, inspection: { ...v.inspection, memo: action.memo } } : v,
      );

    case "COMPLETE_INSPECTION":
      return patch(state, action.vehicleId, (v) => {
        if (!v.inspection) return v;
        const total = deductionTotal(v.inspection.checked);
        return {
          ...v,
          status: "최종 입찰중",
          inspection: { ...v.inspection, completedAt: now() },
          history: [
            ...log(v, `현장 검수 완료 · 감가 ${total.toLocaleString("ko-KR")}원`),
            { at: now(), text: "검수 결과 바이어 재송부 · 최종 경매 오픈" },
          ],
        };
      });

    case "SET_SETTINGS":
      return { ...state, settings: { ...state.settings, ...action.settings } };

    case "APPROVE_OFFER": {
      const { marginRate, fee } = state.settings;
      return patch(state, action.vehicleId, (v) => {
        const t = topBid(v, 2);
        if (!t) return v;
        const deduction = deductionTotal(v.inspection?.checked ?? []);
        const { margin, payout } = computePayout(t.amount, deduction, marginRate, fee);
        return {
          ...v,
          status: "매입가 제시",
          offer: { finalBid: t.amount, deduction, marginRate, margin, fee, payout, at: now() },
          history: log(v, `매입가 제시 ${payout.toLocaleString("ko-KR")}원`),
        };
      });
    }

    case "ACCEPT_OFFER":
      return patch(state, action.vehicleId, (v) => ({
        ...v,
        status: "매입 확정",
        history: log(v, "고객 매입 동의 · 거래 확정"),
      }));

    case "REJECT_OFFER":
      return patch(state, action.vehicleId, (v) => ({
        ...v,
        status: "1차 입찰중",
        round: v.round + 1,
        offer: null,
        bids: v.bids.filter((b) => b.round === 1),
        history: log(v, `고객 매입 거절 · ${v.round + 1}회차 재경매 오픈`),
      }));

    default:
      return state;
  }
}

type Ctx = {
  state: DemoState;
  dispatch: React.Dispatch<Action>;
  hydrated: boolean;
};

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, SEED);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        if (parsed && Array.isArray(parsed.vehicles)) dispatch({ type: "HYDRATE", state: parsed });
      }
    } catch {
      /* 저장된 상태가 없거나 손상된 경우 시드로 시작 */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* 저장 실패 시 메모리 상태로만 동작 */
    }
  }, [state, hydrated]);

  const value = useMemo(() => ({ state, dispatch, hydrated }), [state, hydrated]);
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
