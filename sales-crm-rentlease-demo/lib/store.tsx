"use client";

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import type { DB, Lead, LeadEvent, CallResult, Settings, DeliveryStatus } from "./types";
import { seedDB, TODAY, dateToDay } from "./data";

const KEY = "rentcrm.db.v1";

function nowStamp() {
  return `${TODAY} ${String(9 + Math.floor(Math.random() * 8)).padStart(2, "0")}:${String(
    Math.floor(Math.random() * 60)
  ).padStart(2, "0")}`;
}

function appendEvent(l: Lead, e: Omit<LeadEvent, "id" | "at" | "ts">): Lead {
  const at = nowStamp();
  const ts = dateToDay(TODAY) * 1440 + Number(at.slice(11, 13)) * 60 + Number(at.slice(14, 16));
  return {
    ...l,
    events: [...l.events, { ...e, id: `E${l.events.length + 1}`, at, ts }],
  };
}

interface Ctx {
  db: DB;
  ready: boolean;
  error: string | null;
  me: { id: string; name: string; role: string; team: string; dailyLimit: number };
  picksToday: number;
  assign: (leadIds: string[], repId: string, mode: "자동배정" | "수동배정") => void;
  pickOpen: (leadId: string) => void;
  logCall: (leadId: string, result: CallResult, note: string, nextCallAt: string | null) => void;
  addNote: (leadId: string, note: string) => void;
  sendQuote: (leadId: string) => void;
  setDelivery: (leadId: string, d: DeliveryStatus, reason?: string) => void;
  setSettings: (patch: Partial<Settings>) => void;
  setRepLimit: (repId: string, limit: number) => void;
  toggleRep: (repId: string) => void;
  setMediaSpend: (mediaId: string, spend: number) => void;
  toggleMedia: (mediaId: string) => void;
  setMe: (repId: string) => void;
  reset: () => void;
  toast: string | null;
  say: (m: string) => void;
}

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<DB>(() => seedDB());
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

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

  const say = useCallback((m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const patchLead = useCallback((leadId: string, fn: (l: Lead) => Lead) => {
    setDb((prev) => ({ ...prev, leads: prev.leads.map((l) => (l.id === leadId ? fn(l) : l)) }));
  }, []);

  const assign = useCallback<Ctx["assign"]>((leadIds, repId, mode) => {
    setDb((prev) => {
      const rep = prev.reps.find((r) => r.id === repId);
      return {
        ...prev,
        leads: prev.leads.map((l) =>
          leadIds.includes(l.id)
            ? {
                ...appendEvent(l, {
                  type: "배정",
                  repId,
                  text: `${mode === "자동배정" ? "순번제 자동배정" : "팀장 수동배정"} — ${rep?.name} 담당 지정`,
                  mode,
                }),
                repId,
                firstRepId: l.firstRepId || repId,
                isOpen: false,
              }
            : l
        ),
        logs: [
          {
            id: `A${prev.seq}`,
            at: nowStamp(),
            user: prev.reps.find((r) => r.id === prev.me)?.name ?? "-",
            target: `고객 ${leadIds.length}건`,
            action: mode,
            before: "미배정",
            after: rep?.name ?? "-",
          },
          ...prev.logs,
        ],
        seq: prev.seq + 1,
      };
    });
  }, []);

  const pickOpen = useCallback<Ctx["pickOpen"]>((leadId) => {
    setDb((prev) => {
      const me = prev.reps.find((r) => r.id === prev.me)!;
      const used = prev.picksToday[me.id] ?? 0;
      if (used >= me.dailyLimit) return prev;
      return {
        ...prev,
        picksToday: { ...prev.picksToday, [me.id]: used + 1 },
        leads: prev.leads.map((l) =>
          l.id === leadId
            ? {
                ...appendEvent(l, {
                  type: "획득",
                  repId: me.id,
                  text: `오픈DB 가져가기 — ${me.name} 담당 재배정 (${l.openCount}회차 획득)`,
                  mode: "오픈DB 획득",
                }),
                repId: me.id,
                isOpen: false,
                absent: 0,
                status: l.status === "부재" ? "상담중" : l.status,
              }
            : l
        ),
      };
    });
  }, []);

  const logCall = useCallback<Ctx["logCall"]>((leadId, result, note, nextCallAt) => {
    patchLead(leadId, (l) => {
      const absentStage = result.endsWith("차부재") ? Number(result[0]) : 0;
      const next: Lead = {
        ...appendEvent(l, {
          type: result === "통화성공" || result === "상담중" ? "상담" : "통화",
          repId: l.repId,
          text:
            result === "통화성공"
              ? `발신 — 통화 성공${note ? ` · ${note}` : ""}`
              : result === "상담중"
              ? `상담 진행${note ? ` · ${note}` : ""}`
              : result === "진행의사없음"
              ? `진행의사없음 처리${note ? ` · ${note}` : ""}`
              : `발신 — 무응답 (${result})${note ? ` · ${note}` : ""}`,
          result,
        }),
        absent: absentStage || 0,
        nextCallAt,
        status:
          result === "진행의사없음"
            ? "진행의사없음"
            : absentStage
            ? "부재"
            : l.status === "견적발송" || l.status === "계약완료"
            ? l.status
            : "상담중",
      };
      return next;
    });
  }, [patchLead]);

  const addNote = useCallback<Ctx["addNote"]>((leadId, note) => {
    patchLead(leadId, (l) => appendEvent(l, { type: "상담", repId: l.repId, text: note }));
  }, [patchLead]);

  const sendQuote = useCallback<Ctx["sendQuote"]>((leadId) => {
    patchLead(leadId, (l) => ({
      ...appendEvent(l, { type: "견적", repId: l.repId, text: `${l.car} 견적서 발송 — 36/48/60개월 3개 안 비교` }),
      status: "견적발송",
    }));
  }, [patchLead]);

  const setDelivery = useCallback<Ctx["setDelivery"]>((leadId, d, reason) => {
    patchLead(leadId, (l) => {
      if (!l.contract) return l;
      const withEvent =
        d === "계약취소"
          ? appendEvent(l, { type: "취소", repId: l.contract.repId, text: `계약 취소 — ${reason ?? "사유 미기재"}` })
          : appendEvent(l, { type: "계약", repId: l.contract.repId, text: `출고 상태 변경 — ${d}` });
      return {
        ...withEvent,
        status: d === "계약취소" ? "계약취소" : "계약완료",
        contract: { ...l.contract, delivery: d, cancelReason: d === "계약취소" ? reason : undefined },
      };
    });
  }, [patchLead]);

  const setSettings = useCallback<Ctx["setSettings"]>((patch) => {
    setDb((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const setRepLimit = useCallback<Ctx["setRepLimit"]>((repId, limit) => {
    setDb((prev) => ({ ...prev, reps: prev.reps.map((r) => (r.id === repId ? { ...r, dailyLimit: limit } : r)) }));
  }, []);

  const toggleRep = useCallback<Ctx["toggleRep"]>((repId) => {
    setDb((prev) => ({ ...prev, reps: prev.reps.map((r) => (r.id === repId ? { ...r, active: !r.active } : r)) }));
  }, []);

  const setMediaSpend = useCallback<Ctx["setMediaSpend"]>((mediaId, spend) => {
    setDb((prev) => ({ ...prev, media: prev.media.map((m) => (m.id === mediaId ? { ...m, spend } : m)) }));
  }, []);

  const toggleMedia = useCallback<Ctx["toggleMedia"]>((mediaId) => {
    setDb((prev) => ({ ...prev, media: prev.media.map((m) => (m.id === mediaId ? { ...m, active: !m.active } : m)) }));
  }, []);

  const setMe = useCallback<Ctx["setMe"]>((repId) => {
    setDb((prev) => ({ ...prev, me: repId }));
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    setDb(seedDB());
  }, []);

  const me = useMemo(() => {
    const r = db.reps.find((x) => x.id === db.me) ?? db.reps[1];
    return { id: r.id, name: r.name, role: r.role, team: r.team, dailyLimit: r.dailyLimit };
  }, [db.reps, db.me]);

  return (
    <StoreContext.Provider
      value={{
        db, ready, error, me,
        picksToday: db.picksToday[db.me] ?? 0,
        assign, pickOpen, logCall, addNote, sendQuote, setDelivery,
        setSettings, setRepLimit, toggleRep, setMediaSpend, toggleMedia, setMe, reset,
        toast, say,
      }}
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

export function useMaps() {
  const { db } = useStore();
  return useMemo(
    () => ({
      repMap: new Map(db.reps.map((r) => [r.id, r])),
      mediaMap: new Map(db.media.map((m) => [m.id, m])),
      campMap: new Map(db.campaigns.map((c) => [c.id, c])),
    }),
    [db.reps, db.media, db.campaigns]
  );
}

export { TODAY };
