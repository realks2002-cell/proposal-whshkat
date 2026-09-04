"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  DemoState,
  HistoryEntry,
  Inspection,
  Listing,
  Offer,
  STAGES,
  Trade,
  Weighing,
  Dispatch,
  calcFinal,
  fmt,
  nowStamp,
  seedState,
  todayCompact,
} from "./demo-data";

const KEY = "nfm-demo-v1";

type Ctx = {
  state: DemoState;
  addListing: (l: Omit<Listing, "id" | "code" | "createdAt">) => Listing;
  approveListing: (id: string) => void;
  addOffer: (o: Omit<Offer, "id" | "code" | "createdAt" | "status">) => Offer;
  acceptOffer: (offerId: string, actor: string) => Trade | null;
  rejectOffer: (offerId: string) => void;
  advanceStage: (tradeId: string, actor: string) => void;
  setDispatch: (tradeId: string, d: Dispatch, actor: string) => void;
  setWeighing: (tradeId: string, w: Weighing, actor: string) => void;
  setInspection: (tradeId: string, i: Inspection, actor: string) => void;
  markPayment: (
    tradeId: string,
    kind: "buyer" | "seller",
    value: boolean,
    actor: string
  ) => void;
  setInquiryStatus: (id: string, status: "신규" | "처리중" | "완료") => void;
  reset: () => void;
};

