"use client";

import { useState } from "react";
import { ChevronLeft, Heart } from "lucide-react";
import { ME, REPORT_REASONS, gradFor } from "@/lib/demo-data";
import {
  Avatar,
  Button,
  Photo,
  Sheet,
  focusRing,
  inputCls,
} from "@/components/demo/ui";
import { AppBar, StatusBar } from "./phone-frame";

export function MatchOverlay({
  name,
  variant,
  onChat,
  onKeep,
}: {
  name: string;
  variant: number;
  onChat: () => void;
  onKeep: () => void;
}) {
  return (
    <div
      className="fade-in absolute inset-0 z-50 flex flex-col items-center justify-center px-8"
      style={{
        background:
          "linear-gradient(165deg, #E93D82 0%, #CB1D63 45%, #621639 100%)",
      }}
    >
      <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/70">
        It&apos;s a match
      </span>

      <h2 className="mt-4 text-[31px] font-bold leading-tight tracking-tight text-white">
        매칭되었습니다
      </h2>
      <p className="mt-2 text-[13px] text-white/80">
        {name}님과 서로 호감을 보냈어요
      </p>

      <div className="relative mt-10 flex items-center">
        <div
          className="converge-l h-[100px] w-[100px] rounded-full border-[4px] border-white shadow-[0_10px_28px_rgba(58,10,34,0.45)]"
          style={{ background: gradFor(`${ME.name}#${ME.photo}`) }}
        />
        <div
          className="converge-r -ml-6 h-[100px] w-[100px] rounded-full border-[4px] border-white shadow-[0_10px_28px_rgba(58,10,34,0.45)]"
          style={{ background: gradFor(`${name}#${variant}`) }}
        />
        <span className="heart-pop absolute left-1/2 top-1/2 flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-primary shadow-lg">
          <Heart size={20} fill="currentColor" />
        </span>
      </div>

      <div className="mt-12 flex w-[252px] flex-col gap-2.5">
        <button
          onClick={onChat}
          className={`min-h-[48px] rounded-[5px] bg-white text-[14px] font-bold text-accent transition-transform duration-150 hover:brightness-95 active:scale-[0.99] ${focusRing} focus-visible:ring-offset-transparent`}
        >
          메시지 보내기
        </button>
        <button
          onClick={onKeep}
          className={`min-h-[48px] rounded-[5px] border border-white/45 text-[14px] font-semibold text-white transition-colors hover:bg-white/12 ${focusRing} focus-visible:ring-offset-transparent`}
        >
          계속 둘러보기
        </button>
      </div>
    </div>
  );
}

export function ReportSheet({
  open,
  targetName,
  onClose,
  onSubmit,
}: {
  open: boolean;
  targetName: string;
  onClose: () => void;
  onSubmit: (reason: string, detail: string, block: boolean) => void;
}) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [detail, setDetail] = useState("");
  const [block, setBlock] = useState(true);

  return (
    <Sheet open={open} onClose={onClose} title={`${targetName}님 신고`}>
      <div className="space-y-5">
        <div>
          <span className="mb-3 block text-[12px] font-semibold text-muted">
            신고 사유
          </span>
          <div className="space-y-2">
            {REPORT_REASONS.map((r) => (
              <button
                key={r}
                onClick={() => setReason(r)}
                className={`flex min-h-[46px] w-full items-center gap-3 rounded-[5px] border px-4 text-left text-[13px] font-medium transition-colors ${focusRing} ${
                  reason === r
                    ? "border-primary bg-[#FDE7EF] text-accent"
                    : "border-line bg-white text-ink hover:bg-soft"
                }`}
              >
                <span
                  className={`flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border-2 ${
                    reason === r ? "border-primary" : "border-[#C4C1CA]"
                  }`}
                >
                  {reason === r ? (
                    <span className="h-[7px] w-[7px] rounded-full bg-primary" />
                  ) : null}
                </span>
                {r}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-3 block text-[12px] font-semibold text-muted">
            상세 내용
          </span>
          <textarea
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            rows={3}
            placeholder="구체적인 상황을 적어주세요"
            aria-label="상세 내용"
            className={`${inputCls} resize-none`}
          />
        </div>

        <label className="flex min-h-[46px] cursor-pointer items-center gap-3 rounded-[5px] border border-line px-4 text-[13px] leading-snug text-ink">
          <input
            type="checkbox"
            checked={block}
            onChange={(e) => setBlock(e.target.checked)}
            className="h-4 w-4 shrink-0 accent-[#E93D82]"
          />
          이 회원을 차단하고 서로 노출되지 않게 합니다
        </label>

        <Button
          size="lg"
          className="w-full"
          onClick={() => {
            onSubmit(reason, detail, block);
            setDetail("");
          }}
        >
          신고 접수
        </Button>
      </div>
    </Sheet>
  );
}

export function ComposeCaption({
  toneIdx,
  onBack,
  onSubmit,
}: {
  toneIdx: number;
  onBack: () => void;
  onSubmit: (caption: string) => void;
}) {
  const [caption, setCaption] = useState("");

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-white">
      <StatusBar />
      <AppBar
        title="새 게시물"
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
            onClick={() => onSubmit(caption.trim() || "오늘의 한 컷")}
            className={`rounded-[5px] px-2 py-2 text-[13px] font-bold text-accent transition-colors hover:bg-soft ${focusRing}`}
          >
            등록
          </button>
        }
      />
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <Photo
          seed={`shot-${toneIdx}`}
          icon="camera"
          person={ME.name}
          className="aspect-[4/3] w-full"
          iconSize={52}
        />
        <div className="flex items-start gap-3 px-5 py-5">
          <Avatar name={ME.name} size={34} className="mt-0.5" />
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={5}
            placeholder="문구를 입력하세요"
            aria-label="게시물 문구"
            autoFocus
            className="min-h-[112px] w-full resize-none border-0 text-[13px] leading-[1.7] text-ink outline-none placeholder:text-[#9E9BA4]"
          />
        </div>
        <div className="border-t border-line px-5 py-4 text-[12px] text-muted">
          위치 · {ME.region}
        </div>
      </div>
    </div>
  );
}
