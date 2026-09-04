"use client";

import { useMemo } from "react";
import { clsx } from "clsx";
import { Check } from "lucide-react";
import { DOCTORS } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { AppBar } from "./phone";
import { Button } from "@/components/demo/ui";
import { won, korDate, TODAY, addDays, iso, weekday, SLOT_TIMES, slotTaken } from "@/lib/demo/util";
import type { Draft } from "@/lib/demo/nav";
import { PATIENT } from "@/lib/demo/nav";

export function BookingScreen({
  draft, setDraft, onBack, onNext,
}: { draft: Draft; setDraft: (d: Draft) => void; onBack: () => void; onNext: () => void }) {
  const { bookings } = useDemo();
  const d = DOCTORS.find((x) => x.id === draft.doctorId)!;

  const hasHistory = bookings.some(
    (b) => b.doctorId === d.id && b.patientName === PATIENT.name && b.status === "완료",
  );

  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(TODAY, i)), []);
  const minutes = draft.type === "초진" ? 30 : 15;
  const fee = draft.type === "초진" ? d.firstFee : d.followFee;

  const bookedTimes = bookings
    .filter((b) => b.doctorId === d.id && b.date === draft.date && b.status !== "거절")
    .map((b) => b.time);

  return (
    <div>
      <AppBar title="상담 예약" onBack={onBack} />

      <section className="border-b border-line px-4 py-4">
        <h2 className="mb-2.5 text-[15px] font-bold tracking-tight">진료 유형</h2>
        <div className="grid grid-cols-2 gap-2">
          <TypeCard
            active={draft.type === "초진"}
            onClick={() => setDraft({ ...draft, type: "초진" })}
            title="초진"
            sub="30분"
            fee={won(d.firstFee)}
            note="처음 만나는 진료"
          />
          <TypeCard
            active={draft.type === "재진"}
            disabled={!hasHistory}
            onClick={() => hasHistory && setDraft({ ...draft, type: "재진" })}
            title="재진"
            sub="15분"
            fee={won(d.followFee)}
            note={hasHistory ? "이전 상담 기록 연결" : "이전 상담 내역 없음"}
          />
        </div>
      </section>

      <section className="border-b border-line py-4">
        <h2 className="mb-2.5 px-4 text-[15px] font-bold tracking-tight">날짜</h2>
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4">
          {days.map((dt) => {
            const v = iso(dt);
            const active = draft.date === v;
            const closed = dt.getDay() === 0;
            return (
              <button
                key={v}
                disabled={closed}
                onClick={() => setDraft({ ...draft, date: v, time: "" })}
                className={clsx(
                  "press flex h-[62px] w-[52px] shrink-0 flex-col items-center justify-center rounded-[12px] border text-[13px] font-semibold disabled:opacity-35",
                  active ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink hover:border-primary",
                )}
              >
                <span className={clsx("text-[11px]", active ? "text-white/75" : "text-muted")}>{weekday(dt)}</span>
                <span className="text-[16px] font-bold">{dt.getDate()}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="border-b border-line px-4 py-4">
        <h2 className="mb-2.5 text-[15px] font-bold tracking-tight">시간</h2>
        {!draft.date ? (
          <p className="rounded-[12px] border border-dashed border-line px-4 py-8 text-center text-[13px] text-muted">
            날짜를 먼저 선택해 주세요
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-1.5">
            {SLOT_TIMES.map((t) => {
              const taken = slotTaken(d.id, draft.date, t) || bookedTimes.includes(t);
              const active = draft.time === t;
              return (
                <button
                  key={t}
                  disabled={taken}
                  onClick={() => setDraft({ ...draft, time: t })}
                  className={clsx(
                    "press h-9 rounded-[10px] border text-[13px] font-semibold",
                    taken
                      ? "cursor-not-allowed border-line bg-soft text-muted/50 line-through"
                      : active
                        ? "border-primary bg-primary text-white"
                        : "border-line bg-surface text-ink hover:border-primary hover:text-primary",
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="px-4 py-4">
        <h2 className="mb-2.5 text-[15px] font-bold tracking-tight">예약 요약</h2>
        <div className="space-y-2 rounded-[12px] bg-page p-3 text-[13px]">
          <Row label="의사" value={`${d.name} · ${d.hospital}`} />
          <Row label="유형" value={`${draft.type} · ${minutes}분`} />
          <Row label="일시" value={draft.date ? `${korDate(draft.date)} ${draft.time || "--:--"}` : "미선택"} />
          <div className="h-px bg-line" />
          <Row label="상담료" value={won(fee)} strong />
        </div>
      </section>

      <div className="sticky bottom-0 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur">
        <Button size="lg" full disabled={!draft.date || !draft.time} onClick={onNext}>
          {draft.date && draft.time ? "사전 문진 작성" : "날짜와 시간을 선택해 주세요"}
          {draft.date && draft.time && <Check className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
}

function TypeCard({
  active, disabled, onClick, title, sub, fee, note,
}: { active: boolean; disabled?: boolean; onClick: () => void; title: string; sub: string; fee: string; note: string }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "press rounded-[12px] border p-3 text-left disabled:cursor-not-allowed disabled:opacity-45",
        active ? "border-primary bg-primary-soft" : "border-line bg-surface hover:border-primary",
      )}
    >
      <div className="flex items-baseline gap-1.5">
        <span className="text-[15px] font-bold">{title}</span>
        <span className="text-[12px] font-semibold text-muted">{sub}</span>
      </div>
      <p className="mt-0.5 text-[16px] font-bold tracking-tight">{fee}</p>
      <p className="mt-1 text-[11px] text-muted">{note}</p>
    </button>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted">{label}</span>
      <span className={clsx("text-right", strong ? "text-[16px] font-bold" : "font-semibold")}>{value}</span>
    </div>
  );
}
