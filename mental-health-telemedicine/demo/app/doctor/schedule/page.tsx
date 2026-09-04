"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Check, X, Clock } from "lucide-react";
import { PageHead, Panel } from "@/components/demo/desk/shell";
import { Badge, Button } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { won, korDate, iso, TODAY, addDays } from "@/lib/demo/util";

const ME = "d1";

export default function SchedulePage() {
  const { bookings, updateBooking, notify } = useDemo();
  const [date, setDate] = useState(iso(TODAY));

  const days = useMemo(() => Array.from({ length: 10 }, (_, i) => iso(addDays(TODAY, i))), []);
  const mine = bookings.filter((b) => b.doctorId === ME);
  const dayList = mine.filter((b) => b.date === date).sort((a, b) => a.time.localeCompare(b.time));
  const pending = mine.filter((b) => b.status === "요청");

  const decide = (id: string, ok: boolean) => {
    updateBooking(id, { status: ok ? "확정" : "거절" });
    notify(ok ? "예약을 수락했습니다" : "예약을 거절했습니다");
  };

  return (
    <>
      <PageHead title="예약 관리" desc={`승인 대기 ${pending.length}건`} />

      {pending.length > 0 && (
        <Panel title="수신 예약" className="mb-4">
          <ul className="divide-y divide-line">
            {pending.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-[15px] font-bold">{b.patientName}</span>
                    <span className="text-[13px] text-muted">{b.patientAge}세</span>
                    <Badge tone={b.type === "초진" ? "primary" : "neutral"}>{b.type} {b.minutes}분</Badge>
                    <span className="text-[13px] font-semibold">{korDate(b.date)} {b.time}</span>
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-muted">{b.intake?.concern}</span>
                </span>
                <span className="text-[14px] font-semibold tabular-nums">{won(b.fee)}</span>
                <span className="flex gap-2">
                  <Button size="sm" onClick={() => decide(b.id, true)}><Check className="h-3.5 w-3.5" />수락</Button>
                  <Button size="sm" variant="danger" onClick={() => decide(b.id, false)}><X className="h-3.5 w-3.5" />거절</Button>
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {days.map((d) => {
          const cnt = mine.filter((b) => b.date === d && b.status !== "거절").length;
          const active = date === d;
          return (
            <button
              key={d}
              onClick={() => setDate(d)}
              className={clsx(
                "press flex shrink-0 flex-col items-start rounded-[12px] border px-4 py-2.5 text-left",
                active ? "border-primary bg-primary text-white" : "border-line bg-surface hover:border-primary",
              )}
            >
              <span className={clsx("text-[13px] font-semibold", active ? "text-white/75" : "text-muted")}>{korDate(d)}</span>
              <span className="text-[15px] font-bold">{cnt}건</span>
            </button>
          );
        })}
      </div>

      <Panel title={`${korDate(date)} 일정`}>
        <ul className="divide-y divide-line">
          {dayList.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
              <span className="flex w-[68px] items-center gap-1.5 text-[15px] font-bold tabular-nums">
                <Clock className="h-4 w-4 text-muted" />{b.time}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-[15px] font-bold">{b.patientName}</span>
                  <Badge tone={b.type === "초진" ? "primary" : "neutral"}>{b.type} {b.minutes}분</Badge>
                </span>
                <span className="mt-0.5 block truncate text-[13px] text-muted">{b.intake?.concern}</span>
              </span>
              <Badge tone={b.status === "확정" ? "success" : b.status === "완료" ? "neutral" : b.status === "거절" ? "danger" : "warning"}>
                {b.status}
              </Badge>
              <span className="w-[86px] text-right text-[14px] font-semibold tabular-nums">{won(b.fee)}</span>
            </li>
          ))}
          {dayList.length === 0 && <li className="px-5 py-12 text-center text-[14px] text-muted">해당 날짜에 예약이 없습니다</li>}
        </ul>
      </Panel>
    </>
  );
}
