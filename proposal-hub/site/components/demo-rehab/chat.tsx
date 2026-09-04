"use client";

import { useState } from "react";
import { Booking, teacherById } from "@/lib/demo-rehab/data";
import { useDemo } from "@/lib/demo-rehab/store";
import { cn } from "@/lib/utils";
import { Lock, Send } from "lucide-react";
import { inputClass } from "./ui";

export function Chat({ booking, as }: { booking: Booking; as: "customer" | "teacher" }) {
  const { state, dispatch } = useDemo();
  const [text, setText] = useState("");
  const teacher = teacherById(state, booking.teacherId);
  const locked = booking.status === "입금대기";
  const other = as === "customer" ? `${teacher?.name} ${teacher?.title}` : `${booking.customerName} 고객`;

  if (locked) {
    return (
      <div className="flex flex-col items-center justify-center gap-1.5 rounded-[5px] border border-dashed border-line px-4 py-8 text-center">
        <Lock className="size-5 text-muted/50" />
        <p className="text-sm font-medium text-muted">예약 확정 후 채팅이 열립니다</p>
        <p className="text-xs text-muted/70">입금이 확인되면 선생님과 1:1 상담을 시작할 수 있어요.</p>
      </div>
    );
  }

  const send = () => {
    const t = text.trim();
    if (!t) return;
    dispatch({ type: "SEND_MESSAGE", bookingId: booking.id, from: as, text: t });
    setText("");
  };

  return (
    <div className="flex flex-col">
      <div className="mb-2 flex items-center gap-2 border-b border-line pb-2 text-xs font-semibold text-muted">
        <span className="size-2 rounded-full bg-emerald-500" />
        {other}와의 대화
      </div>

      <div className="flex max-h-64 min-h-32 flex-col gap-2 overflow-y-auto py-1">
        {booking.messages.length === 0 ? (
          <p className="py-8 text-center text-xs text-muted">아직 대화가 없습니다. 먼저 인사를 건네보세요.</p>
        ) : (
          booking.messages.map((m) => {
            const mine = m.from === as;
            return (
              <div key={m.id} className={cn("flex flex-col", mine ? "items-end" : "items-start")}>
                <div
                  className={cn(
                    "max-w-[78%] rounded-[10px] px-3 py-2 text-sm",
                    mine ? "bg-primary text-white" : "border border-line bg-soft/60 text-ink",
                  )}
                >
                  {m.text}
                </div>
                <span className="mt-0.5 text-[10px] text-muted tabular-nums">{m.at.slice(5)}</span>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-2 flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
          placeholder="메시지를 입력하세요"
          className={cn(inputClass, "h-10")}
        />
        <button
          onClick={send}
          disabled={!text.trim()}
          aria-label="전송"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-[5px] bg-primary text-white transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
        >
          <Send className="size-4" />
        </button>
      </div>
    </div>
  );
}
