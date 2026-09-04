"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BANK,
  Booking,
  ME_CUSTOMER,
  dateLabel,
  slotDates,
  takenSlots,
  teacherById,
  won,
} from "@/lib/demo-rehab/data";
import { useDemo } from "@/lib/demo-rehab/store";
import { cn } from "@/lib/utils";
import {
  BadgeCheck,
  CalendarDays,
  Clock,
  Copy,
  MessageSquare,
  Star,
  Wallet,
} from "lucide-react";
import { Avatar, BackButton, Button, Card, Empty, Field, SectionTitle, StarInput, Stars, StatusPill, inputClass } from "./ui";
import { Chat } from "./chat";
import { EvaluationView, JournalView } from "./record";

type Tab = "book" | "mine";

export function CustomerView() {
  const { state } = useDemo();
  const [tab, setTab] = useState<Tab>("book");
  const [focusId, setFocusId] = useState<string | null>(null);

  const myBookings = useMemo(
    () => state.bookings.filter((b) => b.customerName === ME_CUSTOMER),
    [state.bookings],
  );

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-[5px] border border-line bg-surface p-0.5">
        <SubTab active={tab === "book"} onClick={() => setTab("book")}>
          선생님 예약
        </SubTab>
        <SubTab active={tab === "mine"} onClick={() => setTab("mine")}>
          내 예약
          <span className="ml-1 tabular-nums">{myBookings.length}</span>
        </SubTab>
      </div>

      {tab === "book" ? (
        <BookFlow
          onBooked={(id) => {
            setFocusId(id);
            setTab("mine");
          }}
        />
      ) : (
        <MyBookings bookings={myBookings} focusId={focusId} onConsumeFocus={() => setFocusId(null)} />
      )}
    </div>
  );
}

function SubTab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-[4px] px-3.5 py-1.5 text-sm font-semibold transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
        active ? "bg-primary text-white" : "text-muted hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

// ── 예약 플로우 ───────────────────────────────────────────────