const DemoCtx = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(() => seedState());
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        if (parsed && parsed.listings && parsed.trades) setState(parsed);
      }
    } catch {
      /* noop */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* noop */
    }
  }, [state]);

  const patchTrade = useCallback(
    (tradeId: string, fn: (t: Trade) => Trade) => {
      setState((s) => ({
        ...s,
        trades: s.trades.map((t) => (t.id === tradeId ? fn(t) : t)),
      }));
    },
    []
  );

  const addListing = useCallback<Ctx["addListing"]>((l) => {
    const n = stateRef.current.seq.listing + 1;
    const listing: Listing = {
      ...l,
      id: `LT-2026-0${n}`,
      code: `LT-2026-0${n}`,
      createdAt: nowStamp(),
    };
    setState((s) => ({
      ...s,
      listings: [listing, ...s.listings],
      seq: { ...s.seq, listing: n },
    }));
    return listing;
  }, []);

  const approveListing = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      listings: s.listings.map((l) =>
        l.id === id ? { ...l, status: "판매중" } : l
      ),
    }));
  }, []);

  const addOffer = useCallback<Ctx["addOffer"]>((o) => {
    const n = stateRef.current.seq.offer + 1;
    const offer: Offer = {
      ...o,
      id: `OF-2026-0${n}`,
      code: `OF-2026-0${n}`,
      status: "제안중",
      createdAt: nowStamp(),
    };
    setState((s) => ({
      ...s,
      offers: [offer, ...s.offers],
      listings: s.listings.map((l) =>
        l.id === o.listingId && l.status === "판매중"
          ? { ...l, status: "제안검토" }
          : l
      ),
      seq: { ...s.seq, offer: n },
    }));
    return offer;
  }, []);

  const acceptOffer = useCallback<Ctx["acceptOffer"]>((offerId, actor) => {
    {
      const s = stateRef.current;
      const offer = s.offers.find((o) => o.id === offerId);
      if (!offer) return null;
      const listing = s.listings.find((l) => l.id === offer.listingId);
      if (!listing) return null;
      const n = s.seq.trade + 1;
      const code = `TR-${todayCompact()}-${String(n).padStart(3, "0")}`;
      const at = nowStamp();
      const trade: Trade = {
        id: code,
        code,
        listingId: listing.id,
        offerId: offer.id,
        item: listing.item,
        grade: listing.grade,
        region: listing.region,
        seller: listing.seller,
        buyer: offer.buyer,
        contractWeightKg: offer.qtyKg,
        unitPrice: offer.unitPrice,
        stage: 0,
        stageEnteredAt: at,
        createdAt: at,
        dispatch: null,
        weighing: null,
        inspection: null,
        settlement: {
          buyerPaid: false,
          buyerPaidAt: "",
          sellerPaid: false,
          sellerPaidAt: "",
        },
        history: [
          {
            at,
            actor,
            from: "구매제안",
            to: "거래확정",
            detail: `제안 ${offer.code} 수락 · 거래번호 ${code} 발번 · 계약중량 ${fmt(
              offer.qtyKg
            )}kg · 단가 ${fmt(offer.unitPrice)}원`,
          },
        ],
      };
      setState((prev) => ({
        ...prev,
        trades: [trade, ...prev.trades],
        offers: prev.offers.map((o) =>
          o.id === offerId
            ? { ...o, status: "수락됨" }
            : o.listingId === listing.id && o.status === "제안중"
            ? { ...o, status: "거절됨" }
            : o
        ),
        listings: prev.listings.map((l) =>
          l.id === listing.id ? { ...l, status: "거래확정" } : l
        ),
        seq: { ...prev.seq, trade: n },
      }));
      return trade;
    }
  }, []);

  const rejectOffer = useCallback((offerId: string) => {
    setState((s) => ({
      ...s,
      offers: s.offers.map((o) =>
        o.id === offerId ? { ...o, status: "거절됨" } : o
      ),
    }));
  }, []);

  const push = (t: Trade, e: HistoryEntry): Trade => ({
    ...t,
    history: [...t.history, e],
  });

  const advanceStage = useCallback<Ctx["advanceStage"]>(
    (tradeId, actor) => {
      patchTrade(tradeId, (t) => {
        if (t.stage >= STAGES.length - 1) return t;
        const next = t.stage + 1;
        const at = nowStamp();
        let detail = `${STAGES[next]} 처리`;
        if (next === 8) {
          const c = calcFinal(t);
          detail = `최종금액 ${fmt(c.amount)}원 확정 (정산중량 ${fmt(
            c.settleWeightKg
          )}kg × 단가 ${fmt(c.unitPrice)}원)`;
        }
        return push(
          { ...t, stage: next, stageEnteredAt: at },
          {
            at,
            actor,
            from: STAGES[t.stage],
            to: STAGES[next],
            detail,
          }
        );
      });
    },
    [patchTrade]
  );

  const setDispatch = useCallback<Ctx["setDispatch"]>(
    (tradeId, d, actor) => {
      patchTrade(tradeId, (t) =>
        push(
          { ...t, dispatch: d },
          {
            at: nowStamp(),
            actor,
            from: STAGES[t.stage],
            to: STAGES[t.stage],
            detail: `배차 정보 등록 · ${d.truckNo} / ${d.driverName} ${d.driverPhone}${
              d.carrier ? ` / ${d.carrier}` : ""
            }`,
          }
        )
      );
    },
    [patchTrade]
  );

  const setWeighing = useCallback<Ctx["setWeighing"]>(
    (tradeId, w, actor) => {
      patchTrade(tradeId, (t) =>
        push(
          { ...t, weighing: w },
          {
            at: nowStamp(),
            actor,
            from: STAGES[t.stage],
            to: STAGES[t.stage],
            detail: `계근 등록 · 실중량 ${fmt(w.actualWeightKg)}kg · 계근표 ${
              w.ticketFile
            }${w.scaleName ? ` · ${w.scaleName}` : ""}`,
          }
        )
      );
    },
    [patchTrade]
  );

  const setInspection = useCallback<Ctx["setInspection"]>(
    (tradeId, i, actor) => {
      patchTrade(tradeId, (t) =>
        push(
          { ...t, inspection: i },
          {
            at: nowStamp(),
            actor,
            from: STAGES[t.stage],
            to: STAGES[t.stage],
            detail: `검수 등록 · 판정 ${i.grade} · 감량률 ${i.lossRate}% · 사진 ${i.photos}장`,
          }
        )
      );
    },
    [patchTrade]
  );

  const markPayment = useCallback<Ctx["markPayment"]>(
    (tradeId, kind, value, actor) => {
      patchTrade(tradeId, (t) => {
        const at = nowStamp();
        const settlement =
          kind === "buyer"
            ? { ...t.settlement, buyerPaid: value, buyerPaidAt: value ? at : "" }
            : {
                ...t.settlement,
                sellerPaid: value,
                sellerPaidAt: value ? at : "",
              };
        return push(
          { ...t, settlement },
          {
            at,
            actor,
            from: STAGES[t.stage],
            to: STAGES[t.stage],
            detail:
              kind === "buyer"
                ? value
                  ? "구매자 입금 확인 처리"
                  : "구매자 입금 확인 해제"
                : value
                ? "판매자 지급 완료 처리"
                : "판매자 지급 완료 해제",
          }
        );
      });
    },
    [patchTrade]
  );

  const setInquiryStatus = useCallback<Ctx["setInquiryStatus"]>((id, status) => {
    setState((s) => ({
      ...s,
      inquiries: s.inquiries.map((i) => (i.id === id ? { ...i, status } : i)),
    }));
  }, []);

  const reset = useCallback(() => {
    setState(seedState());
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      state,
      addListing,
      approveListing,
      addOffer,
      acceptOffer,
      rejectOffer,
      advanceStage,
      setDispatch,
      setWeighing,
      setInspection,
      markPayment,
      setInquiryStatus,
      reset,
    }),
    [
      state,
      addListing,
      approveListing,
      addOffer,
      acceptOffer,
      rejectOffer,
      advanceStage,
      setDispatch,
      setWeighing,
      setInspection,
      markPayment,
      setInquiryStatus,
      reset,
    ]
  );

  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export function useDemo(): Ctx {
  const c = useContext(DemoCtx);
  if (!c) throw new Error("DemoProvider missing");
  return c;
}
