"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Booking,
  EVAL_PHOTO_TAGS,
  Evaluation,
  Journal,
  dateLabel,
  teacherById,
} from "@/lib/demo-rehab/data";
import { useDemo } from "@/lib/demo-rehab/store";
import { cn } from "@/lib/utils";
import {
  Activity,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  ImagePlus,
  MessageSquare,
  Star,
} from "lucide-react";
import { Avatar, BackButton, Button, Card, Empty, Field, SectionTitle, Stars, StatusPill, inputClass } from "./ui";
import { Chat } from "./chat";
import { EvaluationView, JournalView } from "./record";

export function TeacherView() {
  const { state } = useDemo();

  const list = useMemo(
    () =>
      state.bookings
        .filter((b) => b.status === "예약확정" || b.status === "수업완료")
        .sort((a, b) => {
          const w = (s: Booking["status"]) => (s === "예약확정" ? 0 : 1);
          if (w(a.status) !== w(b.status)) return w(a.status) - w(b.status);
          return a.date < b.date ? 1 : -1;
        }),
    [state.bookings],
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => {
    if (!list.some((b) => b.id === selectedId)) setSelectedId(list[0]?.id ?? null);
  }, [list, selectedId]);

  const selected = list.find((b) => b.id === selectedId) ?? null;
  const pending = list.filter((b) => b.status === "예약확정").length;

  if (list.length === 0) return <Empty>배정된 수업이 없습니다.</Empty>;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <KpiCard label="완료 대기 수업" value={`${pending}건`} tone="primary" />
        <KpiCard label="완료한 수업" value={`${list.filter((b) => b.status === "수업완료").length}건`} />
        <KpiCard label="받은 후기" value={`${list.filter((b) => b.review).length}건`} tone="accent" />
      </div>

      <div>
        <div className={cn("space-y-1.5", selected && "hidden")}>
          {list.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedId(b.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-[5px] border p-3 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                b.id === selectedId
                  ? "border-primary bg-primary/5"
                  : "border-line bg-surface hover:border-muted/40 hover:bg-soft/50",
              )}
            >
              <Avatar name={b.customerName} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-bold text-ink">{b.customerName}</span>
                  <StatusPill status={b.status} />
                </div>
                <div className="mt-0.5 text-xs text-muted tabular-nums">
                  {b.program} · {dateLabel(b.date)} {b.time}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className={cn(!selected && "hidden")}>
          {selected ? (
            <TeacherDetail booking={selected} onBack={() => setSelectedId(null)} />
          ) : (
            <Empty>수업을 선택하세요.</Empty>
          )}
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "primary" | "accent" }) {
  return (
    <Card className="p-3">
      <div className="text-xs font-medium text-muted">{label}</div>
      <div
        className={cn(
          "mt-1 text-base font-bold tabular-nums sm:text-lg",
          tone === "primary" && "text-primary",
          tone === "accent" && "text-accent",
          tone === "default" && "text-ink",
        )}
      >
        {value}
      </div>
    </Card>
  );
}

