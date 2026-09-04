"use client";

import { useEffect, useState } from "react";
import { Check, ScanFace } from "lucide-react";

export default function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [state, setState] = useState<"idle" | "scanning" | "done">("idle");

  useEffect(() => {
    if (state === "scanning") {
      const t = setTimeout(() => setState("done"), 1100);
      return () => clearTimeout(t);
    }
    if (state === "done") {
      const t = setTimeout(onUnlock, 650);
      return () => clearTimeout(t);
    }
  }, [state, onUnlock]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 bg-bg px-8">
      <div className="relative flex h-[128px] w-[128px] items-center justify-center">
        {state === "scanning" && (
          <span className="anim-ring absolute inset-0 rounded-full border-2 border-accent" />
        )}
        <button
          type="button"
          onClick={() => state === "idle" && setState("scanning")}
          disabled={state !== "idle"}
          className="flex h-[112px] w-[112px] items-center justify-center rounded-full border border-line bg-surface transition-transform duration-150 active:scale-95 disabled:cursor-default"
          aria-label="Face ID 인증"
        >
          {state === "done" ? (
            <Check size={48} strokeWidth={2.4} className="text-accent" />
          ) : (
            <ScanFace
              size={52}
              strokeWidth={1.6}
              className={state === "scanning" ? "text-accent" : "text-muted"}
            />
          )}
        </button>
      </div>
      <div className="text-center">
        <p className="text-[20px] font-semibold tracking-tight text-ink">
          {state === "done" ? "인증되었습니다" : state === "scanning" ? "인증 중" : "Face ID로 잠금 해제"}
        </p>
        <p className="mt-2 text-[14px] text-muted">
          {state === "done" ? "임직원 그룹으로 이동합니다" : "얼굴을 화면 가운데에 맞춰 주세요"}
        </p>
      </div>
      <button
        type="button"
        onClick={() => state === "idle" && setState("scanning")}
        className="text-[14px] font-medium text-accent underline-offset-4 hover:underline"
      >
        비밀번호로 잠금 해제
      </button>
    </div>
  );
}
