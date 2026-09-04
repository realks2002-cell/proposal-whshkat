"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Star } from "lucide-react";
import { AppBar } from "./phone";
import { Button, inputCls, Avatar } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { DOCTORS } from "@/lib/demo/data";
import { uid, korDate } from "@/lib/demo/util";
import type { Booking } from "@/lib/demo/data";

const TAGS = ["말을 끝까지 들어줬어요", "설명이 이해하기 쉬웠어요", "약을 강요하지 않았어요", "시간이 충분했어요", "정시에 연결됐어요"];

export function ReviewScreen({ booking, onBack, onDone }: { booking: Booking; onBack: () => void; onDone: () => void }) {
  const { addReview, updateBooking, notify } = useDemo();
  const d = DOCTORS.find((x) => x.id === booking.doctorId)!;
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState("");

  const submit = () => {
    addReview({
      id: uid("r"),
      doctorId: booking.doctorId,
      author: `${booking.patientName.slice(0, 1)}**`,
      rating,
      text: [text.trim(), tags.join(" · ")].filter(Boolean).join("\n"),
      date: booking.date,
      visible: true,
    });
    updateBooking(booking.id, { reviewed: true });
    notify("후기가 등록되었습니다");
    onDone();
  };

  return (
    <div className="flex h-full flex-col">
      <AppBar title="후기 작성" onBack={onBack} />

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <div className="flex flex-col items-center border-b border-line px-4 py-5">
          <Avatar initial={d.initial} tone={d.tone} size={56} />
          <p className="mt-2.5 text-[15px] font-bold">{d.name}</p>
          <p className="text-[12px] text-muted">{korDate(booking.date)} · {booking.type} {booking.minutes}분</p>
          <div className="mt-4 flex gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} onClick={() => setRating(i)} aria-label={`${i}점`} className="press">
                <Star className={clsx("h-9 w-9", i <= rating ? "fill-warning text-warning" : "text-line")} />
              </button>
            ))}
          </div>
          <p className="mt-2 h-5 text-[13px] font-semibold text-muted">
            {["", "아쉬웠어요", "그저 그랬어요", "괜찮았어요", "좋았어요", "정말 좋았어요"][rating]}
          </p>
        </div>

        <section className="border-b border-line px-4 py-4">
          <h2 className="text-[14px] font-bold tracking-tight">어떤 점이 좋았나요</h2>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {TAGS.map((t) => {
              const on = tags.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => setTags(on ? tags.filter((x) => x !== t) : [...tags, t])}
                  className={clsx(
                    "press rounded-full border px-3 py-1.5 text-[13px] font-semibold",
                    on ? "border-primary bg-primary text-white" : "border-line bg-surface text-muted hover:border-primary hover:text-primary",
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </section>

        <section className="px-4 py-4">
          <h2 className="text-[14px] font-bold tracking-tight">상담은 어떠셨나요</h2>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder="다음에 이 선생님을 찾을 분들에게 도움이 될 이야기를 남겨주세요."
            className={clsx(inputCls, "mt-2.5 resize-none leading-relaxed")}
          />
        </section>
      </div>

      <div className="border-t border-line px-4 py-3">
        <Button size="lg" full disabled={rating === 0} onClick={submit}>
          {rating === 0 ? "별점을 선택해 주세요" : "후기 등록"}
        </Button>
      </div>
    </div>
  );
}