function TeacherDetail({ booking, onBack }: { booking: Booking; onBack: () => void }) {
  const { state } = useDemo();
  const teacher = teacherById(state, booking.teacherId);

  return (
    <div className="space-y-4">
      <BackButton onClick={onBack} />

      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar name={booking.customerName} className="size-11" />
            <div>
              <div className="text-base font-bold text-ink">{booking.customerName} 고객</div>
              <div className="mt-0.5 text-xs text-muted tabular-nums">
                {booking.program} · {dateLabel(booking.date)} {booking.time} · {teacher?.name} {teacher?.title}
              </div>
            </div>
          </div>
          <StatusPill status={booking.status} />
        </div>
      </Card>

      <Card className="p-4">
        <SectionTitle icon={MessageSquare}>고객과 채팅</SectionTitle>
        <Chat booking={booking} as="teacher" />
      </Card>

      {booking.status === "예약확정" ? (
        <CompleteForm booking={booking} />
      ) : booking.journal && booking.evaluation ? (
        <>
          <Card className="p-4">
            <SectionTitle icon={ClipboardList} right={<span className="inline-flex items-center gap-1 text-xs font-semibold text-accent"><CheckCircle2 className="size-3.5" />작성 완료</span>}>
              재활운동 일지
            </SectionTitle>
            <JournalView journal={booking.journal} />
          </Card>
          <Card className="p-4">
            <SectionTitle icon={Activity}>평가지</SectionTitle>
            <EvaluationView evaluation={booking.evaluation} />
          </Card>
          {booking.review ? (
            <Card className="p-4">
              <SectionTitle icon={Star}>고객 후기</SectionTitle>
              <div className="rounded-[5px] border border-line bg-soft/40 p-3">
                <div className="flex items-center gap-2">
                  <Stars value={booking.review.rating} size={16} />
                  <span className="text-sm font-bold text-ink tabular-nums">{booking.review.rating.toFixed(1)}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink">{booking.review.comment}</p>
              </div>
            </Card>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

const DEFAULT_JOURNAL: Journal = {
  summary: "관절 가동범위 회복 및 통증 완화 세션. 지난 회차 대비 능동 가동범위 개선.",
  exercises: "관절 가동 운동 3세트 · 근력 강화 3세트 · 신경가동술 2세트",
  homework: "처방 스트레칭 하루 2회, 자가 근력 운동 10회 2세트",
};

function CompleteForm({ booking }: { booking: Booking }) {
  const { dispatch } = useDemo();
  const [j, setJ] = useState<Journal>(DEFAULT_JOURNAL);
  const [pain, setPain] = useState(3);
  const [rom, setRom] = useState(60);
  const [posture, setPosture] = useState("전방머리자세·라운드 숄더 경미, 개선 진행 중");
  const [overall, setOverall] = useState("통증 감소 추세이며 가동범위 양호. 다음 회차 근력 강화 단계 권장.");
  const [photos, setPhotos] = useState<string[]>(["자세 정면", "자세 측면"]);

  const submit = () => {
    const evaluation: Evaluation = { pain, rom, posture, overall, photos };
    dispatch({ type: "COMPLETE_CLASS", bookingId: booking.id, journal: j, evaluation });
  };

  return (
    <Card className="p-4">
      <SectionTitle icon={ClipboardList}>수업 완료 처리 · 일지 · 평가지 작성</SectionTitle>
      <div className="space-y-3">
        <Field label="오늘 진행 내용">
          <textarea value={j.summary} onChange={(e) => setJ({ ...j, summary: e.target.value })} rows={2} className={inputClass} />
        </Field>
        <Field label="수행 운동">
          <textarea value={j.exercises} onChange={(e) => setJ({ ...j, exercises: e.target.value })} rows={2} className={inputClass} />
        </Field>
        <Field label="자가운동 처방">
          <input value={j.homework} onChange={(e) => setJ({ ...j, homework: e.target.value })} className={inputClass} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="통증도 (NRS)" hint={`${pain} / 10`}>
            <input
              type="range"
              min={0}
              max={10}
              value={pain}
              onChange={(e) => setPain(Number(e.target.value))}
              className="w-full accent-primary focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
            />
          </Field>
          <Field label="가동범위 개선" hint={`${rom}%`}>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={rom}
              onChange={(e) => setRom(Number(e.target.value))}
              className="w-full accent-primary focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
            />
          </Field>
        </div>

        <Field label="체형 평가">
          <input value={posture} onChange={(e) => setPosture(e.target.value)} className={inputClass} />
        </Field>
        <Field label="종합 소견">
          <textarea value={overall} onChange={(e) => setOverall(e.target.value)} rows={2} className={inputClass} />
        </Field>

        <Field label="평가 사진 첨부">
          <div className="flex flex-wrap gap-1.5">
            {EVAL_PHOTO_TAGS.map((tag) => {
              const on = photos.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setPhotos((p) => (on ? p.filter((x) => x !== tag) : [...p, tag]))}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-[5px] border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                    on ? "border-primary bg-primary/10 text-primary" : "border-line text-muted hover:border-primary/40 hover:text-ink",
                  )}
                >
                  <ImagePlus className="size-3.5" />
                  {tag}
                </button>
              );
            })}
          </div>
        </Field>

        <Button onClick={submit} variant="accent" className="w-full">
          <CalendarCheck className="size-4" />
          수업 완료 처리
        </Button>
      </div>
    </Card>
  );
}
