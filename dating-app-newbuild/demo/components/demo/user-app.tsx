"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Compass,
  Heart,
  LayoutGrid,
  MessageCircle,
  UserRound,
} from "lucide-react";
import { useDemo } from "@/lib/demo-store";
import { Toast, focusRing } from "@/components/demo/ui";
import { PhoneFrame } from "@/components/demo/app/phone-frame";
import { CameraCapture } from "@/components/demo/app/camera";
import {
  DEFAULT_FILTERS,
  Filters,
  HomeTab,
} from "@/components/demo/app/home-tab";
import { FeedTab } from "@/components/demo/app/feed-tab";
import { MatchesTab } from "@/components/demo/app/matches-tab";
import { ChatListTab, ChatRoom } from "@/components/demo/app/chat";
import { MyTab } from "@/components/demo/app/my-tab";
import { ProfileDetail } from "@/components/demo/app/profile-detail";
import {
  ComposeCaption,
  MatchOverlay,
  ReportSheet,
} from "@/components/demo/app/overlays";

type Tab = "home" | "feed" | "match" | "chat" | "my";
type Route = { k: "tab" } | { k: "profile"; id: string } | { k: "chat"; id: string };
type CameraMode = "feed" | "profile" | "chat";

const TABS: { k: Tab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { k: "home", label: "탐색", icon: Compass },
  { k: "feed", label: "피드", icon: LayoutGrid },
  { k: "match", label: "매칭", icon: Heart },
  { k: "chat", label: "채팅", icon: MessageCircle },
  { k: "my", label: "마이", icon: UserRound },
];

