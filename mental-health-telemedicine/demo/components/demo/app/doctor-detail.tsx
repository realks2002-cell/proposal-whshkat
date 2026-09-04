"use client";

import { Clock, MapPin } from "lucide-react";
import { DOCTORS } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { AppBar } from "./phone";
import { Avatar, Badge, Button, Stars } from "@/components/demo/ui";
import { won, korDate } from "@/lib/demo/util";

export function DoctorDetail({ id, onBack, onBook }: { id: string; onBack: () => void; onBook: () => void }) {
  const { reviews } = useDemo();
  const d = DOCTORS.find((x) => x.id === id)!;
  const list = reviews.filter((r) => r.doctorId === id && r.visible);

  return (
    <div>
      <AppBar title="의사 상세" onBack={onBack} />

      <div className="border-b border-line px-4 pb-4 pt-4">
        <div className="flex gap-3">
          <Avatar initial={d.initial} tone={d.tone} size={64} />
          <div className="min-w-0 flex-1">
            <h1 className="text-[20px] font-bold leading-tight tracking-tight">{d.name}</h1>
            <p className="text-[13px] text-muted">{d.hospital}</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <Stars value={d.rating} size={13} />
              <span className="text-[13px] font-bold">{d.rating.toFixed(1)}</span>
              <span className="text-[12px] text-muted">후기 {d.reviewCount + list.length}</span>
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {d.specialties.map((s) => <Badge key={s} tone="primary">{s}</Badge>)}
        </div>
        <p className="mt-3 rounded-[12px] bg-primary-soft px-3 py-2.5 text-[13px] leading-relaxed text-primary">
          {d.intro}
        </p>
      </div>

      <Section title="상담료">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[12px] border border-line p-3">
            <p className="text-[12px] font-semibold text-muted">초진 · 30분</p>
            <p className="mt-0.5 text-[20px] font-bold tracking-tight">{won(d.firstFee)}</p>
          </div>
          <div className="rounded-[12px] border border-line p-3">
            <p className="text-[12px] font-semibold text-muted">재진 · 15분</p>
            <p className="mt-0.5 text-[20px] font-bold tracking-tight">{won(d.followFee)}</p>
          </div>
        </div>
      </Section>

      <Section title="상담 가능 시간">
        <p className="flex items-center gap-1.5 text-[13px] text-ink"><Clock className="h-4 w-4 text-muted" />{d.hours}</p>
        <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted"><MapPin className="h-4 w-4" />{d.region} · {d.hospital}</p>
      </Section>

      <Section title="약력">
        <ul className="space-y-1.5">
          {d.career.map((c) => (
            <li key={c} className="flex gap-2 text-[13px] text-ink">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary" />
              {c}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={`후기 ${list.length}`}>
        <ul className="space-y-2">
          {list.map((r) => (
            <li key={r.id} className="rounded-[12px] border border-line p-3">
              <div className="flex items-center gap-2">
                <Stars value={r.rating} size={12} />
                <span className="text-[12px] font-semibold">{r.author}</span>
                <span className="ml-auto text-[11px] text-muted">{korDate(r.date)}</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink">{r.text}</p>
            </li>
          ))}
          {list.length === 0 && (
            <li className="rounded-[12px] border border-dashed border-line px-4 py-8 text-center text-[13px] text-muted">
              아직 등록된 후기가 없습니다
            </li>
          )}
        </ul>
      </Section>

      <div className="sticky bottom-0 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur">
        <Button size="lg" full onClick={onBook}>상담 예약하기</Button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-line px-4 py-4">
      <h2 className="mb-2.5 text-[15px] font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
