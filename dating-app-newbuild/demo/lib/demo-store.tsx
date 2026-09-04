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
  AUTO_REPLIES,
  DemoState,
  ME,
  Msg,
  Notice,
  Payment,
  Post,
  Report,
  Thread,
  clockNow,
  dateNow,
  seedState,
  stampNow,
} from "./demo-data";

const KEY = "dating-demo-v1";

export type LikeResult = { matched: boolean; threadId?: string; name: string };

type Ctx = {
  state: DemoState;
  sendLike: (profileId: string) => LikeResult;
  toggleLikePost: (postId: string) => void;
  addPost: (caption: string, toneIdx: number) => void;
  setMyPhoto: (toneIdx: number) => void;
  sendMessage: (threadId: string, text: string) => void;
  sendPhotoMessage: (threadId: string, toneIdx: number) => void;
  buyProduct: (productId: string) => void;
  redeemCoupon: (code: string) => boolean;
  fileReport: (
    targetId: string,
    targetName: string,
    reason: string,
    detail: string,
    source: Report["source"]
  ) => void;
  setMemberStatus: (id: string, status: "정상" | "정지" | "탈퇴") => void;
  setPostVisible: (id: string, visible: boolean) => void;
  deletePost: (id: string) => void;
  resolveReport: (id: string, action: string) => void;
  toggleProduct: (id: string) => void;
  refundPayment: (id: string) => void;
  sendNotice: (target: string, title: string, body: string) => void;
  reset: () => void;
};

