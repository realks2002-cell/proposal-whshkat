"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, ChevronLeft, Flag, MessageCircle, Send } from "lucide-react";
import { ME, Thread } from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import {
  EmptyState,
  PersonPhoto,
  Photo,
  focusRing,
} from "@/components/demo/ui";
import { AppBar, StatusBar } from "./phone-frame";

export function ChatListTab({ onOpenChat }: { onOpenChat: (id: string) => void }) {
  const { state } = useDemo();
  const rows = state.threads
    .map((t) => ({ t, p: state.profiles.find((x) => x.id === t.profileId) }))
    .filter((x) => x.p);

  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      <AppBar title="채팅" />
      <div className="no-scrollbar flex-1 overflow-y-auto">
        {rows.length === 0 ? (
          <EmptyState
            icon={<MessageCircle size={24} />}
            title="아직 대화가 없어요"
            desc="매칭이 되면 이곳에서 대화를 이어갈 수 있어요."
          />
        ) : (
          <div className="divide-y divide-line">
            {rows.map(({ t, p }) => {
              const last = t.messages[t.messages.length - 1];
              return (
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
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-bold text-ink">{p!.name}</span>
                      <span className="shrink-0 text-[11px] text-muted">
                        {last ? last.at.slice(-5) : t.matchedAt.slice(5)}
                      </span>
                    </div>
                    <div className="mt-1 truncate text-[12px] text-muted">
                      {last
                        ? last.text ?? "사진을 보냈습니다"
                        : "매칭되었습니다. 먼저 인사해보세요"}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function ChatRoom({
  thread,
  onBack,
  onReport,
  onCamera,
}: {
  thread: Thread;
  onBack: () => void;
  onReport: () => void;
  onCamera: () => void;
}) {
  const { state, sendMessage } = useDemo();
  const p = state.profiles.find((x) => x.id === thread.profileId);
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [thread.messages.length]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    sendMessage(thread.id, v);
    setText("");
  };

  return (
    <div className="flex h-full flex-col bg-surface">
      <StatusBar />
      <AppBar
        title={
          <span className="flex items-center justify-center gap-2">
            <PersonPhoto
              name={p?.name ?? ""}
              variant={p?.photos[0] ?? 0}
              round
              className="h-[26px] w-[26px]"
              initialSize={12}
            />
            {p?.name}
          </span>
        }
        left={
          <button
            onClick={onBack}
            aria-label="뒤로"
            className={`flex h-[40px] w-[40px] items-center justify-center rounded-[5px] text-ink transition-colors hover:bg-soft ${focusRing}`}
          >
            <ChevronLeft size={20} />
          </button>
        }
        right={
          <button
            onClick={onReport}
            aria-label="신고"
            className={`flex h-[40px] w-[40px] items-center justify-center rounded-[5px] text-muted transition-colors hover:bg-soft hover:text-[#B91C1C] ${focusRing}`}
          >
            <Flag size={17} />
          </button>
        }
      />

      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <div className="pb-1 text-center text-[11px] text-muted">
          {thread.matchedAt} 매칭
        </div>
        {thread.messages.map((m) => {
          const mine = m.from === "me";
          return (
            <div
              key={m.id}
              className={`msg-in flex items-end gap-2 ${mine ? "flex-row-reverse" : ""}`}
            >
              {!mine ? (
                <PersonPhoto
                  name={p?.name ?? ""}
                  variant={p?.photos[0] ?? 0}
                  round
                  className="h-[28px] w-[28px] shrink-0"
                  initialSize={13}
                />
              ) : null}
              <div className="max-w-[192px]">
                {m.photo !== undefined ? (
                  <Photo
                    seed={`msg-${m.id}-${m.photo}`}
                    icon="camera"
                    person={mine ? ME.name : p?.name}
                    className="aspect-[4/3] w-[168px] rounded-[5px]"
                    iconSize={30}
                  />
                ) : (
                  <div
                    className={`px-3.5 py-2.5 text-[13px] leading-[1.5] ${
                      mine
                        ? "rounded-[5px] rounded-br-[2px] bg-primary text-white"
                        : "rounded-[5px] rounded-bl-[2px] bg-soft text-ink"
                    }`}
                  >
                    {m.text}
                  </div>
                )}
              </div>
              <span className="mb-1 shrink-0 text-[10px] text-muted">
                {m.at.slice(-5)}
              </span>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={submit}
        className="flex shrink-0 items-center gap-2 border-t border-line bg-white px-3 py-3"
      >
        <button
          type="button"
          onClick={onCamera}
          aria-label="사진 촬영해 보내기"
          className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink ${focusRing}`}
        >
          <Camera size={21} />
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="메시지 입력"
          aria-label="메시지 입력"
          className={`h-[44px] min-w-0 flex-1 rounded-full border border-line bg-surface px-4 text-[13px] text-ink outline-none transition-colors placeholder:text-[#9E9BA4] focus:border-primary focus:bg-white ${focusRing}`}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="보내기"
          className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover disabled:opacity-35 ${focusRing}`}
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
