"use client";

import { useCallback, useState } from "react";
import { Check, RotateCcw, SwitchCamera, X, Zap } from "lucide-react";
import { Photo, focusRing } from "@/components/demo/ui";
import { StatusBar } from "./phone-frame";

let shotCounter = 2;

export function CameraCapture({
  label,
  onCancel,
  onCaptured,
}: {
  label: string;
  onCancel: () => void;
  onCaptured: (toneIdx: number) => void;
}) {
  const [facing, setFacing] = useState<"후면" | "전면">("후면");
  const [flashOn, setFlashOn] = useState(false);
  const [shot, setShot] = useState<number | null>(null);
  const [flashing, setFlashing] = useState(false);

  const shutter = useCallback(() => {
    if (flashing) return;
    setFlashing(true);
    const t = shotCounter++ % 8;
    window.setTimeout(() => {
      setShot(t);
      setFlashing(false);
    }, 200);
  }, [flashing]);

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-[#1A1523]">
      <StatusBar dark />

      <div className="flex h-[52px] shrink-0 items-center justify-between px-3">
        <button
          onClick={onCancel}
          aria-label="닫기"
          className={`flex h-[44px] w-[44px] items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 ${focusRing}`}
        >
          <X size={21} />
        </button>
        <span className="text-[13px] font-semibold text-white">{label}</span>
        <button
          onClick={() => setFlashOn((v) => !v)}
          aria-label="플래시"
          aria-pressed={flashOn}
          className={`flex h-[44px] w-[44px] items-center justify-center rounded-full transition-colors hover:bg-white/10 ${focusRing} ${
            flashOn ? "text-[#FBBF24]" : "text-white/45"
          }`}
        >
          <Zap size={19} fill={flashOn ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        {shot === null ? (
          <div className="absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(115% 75% at 50% 22%, #3A2438 0%, #241A2E 55%, #1A1523 100%)",
              }}
            />
            <div className="absolute inset-0 opacity-[0.12]">
              <div className="h-full w-full bg-[linear-gradient(to_right,rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.6)_1px,transparent_1px)] bg-[size:36px_36px]" />
            </div>

            <div className="absolute left-1/2 top-1/2 h-[248px] w-[248px] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute left-0 top-0 h-9 w-9 rounded-tl-[5px] border-l-2 border-t-2 border-white" />
              <span className="absolute right-0 top-0 h-9 w-9 rounded-tr-[5px] border-r-2 border-t-2 border-white" />
              <span className="absolute bottom-0 left-0 h-9 w-9 rounded-bl-[5px] border-b-2 border-l-2 border-white" />
              <span className="absolute bottom-0 right-0 h-9 w-9 rounded-br-[5px] border-b-2 border-r-2 border-white" />
              <span className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45" />
            </div>

            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
              <span className="rounded-full bg-black/40 px-3 py-1.5 text-[11px] font-medium text-white/80">
                {facing} 카메라
              </span>
            </div>
          </div>
        ) : (
          <Photo
            seed={`shot-${shot}`}
            icon="camera"
            className="h-full w-full"
            iconSize={68}
          />
        )}

        {flashing ? (
          <div className="flash pointer-events-none absolute inset-0 bg-white" />
        ) : null}
      </div>

      {shot === null ? (
        <div className="flex h-[140px] shrink-0 items-center justify-between px-9">
          <span className="h-[52px] w-[52px]" />
          <button
            onClick={shutter}
            aria-label="촬영"
            className={`flex h-[76px] w-[76px] items-center justify-center rounded-full border-[3px] border-white transition-transform duration-150 active:scale-95 ${focusRing}`}
          >
            <span className="h-[62px] w-[62px] rounded-full bg-white transition-colors duration-150" />
          </button>
          <button
            onClick={() => setFacing((f) => (f === "후면" ? "전면" : "후면"))}
            aria-label="카메라 전환"
            className={`flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/20 ${focusRing}`}
          >
            <SwitchCamera size={22} />
          </button>
        </div>
      ) : (
        <div className="flex h-[140px] shrink-0 items-center justify-center gap-3 px-5">
          <button
            onClick={() => setShot(null)}
            className={`inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[5px] border border-white/30 px-4 text-[14px] font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
          >
            <RotateCcw size={16} />
            다시 촬영
          </button>
          <button
            onClick={() => onCaptured(shot)}
            className={`inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[5px] bg-primary px-4 text-[14px] font-semibold text-white transition-colors hover:bg-primary-hover ${focusRing}`}
          >
            <Check size={16} />
            사용하기
          </button>
        </div>
      )}
    </div>
  );
}