const DemoCtx = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(() => seedState());
  const ref = useRef(state);
  ref.current = state;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        if (parsed && parsed.profiles && parsed.posts && parsed.threads) {
          setState(parsed);
        }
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

  const sendLike = useCallback<Ctx["sendLike"]>((profileId) => {
    const s = ref.current;
    const p = s.profiles.find((x) => x.id === profileId);
    const name = p?.name ?? "";
    if (!p) return { matched: false, name };

    const already = s.threads.find((t) => t.profileId === profileId);
    if (already) return { matched: true, threadId: already.id, name };

    if (p.likedMe) {
      const n = s.seq + 1;
      const thread: Thread = {
        id: `t-${n}`,
        profileId,
        matchedAt: dateNow(),
        messages: [],
      };
      setState((prev) => ({
        ...prev,
        seq: n,
        sentLikes: prev.sentLikes.includes(profileId)
          ? prev.sentLikes
          : [...prev.sentLikes, profileId],
        threads: [thread, ...prev.threads],
      }));
      return { matched: true, threadId: thread.id, name };
    }

    setState((prev) => ({
      ...prev,
      sentLikes: prev.sentLikes.includes(profileId)
        ? prev.sentLikes
        : [...prev.sentLikes, profileId],
    }));
    return { matched: false, name };
  }, []);

  const toggleLikePost = useCallback((postId: string) => {
    setState((s) => ({
      ...s,
      posts: s.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likes + (p.likedByMe ? -1 : 1),
            }
          : p
      ),
    }));
  }, []);

  const addPost = useCallback<Ctx["addPost"]>((caption, toneIdx) => {
    const n = ref.current.seq + 1;
    const post: Post = {
      id: `p-${n}`,
      authorId: ME.id,
      authorName: ME.name,
      at: stampNow(),
      ago: "방금",
      caption,
      tone: toneIdx,
      icon: "camera",
      likes: 0,
      likedByMe: false,
      visible: true,
      deleted: false,
      place: ME.region,
    };
    setState((s) => ({ ...s, seq: n, posts: [post, ...s.posts] }));
  }, []);

  const setMyPhoto = useCallback((toneIdx: number) => {
    setState((s) => ({ ...s, myPhoto: toneIdx }));
  }, []);

  const pushMsg = useCallback((threadId: string, msg: Msg) => {
    setState((s) => ({
      ...s,
      threads: s.threads.map((t) =>
        t.id === threadId ? { ...t, messages: [...t.messages, msg] } : t
      ),
    }));
  }, []);

  const scheduleReply = useCallback(
    (threadId: string) => {
      const n = ref.current.seq;
      const text = AUTO_REPLIES[n % AUTO_REPLIES.length];
      window.setTimeout(() => {
        setState((s) => ({
          ...s,
          threads: s.threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  messages: [
                    ...t.messages,
                    {
                      id: `m-${s.seq + 1}r`,
                      from: "them" as const,
                      text,
                      at: clockNow(),
                    },
                  ],
                }
              : t
          ),
        }));
      }, 1400);
    },
    []
  );

  const sendMessage = useCallback<Ctx["sendMessage"]>(
    (threadId, text) => {
      const n = ref.current.seq + 1;
      setState((s) => ({ ...s, seq: n }));
      pushMsg(threadId, { id: `m-${n}`, from: "me", text, at: clockNow() });
      scheduleReply(threadId);
    },
    [pushMsg, scheduleReply]
  );

  const sendPhotoMessage = useCallback<Ctx["sendPhotoMessage"]>(
    (threadId, toneIdx) => {
      const n = ref.current.seq + 1;
      setState((s) => ({ ...s, seq: n }));
      pushMsg(threadId, { id: `m-${n}`, from: "me", photo: toneIdx, at: clockNow() });
      scheduleReply(threadId);
    },
    [pushMsg, scheduleReply]
  );

  const buyProduct = useCallback<Ctx["buyProduct"]>((productId) => {
    const s = ref.current;
    const pr = s.products.find((p) => p.id === productId);
    if (!pr) return;
    const n = s.seq + 1;
    const payment: Payment = {
      id: `PM-2609-0${n + 9}`,
      at: stampNow(),
      buyer: ME.name,
      productId: pr.id,
      productName: pr.name,
      amount: pr.price,
      channel: "iOS 인앱",
      status: "결제완료",
    };
    const passUntil =
      pr.days > 0
        ? (() => {
            const d = new Date();
            d.setDate(d.getDate() + pr.days);
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
              2,
              "0"
            )}-${String(d.getDate()).padStart(2, "0")}`;
          })()
        : s.wallet.passUntil;
    setState((prev) => ({
      ...prev,
      seq: n,
      wallet: { hearts: prev.wallet.hearts + pr.hearts, passUntil },
      payments: [payment, ...prev.payments],
    }));
  }, []);

  const redeemCoupon = useCallback<Ctx["redeemCoupon"]>((code) => {
    const c = code.trim().toUpperCase();
    if (c.length < 4) return false;
    if (ref.current.coupons.includes(c)) return false;
    setState((s) => ({
      ...s,
      coupons: [...s.coupons, c],
      wallet: { ...s.wallet, hearts: s.wallet.hearts + 3 },
    }));
    return true;
  }, []);

  const fileReport = useCallback<Ctx["fileReport"]>(
    (targetId, targetName, reason, detail, source) => {
      const n = ref.current.seq + 1;
      const report: Report = {
        id: `r-${n}`,
        reporterName: ME.name,
        targetId,
        targetName,
        reason,
        detail,
        source,
        at: stampNow(),
        status: "접수",
        action: "",
      };
      setState((s) => ({ ...s, seq: n, reports: [report, ...s.reports] }));
    },
    []
  );

  const setMemberStatus = useCallback<Ctx["setMemberStatus"]>((id, status) => {
    setState((s) => ({
      ...s,
      profiles: s.profiles.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
  }, []);

  const setPostVisible = useCallback<Ctx["setPostVisible"]>((id, visible) => {
    setState((s) => ({
      ...s,
      posts: s.posts.map((p) => (p.id === id ? { ...p, visible } : p)),
    }));
  }, []);

  const deletePost = useCallback<Ctx["deletePost"]>((id) => {
    setState((s) => ({
      ...s,
      posts: s.posts.map((p) => (p.id === id ? { ...p, deleted: true } : p)),
    }));
  }, []);

  const resolveReport = useCallback<Ctx["resolveReport"]>((id, action) => {
    const rep = ref.current.reports.find((r) => r.id === id);
    setState((s) => ({
      ...s,
      reports: s.reports.map((r) =>
        r.id === id ? { ...r, status: "처리완료", action } : r
      ),
      profiles:
        action === "이용 정지 7일" && rep
          ? s.profiles.map((p) =>
              p.id === rep.targetId ? { ...p, status: "정지" as const } : p
            )
          : s.profiles,
      posts:
        action === "게시물 삭제" && rep
          ? s.posts.map((p) =>
              p.authorId === rep.targetId ? { ...p, deleted: true } : p
            )
          : s.posts,
    }));
  }, []);

  const toggleProduct = useCallback<Ctx["toggleProduct"]>((id) => {
    setState((s) => ({
      ...s,
      products: s.products.map((p) =>
        p.id === id ? { ...p, active: !p.active } : p
      ),
    }));
  }, []);

  const refundPayment = useCallback<Ctx["refundPayment"]>((id) => {
    setState((s) => ({
      ...s,
      payments: s.payments.map((p) =>
        p.id === id ? { ...p, status: "환불" } : p
      ),
    }));
  }, []);

  const sendNotice = useCallback<Ctx["sendNotice"]>((target, title, body) => {
    const n = ref.current.seq + 1;
    const counts: Record<string, number> = {
      "전체 회원": 8461,
      "최근 7일 미접속": 1902,
      "이용권 보유 회원": 743,
      "신규 가입 회원": 1058,
    };
    const notice: Notice = {
      id: `n-${n}`,
      at: stampNow(),
      target,
      title,
      body,
      sent: counts[target] ?? 1000,
    };
    setState((s) => ({ ...s, seq: n, notices: [notice, ...s.notices] }));
  }, []);

  const reset = useCallback(() => {
    setState(seedState());
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* noop */
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      state,
      sendLike,
      toggleLikePost,
      addPost,
      setMyPhoto,
      sendMessage,
      sendPhotoMessage,
      buyProduct,
      redeemCoupon,
      fileReport,
      setMemberStatus,
      setPostVisible,
      deletePost,
      resolveReport,
      toggleProduct,
      refundPayment,
      sendNotice,
      reset,
    }),
    [
      state,
      sendLike,
      toggleLikePost,
      addPost,
      setMyPhoto,
      sendMessage,
      sendPhotoMessage,
      buyProduct,
      redeemCoupon,
      fileReport,
      setMemberStatus,
      setPostVisible,
      deletePost,
      resolveReport,
      toggleProduct,
      refundPayment,
      sendNotice,
      reset,
    ]
  );

  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export function useDemo() {
  const c = useContext(DemoCtx);
  if (!c) throw new Error("useDemo must be used within DemoProvider");
  return c;
}
