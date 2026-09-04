"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { Mic, MicOff, Volume2, PhoneOff, Loader2, Plus } from "lucide-react";
import { DOCTORS } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { Avatar, Button } from "@/components/demo/ui";
import { mmss, won, uid } from "@/lib/demo/util";
import type { Booking } from "@/lib/demo/data";

const SPEED = 40;
const TICK = 25;
const EXTEND_SEC = 300;
const EXTEND_FEE = 12000;
const WARN_AT = 300;

export function CallScreen({ booking, onEnd }: { booking: Booking; onEnd: () => void }) {
  const d = DOCTORS.find((x) => x.id === booking.doctorId)!;
  const { addPayment, updateBooking, notify } = useDemo();

  const total = booking.minutes * 60;
  const [phase, setPhase] = useState<"connecting" | "live">("connecting");
  const [left, setLeft] = useState(total);
  const [cap, setCap] = useState(total);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(true);
  const [sheet, setSheet] = useState<"hidden" | "open" | "paying" | "dismissed">("hidden");
  const [extended, setExtended] = useState(0);
  const ended = useRef(false);

  useEffect(() => {
    const t = window.setTimeout(() => setPhase("live"), 1300);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "live" || sheet === "open" || sheet === "paying") return;
    const id = window.setInterval(() => {
      setLeft((v) => {
        const next = v - (SPEED * TICK) / 1000;
        if (next <= 0) {
          window.clearInterval(id);
          return 0;
        }
        return next;
      });
    }, TICK);
    return () => window.clearInterval(id);
  }, [phase, sheet]);

  useEffect(() => {
    if (phase !== "live") return;
    if (left <= 0 && !ended.current) {
      ended.current = true;
      updateBooking(booking.id, { status: "완료", extendedMin: extended / 60 });
      window.setTimeout(onEnd, 600);
    }
  }, [left, phase, booking.id, extended, onEnd, updateBooking]);

  useEffect(() => {
    if (phase === "live" && left <= WARN_AT && left > 0 && sheet === "hidden") setSheet("open");
  }, [left, phase, sheet]);

  const extend = () => {
    setSheet("paying");
    window.setTimeout(() => {
      setLeft((v) => v + EXTEND_SEC);
      setCap((c) => c + EXTEND_SEC);
      setExtended((e) => e + EXTEND_SEC);
      setSheet("dismissed");
      addPayment({
        id: uid("pay"),
        at: "2026-08-31 14:26",
        patientName: booking.patientName,
        doctorName: booking.doctorName,
        kind: "연장 결제",
        amount: EXTEND_FEE,
        method: "신한카드 4412",
        bookingId: booking.id,
      });
      notify("5분이 연장되었습니다");
    }, 1100);
  };

  const R = 92;
  const C = 2 * Math.PI * R;
  const ratio = Math.max(0, Math.min(1, left / cap));
  const low = left <= WARN_AT;

  return (
    <div className="relative flex h-full flex-col bg-[#0F1C22] text-white">
      <div className="flex flex-1 flex-col items-center px-6 pt-10">
        <p className="text-[13px] font-semibold text-white/50">{booking.type} 상담 · {booking.minutes}분</p>
        <div className="mt-5">
          <Avatar initial={d.initial} tone={d.tone} size={72} />
        </div>
        <p className="mt-3 text-[20px] font-bold tracking-tight">{d.name}</p>
        <p className="text-[13px] text-white/50">{d.hospital}</p>

        {phase === "connecting" ? (
          <div className="mt-12 flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-white/60" />
            <p className="pulse-ring text-[15px] font-semibold text-white/70">연결하는 중</p>
          </div>
        ) : (
          <div className="relative mt-7 flex h-[212px] w-[212px] items-center justify-center">
            <svg viewBox="0 0 212 212" className="absolute inset-0 -rotate-90">
              <circle cx="106" cy="106" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="9" />
              <circle
                cx="106" cy="106" r={R} fill="none"
                stroke={low ? "var(--warning)" : "var(--primary)"}
                strokeWidth="9" strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - ratio)}
                style={{ transition: "stroke-dashoffset 60ms linear, stroke 200ms ease" }}
              />
            </svg>
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/45">남은 시간</span>
              <span className={clsx("mt-1 font-bold tabular-nums tracking-tight", low ? "text-warning" : "text-white")} style={{ fontSize: 39 }}>
                {mmss(left)}
              </span>
              {extended > 0 && (
                <span className="mt-1 rounded-full bg-primary/25 px-2.5 py-0.5 text-[12px] font-semibold text-white">
                  +{extended / 60}분 연장됨
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-5 px-6 pb-10">
        <CtrlButton active={muted} onClick={() => setMuted((v) => !v)} label={muted ? "음소거 해제" : "음소거"}>
          {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </CtrlButton>
        <button
          onClick={() => {
            if (ended.current) return;
            ended.current = true;
            updateBooking(booking.id, { status: "완료", extendedMin: extended / 60 });
            onEnd();
          }}
          aria-label="상담 종료"
          className="press flex h-16 w-16 items-center justify-center rounded-full bg-danger text-white hover:brightness-110"
        >
          <PhoneOff className="h-6 w-6" />
        </button>
        <CtrlButton active={speaker} onClick={() => setSpeaker((v) => !v)} label="스피커">
          <Volume2 className="h-5 w-5" />
        </CtrlButton>
      </div>

      {(sheet === "open" || sheet === "paying") && (
        <>
          <div className="fade-in absolute inset-0 z-40 bg-black/45" />
          <div className="sheet-up absolute inset-x-0 bottom-0 z-50 rounded-t-[20px] bg-surface px-4 pb-5 pt-4 text-ink">
            <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-line" />
            <p className="text-[16px] font-bold tracking-tight">상담 종료 5분 전입니다</p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">
              지금 연장하면 통화를 끊지 않고 5분을 더 사용할 수 있습니다.
            </p>
            <div className="mt-3 flex items-center justify-between rounded-[12px] bg-page px-3 py-2.5 text-[13px]">
              <span className="text-muted">5분 연장</span>
              <span className="text-[16px] font-bold">{won(EXTEND_FEE)}</span>
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="lg" className="flex-1" disabled={sheet === "paying"} onClick={() => setSheet("dismissed")}>
                괜찮아요
              </Button>
              <Button size="lg" className="flex-[1.4]" disabled={sheet === "paying"} onClick={extend}>
                {sheet === "paying" ? <><Loader2 className="h-4 w-4 animate-spin" />승인 중</> : <><Plus className="h-4 w-4" />5분 연장</>}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CtrlButton({
  active, onClick, label, children,
}: { active: boolean; onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={clsx(
        "press flex h-14 w-14 items-center justify-center rounded-full",
        active ? "bg-white text-[#0F1C22]" : "bg-white/12 text-white hover:bg-white/20",
      )}
    >
      {children}
    </button>
  );
}