export function UserApp() {
  const { state, sendLike, addPost, setMyPhoto, sendPhotoMessage, fileReport } =
    useDemo();

  const [tab, setTab] = useState<Tab>("home");
  const [route, setRoute] = useState<Route>({ k: "tab" });
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [camera, setCamera] = useState<CameraMode | null>(null);
  const [compose, setCompose] = useState<number | null>(null);
  const [match, setMatch] = useState<{
    name: string;
    variant: number;
    threadId: string;
  } | null>(null);
  const [report, setReport] = useState<{
    id: string;
    name: string;
    source: "프로필" | "채팅";
  } | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  const toast = useCallback((t: string) => {
    setToastText(t);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToastText(null), 2000);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    []
  );

  const openProfile = (id: string) => setRoute({ k: "profile", id });
  const openChat = (id: string) => {
    setRoute({ k: "chat", id });
    setTab("chat");
  };

  const handleLike = (profileId: string) => {
    const p = state.profiles.find((x) => x.id === profileId);
    const res = sendLike(profileId);
    if (res.matched && res.threadId) {
      setMatch({
        name: res.name,
        variant: p?.photos[0] ?? 0,
        threadId: res.threadId,
      });
    } else {
      toast(`${res.name}님에게 호감을 보냈습니다`);
    }
  };

  const handleCaptured = (toneIdx: number) => {
    const mode = camera;
    setCamera(null);
    if (mode === "feed") {
      setCompose(toneIdx);
    } else if (mode === "profile") {
      setMyPhoto(toneIdx);
      toast("프로필 사진이 변경되었습니다");
    } else if (mode === "chat" && route.k === "chat") {
      sendPhotoMessage(route.id, toneIdx);
    }
  };

  const activeProfile =
    route.k === "profile"
      ? state.profiles.find((p) => p.id === route.id)
      : undefined;
  const activeThread =
    route.k === "chat" ? state.threads.find((t) => t.id === route.id) : undefined;
  const chatPartner = activeThread
    ? state.profiles.find((p) => p.id === activeThread.profileId)
    : undefined;

  const cameraLabel =
    camera === "profile"
      ? "프로필 사진"
      : camera === "chat"
        ? "사진 보내기"
        : "새 게시물";

  return (
    <PhoneFrame>
      <div className="absolute inset-0 flex flex-col">
        <div className="min-h-0 flex-1">
          {tab === "home" ? (
            <HomeTab
              filters={filters}
              setFilters={setFilters}
              onOpenProfile={openProfile}
            />
          ) : null}
          {tab === "feed" ? <FeedTab onCompose={() => setCamera("feed")} /> : null}
          {tab === "match" ? (
            <MatchesTab onOpenProfile={openProfile} onOpenChat={openChat} />
          ) : null}
          {tab === "chat" ? <ChatListTab onOpenChat={openChat} /> : null}
          {tab === "my" ? (
            <MyTab onChangePhoto={() => setCamera("profile")} toast={toast} />
          ) : null}
        </div>

        <nav className="flex h-[64px] shrink-0 items-stretch border-t border-line bg-white">
          {TABS.map((t) => {
            const Ico = t.icon;
            const on = tab === t.k;
            const badge =
              t.k === "match"
                ? state.profiles.filter(
                    (p) => p.likedMe && !state.sentLikes.includes(p.id)
                  ).length
                : 0;
            return (
              <button
                key={t.k}
                onClick={() => {
                  setTab(t.k);
                  setRoute({ k: "tab" });
                }}
                className={`relative flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${focusRing} ${
                  on ? "text-accent" : "text-muted hover:text-ink"
                }`}
                aria-current={on ? "page" : undefined}
              >
                <Ico size={22} />
                <span
                  className={`text-[10px] ${on ? "font-bold" : "font-semibold"}`}
                >
                  {t.label}
                </span>
                {on ? (
                  <span className="absolute inset-x-[26%] top-0 h-[2px] rounded-b-full bg-primary" />
                ) : null}
                {badge > 0 ? (
                  <span className="absolute right-[20px] top-[9px] flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">
                    {badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      {activeProfile ? (
        <div className="absolute inset-0 z-30 bg-white">
          <ProfileDetail
            profile={activeProfile}
            onBack={() => setRoute({ k: "tab" })}
            onLike={() => handleLike(activeProfile.id)}
            onReport={() =>
              setReport({
                id: activeProfile.id,
                name: activeProfile.name,
                source: "프로필",
              })
            }
            onOpenChat={openChat}
          />
        </div>
      ) : null}

      {activeThread ? (
        <div className="absolute inset-0 z-30 bg-white">
          <ChatRoom
            thread={activeThread}
            onBack={() => setRoute({ k: "tab" })}
            onCamera={() => setCamera("chat")}
            onReport={() =>
              chatPartner
                ? setReport({
                    id: chatPartner.id,
                    name: chatPartner.name,
                    source: "채팅",
                  })
                : undefined
            }
          />
        </div>
      ) : null}

      {camera ? (
        <CameraCapture
          label={cameraLabel}
          onCancel={() => setCamera(null)}
          onCaptured={handleCaptured}
        />
      ) : null}

      {compose !== null ? (
        <ComposeCaption
          toneIdx={compose}
          onBack={() => setCompose(null)}
          onSubmit={(caption) => {
            addPost(caption, compose);
            setCompose(null);
            setTab("feed");
            setRoute({ k: "tab" });
            toast("게시물이 등록되었습니다");
          }}
        />
      ) : null}

      {match ? (
        <MatchOverlay
          name={match.name}
          variant={match.variant}
          onChat={() => {
            const id = match.threadId;
            setMatch(null);
            openChat(id);
          }}
          onKeep={() => setMatch(null)}
        />
      ) : null}

      {report ? (
        <ReportSheet
          open
          targetName={report.name}
          onClose={() => setReport(null)}
          onSubmit={(reason, detail, block) => {
            fileReport(report.id, report.name, reason, detail, report.source);
            setReport(null);
            toast(block ? "신고 접수 및 차단되었습니다" : "신고가 접수되었습니다");
          }}
        />
      ) : null}

      <Toast text={toastText} />
    </PhoneFrame>
  );
}
