"use client";

import { useState } from "react";
import { Heart, MessageCircle, Send } from "lucide-react";
import { useDemo } from "@/lib/demo-store";
import { EmptyState, PersonPhoto, focusRing } from "@/components/demo/ui";
import { AppBar, StatusBar } from "./phone-frame";

type Seg = "received" | "sent" | "matched";

export function MatchesTab({
  onOpenProfile,
  onOpenChat,
}: {
  onOpenProfile: (id: string) => void;
  onOpenChat: (threadId: string) => void;
}) {
  const { state } = useDemo();
  const [seg, setSeg] = useState<Seg>("received");

  const matchedIds = new Set(state.threads.map((t) => t.profileId));
  const received = state.profiles.filter(
    (p) => p.likedMe && !state.sentLikes.includes(p.id) && p.status === "정상"
  );
  const sent = state.profiles.filter(
    (p) => state.sentLikes.includes(p.id) && !matchedIds.has(p.id)
  );
  const matched = state.threads
    .map((t) => ({ t, p: state.profiles.find((x) => x.id === t.profileId) }))
    .filter((x) => x.p);

  const segs: { k: Seg; label: string; n: number }[] = [
    { k: "received", label: "받은 호감", n: received.length },
    { k: "sent", label: "보낸 호감", n: sent.length },
    { k: "matched", label: "매칭", n: matched.length },
  ];

  const grid = seg === "received" ? received : sent;

  return (
    <div className="flex h-full flex-col bg-surface">
      <StatusBar />
      <AppBar title="매칭" />

      <div className="flex shrink-0 border-b border-line bg-white">
        {segs.map((s) => (
          <button
            key={s.k}
            onClick={() => setSeg(s.k)}
            className={`flex-1 border-b-2 py-3.5 text-[13px] font-semibold transition-colors ${focusRing} ${
              seg === s.k
                ? "border-primary text-accent"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {s.label}
            <span className="ml-1 text-[11px] font-bold">{s.n}</span>
          </button>
        ))}
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto">
        {seg === "matched" ? (
          matched.length === 0 ? (
            <EmptyState
              icon={<Heart size={24} />}
              title="아직 매칭된 상대가 없어요"
              desc="받은 호감에 답하면 바로 대화를 시작할 수 있어요."
            />
          ) : (
            <div className="divide-y divide-line bg-white">
              {matched.map(({ t, p }) => (
                <button
                  key={t.id}
                  onClick={() => onOpenChat(t.id)}
                  className={`flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-soft ${focusRing}`}
                >
                  <PersonPhoto
                    name={p!.name}
                    variant={p!.photos[0]}
                    round
                    className="h-[52px] w-[52px] shrink-0"
                    initialSize={22}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-bold text-ink">
                      {p!.name} · {p!.age}
                    </div>
                    <div className="mt-1 truncate text-[12px] text-muted">
                      {t.messages.length
                        ? t.messages[t.messages.length - 1].text ??
                          "사진을 보냈습니다"
                        : "매칭되었습니다. 먼저 인사해보세요"}
                    </div>
                  </div>
                  <MessageCircle size={17} className="shrink-0 text-accent" />
                </button>
              ))}
            </div>
          )
        ) : grid.length === 0 ? (
          <EmptyState
            icon={seg === "received" ? <Heart size={24} /> : <Send size={22} />}
            title={seg === "received" ? "받은 호감이 없어요" : "보낸 호감이 없어요"}
            desc={
              seg === "received"
                ? "프로필을 채우면 더 많은 호감을 받을 수 있어요."
                : "탐색에서 마음에 드는 분에게 호감을 보내보세요."
            }
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 p-4">
            {grid.map((p) => (
              <button
                key={p.id}
                onClick={() => onOpenProfile(p.id)}
                className={`relative aspect-[4/5] overflow-hidden rounded-[5px] text-left shadow-[0_2px_10px_-2px_rgba(26,21,35,0.18)] transition-transform duration-150 hover:-translate-y-[2px] ${focusRing}`}
              >
                <PersonPhoto
                  name={p.name}
                  variant={p.photos[0]}
                  className="absolute inset-0 h-full w-full"
                  initialSize={60}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-[70%]"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(26,21,35,0.9) 0%, rgba(26,21,35,0.5) 38%, rgba(26,21,35,0) 100%)",
                  }}
                />
                {seg === "received" ? (
                  <span className="absolute right-2 top-2 flex h-[24px] w-[24px] items-center justify-center rounded-full bg-primary text-white shadow-sm">
                    <Heart size={12} fill="currentColor" />
                  </span>
                ) : (
                  <span className="absolute right-2 top-2 flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white/90 text-accent shadow-sm">
                    <Send size={11} />
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[15px] font-bold leading-tight text-white">
                      {p.name}
                    </span>
                    <span className="text-[13px] font-medium text-white/85">
                      {p.age}
                    </span>
                  </div>
                  <div className="text-[11px] font-medium text-white/75">
                    {p.region}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