function BookFlow({ onBooked }: { onBooked: (id: string) => void }) {
  const { state, dispatch } = useDemo();
  const dates = useMemo(() => slotDates(7), []);
  const [teacherId, setTeacherId] = useState(state.teachers[0]?.id ?? null);
  const [date, setDate] = useState(dates[0].date);
  const [time, setTime] = useState<string | null>(null);

  const teacher = teacherId ? teacherById(state, teacherId) : undefined;
  const taken = teacher ? takenSlots(state.bookings, teacher.id, date) : new Set<string>();

  const submit = () => {
    if (!teacher || !time) return;
    const seq = state.seq + 1;
    dispatch({ type: "CREATE_BOOKING", teacherId: teacher.id, date, time });
    setTime(null);
    onBooked(`bk${seq}`);
  };

  return (
    <div className="space-y-4">
      <Card className="p-2">
        <div className="px-2 pt-1 pb-2">
          <SectionTitle>선생님 선택</SectionTitle>
        </div>
        <div className="space-y-1.5">
          {state.teachers.map((t) => {
            const on = t.id === teacherId;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTeacherId(t.id);
                  setTime(null);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-[5px] border p-2.5 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                  on ? "border-primary bg-primary/5" : "border-line hover:border-muted/40 hover:bg-soft/50",
                )}
              >
                <Avatar name={t.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-bold text-ink">{t.name}</span>
                    <span className="text-xs text-muted">{t.title}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                    <span className="rounded-[3px] bg-soft px-1.5 py-0.5 font-medium text-primary">{t.program}</span>
                    <span className="inline-flex items-center gap-0.5">
                      <Star className="size-3 fill-amber-400 text-amber-400" strokeWidth={0} />
                      <span className="font-semibold text-ink tabular-nums">{t.rating.toFixed(1)}</span>
                      <span className="text-muted/70">({t.reviewCount})</span>
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-sm font-bold text-ink tabular-nums">{won(t.price)}</div>
                  <div className="text-[11px] text-muted">회당</div>
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {teacher ? (
        <div className="space-y-4">
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Avatar name={teacher.name} className="size-12 text-base" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-base font-bold text-ink">{teacher.name}</span>
                  <span className="text-sm text-muted">{teacher.title}</span>
                  <span className="rounded-[3px] bg-soft px-1.5 py-0.5 text-xs font-medium text-primary">
                    {teacher.program}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                  <Stars value={teacher.rating} />
                  <span className="font-semibold text-ink tabular-nums">{teacher.rating.toFixed(1)}</span>
                  <span>· 후기 {teacher.reviewCount}건</span>
                  <span>· {teacher.career}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/90">{teacher.bio}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <SectionTitle icon={CalendarDays}>날짜 선택</SectionTitle>
            <div className="grid grid-cols-7 gap-1.5">
              {dates.map((d) => {
                const on = d.date === date;
                const weekend = d.weekday === "토" || d.weekday === "일";
                return (
                  <button
                    key={d.date}
                    onClick={() => {
                      setDate(d.date);
                      setTime(null);
                    }}
                    className={cn(
                      "flex flex-col items-center rounded-[5px] border py-2 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                      on ? "border-primary bg-primary text-white" : "border-line hover:border-primary/50 hover:bg-soft/50",
                    )}
                  >
                    <span className={cn("text-[11px] font-medium", on ? "text-white/80" : weekend ? "text-red-500" : "text-muted")}>
                      {d.weekday}
                    </span>
                    <span className="text-sm font-bold tabular-nums">{d.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
              <Clock className="size-4 text-primary" />
              {dateLabel(date)} 예약 가능 시간
            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {["10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"].map((slot) => {
                const isTaken = taken.has(slot);
                const on = time === slot;
                return (
                  <button
                    key={slot}
                    disabled={isTaken}
                    onClick={() => setTime(slot)}
                    className={cn(
                      "rounded-[5px] border py-2 text-sm font-semibold tabular-nums transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                      isTaken
                        ? "cursor-not-allowed border-line bg-soft/60 text-muted/40 line-through"
                        : on
                          ? "border-primary bg-primary text-white"
                          : "border-line text-ink hover:border-primary hover:text-primary",
                    )}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-col items-stretch gap-3 border-t border-line pt-4">
              <div className="text-sm text-muted">
                {time ? (
                  <span className="text-ink">
                    <span className="font-semibold">{dateLabel(date)} {time}</span> · {teacher.program}{" "}
                    <span className="font-bold text-primary tabular-nums">{won(teacher.price)}</span>
                  </span>
                ) : (
                  "시간을 선택하면 예약할 수 있어요"
                )}
              </div>
              <Button disabled={!time} onClick={submit} className="w-full whitespace-nowrap">
                예약 신청
              </Button>
            </div>
          </Card>
        </div>
      ) : (
        <Empty>선생님을 선택하세요.</Empty>
      )}
    </div>
  );
}

// ── 내 예약 ──────────────────────────────────────────────────

function MyBookings({
  bookings,
  focusId,
  onConsumeFocus,
}: {
  bookings: Booking[];
  focusId: string | null;
  onConsumeFocus: () => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (focusId && bookings.some((b) => b.id === focusId)) {
      setSelectedId(focusId);
      onConsumeFocus();
    }
  }, [focusId, bookings, onConsumeFocus]);

  useEffect(() => {
    if (!bookings.some((b) => b.id === selectedId)) setSelectedId(bookings[0]?.id ?? null);
  }, [bookings, selectedId]);

  const selected = bookings.find((b) => b.id === selectedId) ?? null;

  if (bookings.length === 0) return <Empty>예약 내역이 없습니다. 선생님 예약 탭에서 예약해보세요.</Empty>;

  return (
    <div>
      <div className={cn("space-y-1.5", selected && "hidden")}>
        {bookings.map((b) => (
          <BookingListItem key={b.id} booking={b} active={b.id === selectedId} onClick={() => setSelectedId(b.id)} />
        ))}
      </div>
      <div className={cn(!selected && "hidden")}>
        {selected ? (
          <MyBookingDetail booking={selected} onBack={() => setSelectedId(null)} />
        ) : (
          <Empty>예약을 선택하세요.</Empty>
        )}
      </div>
    </div>
  );
}

function BookingListItem({
  booking,
  active,
  onClick,
}: {
  booking: Booking;
  active: boolean;
  onClick: () => void;
}) {
  const { state } = useDemo();
  const teacher = teacherById(state, booking.teacherId);
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-[5px] border p-3 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
        active ? "border-primary bg-primary/5" : "border-line bg-surface hover:border-muted/40 hover:bg-soft/50",
      )}
    >
      <Avatar name={teacher?.name ?? "?"} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-bold text-ink">{teacher?.name}</span>
          <StatusPill status={booking.status} />
        </div>
        <div className="mt-0.5 text-xs text-muted tabular-nums">
          {booking.program} · {dateLabel(booking.date)} {booking.time}
        </div>
      </div>
    </button>
  );
}

function MyBookingDetail({ booking, onBack }: { booking: Booking; onBack: () => void }) {
  const { state } = useDemo();
  const teacher = teacherById(state, booking.teacherId);

  return (
    <div className="space-y-4">
      <BackButton onClick={onBack} />

      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar name={teacher?.name ?? "?"} className="size-11" />
            <div>
              <div className="text-base font-bold text-ink">
                {teacher?.name} <span className="text-sm font-medium text-muted">{teacher?.title}</span>
              </div>
              <div className="mt-0.5 text-xs text-muted tabular-nums">
                {booking.program} · {dateLabel(booking.date)} {booking.time}
              </div>
            </div>
          </div>
          <StatusPill status={booking.status} />
        </div>
      </Card>

      {booking.status === "입금대기" ? <PaymentGuide booking={booking} /> : null}

      {booking.status !== "입금대기" ? (
        <Card className="p-4">
          <SectionTitle icon={MessageSquare}>선생님과 채팅</SectionTitle>
          <Chat booking={booking} as="customer" />
        </Card>
      ) : null}

      {booking.status === "수업완료" && booking.journal && booking.evaluation ? (
        <>
          <Card className="p-4">
            <SectionTitle icon={BadgeCheck}>재활운동 일지</SectionTitle>
            <JournalView journal={booking.journal} />
          </Card>
          <Card className="p-4">
            <SectionTitle icon={BadgeCheck}>평가지</SectionTitle>
            <EvaluationView evaluation={booking.evaluation} />
          </Card>
          <ReviewSection booking={booking} />
        </>
      ) : null}
    </div>
  );
}

function PaymentGuide({ booking }: { booking: Booking }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    try {
      navigator.clipboard?.writeText(BANK.account);
    } catch {
      /* 클립보드 미지원 환경 */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-2 border-b border-line bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-800">
        <Wallet className="size-4" />
        입금 대기 · 아래 계좌로 입금해 주세요
      </div>
      <div className="space-y-2.5 p-4">
        <div className="flex items-center justify-between rounded-[5px] border border-line bg-soft/40 px-3 py-3">
          <div>
            <div className="text-xs font-medium text-muted">입금 계좌</div>
            <div className="mt-0.5 text-sm font-bold text-ink tabular-nums">
              {BANK.name} {BANK.account}
            </div>
            <div className="text-xs text-muted">예금주 {BANK.holder}</div>
          </div>
          <button
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-[5px] border border-line px-2.5 py-1.5 text-xs font-semibold text-muted transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
          >
            <Copy className="size-3.5" />
            {copied ? "복사됨" : "계좌 복사"}
          </button>
        </div>
        <div className="flex items-center justify-between rounded-[5px] border border-primary/30 bg-primary/5 px-3 py-3">
          <span className="text-sm font-semibold text-ink">입금 금액</span>
          <span className="text-xl font-bold text-primary tabular-nums">{won(booking.price)}</span>
        </div>
        <p className="text-xs text-muted">입금이 확인되면 예약이 확정되고 선생님과 채팅이 열립니다.</p>
      </div>
    </Card>
  );
}

function ReviewSection({ booking }: { booking: Booking }) {
  const { dispatch } = useDemo();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  if (booking.review) {
    return (
      <Card className="p-4">
        <SectionTitle icon={Star}>내 후기</SectionTitle>
        <div className="rounded-[5px] border border-line bg-soft/40 p-3">
          <div className="flex items-center gap-2">
            <Stars value={booking.review.rating} size={16} />
            <span className="text-sm font-bold text-ink tabular-nums">{booking.review.rating.toFixed(1)}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink">{booking.review.comment}</p>
          <div className="mt-1 text-[11px] text-muted tabular-nums">{booking.review.at}</div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <SectionTitle icon={Star}>후기 · 별점 작성</SectionTitle>
      <div className="space-y-3">
        <Field label="별점">
          <StarInput value={rating} onChange={setRating} />
        </Field>
        <Field label="후기">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="수업은 어떠셨나요? 다른 분들께 도움이 될 후기를 남겨주세요."
            className={inputClass}
          />
        </Field>
        <Button
          disabled={!comment.trim()}
          onClick={() => dispatch({ type: "ADD_REVIEW", bookingId: booking.id, rating, comment: comment.trim() })}
        >
          후기 등록
        </Button>
      </div>
    </Card>
  );
}
