"use client";

import { Heart, MapPin, MessageCircle, Plus } from "lucide-react";
import { ME, num } from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import { Avatar, EmptyState, Photo, focusRing } from "@/components/demo/ui";
import { AppBar, StatusBar } from "./phone-frame";

export function FeedTab({ onCompose }: { onCompose: () => void }) {
  const { state, toggleLikePost } = useDemo();
  const posts = state.posts.filter((p) => !p.deleted && p.visible);

  return (
    <div className="relative flex h-full flex-col bg-surface">
      <StatusBar />
      <AppBar title="피드" />

      <div className="no-scrollbar flex-1 overflow-y-auto pb-6">
        {posts.length === 0 ? (
          <EmptyState
            icon={<Plus size={24} />}
            title="아직 게시물이 없어요"
            desc="첫 사진을 올려 피드를 시작해보세요."
          />
        ) : null}
        {posts.map((p) => (
          <article key={p.id} className="mb-3 bg-white">
            <div className="flex items-center gap-3 px-4 py-3">
              <Avatar name={p.authorName} size={36} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-bold leading-tight text-ink">
                  {p.authorName}
                  {p.authorId === ME.id ? (
                    <span className="ml-1.5 text-[11px] font-semibold text-accent">
                      나
                    </span>
                  ) : null}
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] leading-tight text-muted">
                  <MapPin size={10} />
                  {p.place} · {p.ago}
                </div>
              </div>
            </div>

            <Photo
              seed={`${p.id}-${p.tone}`}
              icon={p.icon}
              person={p.authorName}
              className="aspect-[4/3] w-full"
              iconSize={52}
            />

            <div className="px-4 pb-4 pt-3">
              <div className="flex items-center gap-5">
                <button
                  onClick={() => toggleLikePost(p.id)}
                  aria-label="좋아요"
                  aria-pressed={p.likedByMe}
                  className={`flex min-h-[36px] items-center gap-1.5 rounded-[5px] text-[13px] font-semibold transition-transform duration-150 active:scale-95 ${focusRing} ${
                    p.likedByMe ? "text-primary" : "text-muted hover:text-ink"
                  }`}
                >
                  <Heart size={20} fill={p.likedByMe ? "currentColor" : "none"} />
                  {num(p.likes)}
                </button>
                <span className="flex min-h-[36px] items-center gap-1.5 text-[13px] font-semibold text-muted">
                  <MessageCircle size={19} />
                  {num((p.likes % 7) + 1)}
                </span>
              </div>
              <p className="mt-2.5 text-[13px] leading-[1.65] text-ink">
                <span className="font-bold">{p.authorName}</span> {p.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      <button
        onClick={onCompose}
        aria-label="사진 올리기"
        className={`absolute bottom-[20px] right-5 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-primary text-white shadow-[0_6px_20px_-4px_rgba(233,61,130,0.6)] transition-transform duration-150 hover:bg-primary-hover active:scale-95 ${focusRing}`}
      >
        <Plus size={26} />
      </button>
    </div>
  );
}
