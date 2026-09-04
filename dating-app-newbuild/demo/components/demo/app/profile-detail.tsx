"use client";

import { useState } from "react";
import {
  Briefcase,
  ChevronLeft,
  Flag,
  Heart,
  MapPin,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { Profile } from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import { Button, PersonPhoto, Pill, focusRing } from "@/components/demo/ui";
import { AppBar, StatusBar } from "./phone-frame";

export function ProfileDetail({
  profile,
  onBack,
  onLike,
  onReport,
  onOpenChat,
}: {
  profile: Profile;
  onBack: () => void;
  onLike: () => void;
  onReport: () => void;
  onOpenChat: (threadId: string) => void;
}) {
  const { state } = useDemo();
  const [photoIdx, setPhotoIdx] = useState(0);
  const liked = state.sentLikes.includes(profile.id);
  const thread = state.threads.find((t) => t.profileId === profile.id);

  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      <AppBar
        title={profile.name}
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

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <div className="relative">
          <PersonPhoto
            name={profile.name}
            variant={profile.photos[photoIdx]}
            className="h-[300px] w-full"
            initialSize={110}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%]"
            style={{
              background:
                "linear-gradient(to top, rgba(26,21,35,0.55) 0%, rgba(26,21,35,0) 100%)",
            }}
          />
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {profile.photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setPhotoIdx(i)}
                aria-label={`사진 ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-150 ${
                  i === photoIdx ? "w-6 bg-white" : "w-1.5 bg-white/55"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="px-5 py-5">
          <div className="flex items-baseline gap-2">
            <h2 className="text-[25px] font-bold leading-tight tracking-tight text-ink">
              {profile.name}
            </h2>
            <span className="text-[16px] font-medium text-muted">{profile.age}</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-muted">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              {profile.region}
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase size={13} />
              {profile.job}
            </span>
          </div>

          <p className="mt-6 whitespace-pre-line text-[13px] leading-[1.7] text-ink">
            {profile.bio}
          </p>

          <div className="mt-6">
            <span className="mb-3 block text-[12px] font-semibold text-muted">
              관심사
            </span>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <Pill key={i}>{i}</Pill>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <span className="mb-3 block text-[12px] font-semibold text-muted">사진</span>
            <div className="grid grid-cols-2 gap-3">
              {profile.photos.slice(1).map((t, i) => (
                <button
                  key={i}
                  onClick={() => setPhotoIdx(i + 1)}
                  aria-label={`사진 ${i + 2} 보기`}
                  className={`overflow-hidden rounded-[5px] transition-transform duration-150 hover:-translate-y-[2px] ${focusRing}`}
                >
                  <PersonPhoto
                    name={profile.name}
                    variant={t}
                    className="aspect-[4/5] w-full"
                    initialSize={44}
                  />
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={onReport}
            className={`mt-8 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[5px] border border-line text-[12px] font-semibold text-muted transition-colors hover:bg-soft hover:text-[#B91C1C] ${focusRing}`}
          >
            <ShieldAlert size={14} />
            신고 · 차단하기
          </button>
        </div>
      </div>

      <div className="shrink-0 border-t border-line bg-white px-5 py-4">
        {thread ? (
          <Button size="lg" className="w-full" onClick={() => onOpenChat(thread.id)}>
            <MessageCircle size={17} />
            메시지 보내기
          </Button>
        ) : (
          <Button
            size="lg"
            className="w-full"
            variant={liked ? "outline" : "primary"}
            disabled={liked}
            onClick={onLike}
          >
            <Heart size={17} fill={liked ? "currentColor" : "none"} />
            {liked ? "호감을 보냈습니다" : "호감 보내기"}
          </Button>
        )}
      </div>
    </div>
  );
}
