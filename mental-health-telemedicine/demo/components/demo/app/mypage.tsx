"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Phone, Star, ChevronRight, CreditCard } from "lucide-react";
import { AppBar } from "./phone";
import { Badge, Button, Card } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { won, korDate } from "@/lib/demo/util";
import { PATIENT } from "@/lib/demo/nav";
import type { Booking } from "@/lib/demo/data";

type Tab = "예약" | "완료" | "결제";

export function MyPageScreen({ onCall, onReview }: { onCall: (b: Booking) => void; onReview: (b: Booking) => void }) {
  const { bookings, payments } = useDemo();
  const [tab, setTab] = useState<Tab>("예약");

  const mine = bookings.filter((b) => b.patientName === PATIENT.name);
  const upcoming = mine.filter((b) => b.status === "요청" || b.status === "확정");
  const done = mine.filter((b) => b.status === "완료");
  const myPayments = payments.filter((p) => p.patientName === PATIENT.name);

  return (
    <div>
      <AppBar title="내 진료" />

      <div className="border-b border-line px-4 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-primary-soft text-[16px] font-bold text-primary">
            {PATIENT.name.slice(0, 1)}
          </span>
          <div>
            <p className="text-[16px] font-bold">{PATIENT.name}</p>
            <p className="text-[12px] text-muted">상담 {done.length}회 · 예정 {upcoming.length}건</p>
          </div>
        </div>
      </div>

      <div className="flex border-b border-line px-4">
        {(["예약", "완료", "결제"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              "press relative flex-1 py-3 text-[14px] font-semibold",
              tab === t ? "text-primary" : "text-muted hover:text-ink",
            )}
          >
            {t}
            {tab === t && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-primary" />}
          </button>
        ))}
      </div>

      <div className="space-y-2 px-4 py-4">
        {tab === "예약" && (
          upcoming.length === 0 ? <Empty text="예정된 상담이 없습니다" /> : upcoming.map((b) => (
            <Card key={b.id} className="p-3.5">
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold">{b.doctorName}</span>
                <Badge tone={b.status === "확정" ? "success" : "warning"}>{b.status === "확정" ? "예약 확정" : "승인 대기"}</Badge>
              </div>
              <p className="mt-0.5 text-[12px] text-muted">{b.hospital}</p>
              <div className="mt-2 flex items-center gap-2 rounded-[10px] bg-page px-2.5 py-2 text-[13px]">
                <span className="font-bold">{korDate(b.date)} {b.time}</span>
                <span className="text-muted">{b.type} {b.minutes}분</span>
                <span className="ml-auto font-semibold">{won(b.fee)}</span>
              </div>
              <Button size="sm" full className="mt-2.5" disabled={b.status !== "확정"} onClick={() => onCall(b)}>
                <Phone className="h-3.5 w-3.5" />{b.status === "확정" ? "상담 연결" : "의사 승인 후 연결됩니다"}
              </Button>
            </Card>
          ))
        )}

        {tab === "완료" && (
          done.length === 0 ? <Empty text="완료된 상담이 없습니다" /> : done.map((b) => (
            <Card key={b.id} className="p-3.5">
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold">{b.doctorName}</span>
                <Badge tone="neutral">{b.type}</Badge>
                <span className="ml-auto text-[12px] text-muted">{korDate(b.date)}</span>
              </div>
              <p className="mt-0.5 text-[12px] text-muted">{b.hospital}</p>
              {b.summary && (
                <p className="mt-2 rounded-[10px] bg-page px-2.5 py-2 text-[12px] leading-relaxed text-muted">{b.summary}</p>
              )}
              <Button
                size="sm"
                full
                variant={b.reviewed ? "outline" : "soft"}
                className="mt-2.5"
                disabled={b.reviewed}
                onClick={() => onReview(b)}
              >
                <Star className="h-3.5 w-3.5" />{b.reviewed ? "후기 작성 완료" : "후기 작성"}
                {!b.reviewed && <ChevronRight className="h-3.5 w-3.5" />}
              </Button>
            </Card>
          ))
        )}

        {tab === "결제" && (
          myPayments.length === 0 ? <Empty text="결제 내역이 없습니다" /> : (
            <Card className="divide-y divide-line">
              {myPayments.map((p) => (
                <div key={p.id} className="flex items-center gap-3 px-3.5 py-3">
                  <CreditCard className="h-4 w-4 shrink-0 text-muted" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">{p.doctorName} · {p.kind}</p>
                    <p className="truncate text-[12px] text-muted">{p.at} · {p.method}</p>
                  </div>
                  <span className={clsx("text-[14px] font-bold", p.amount < 0 ? "text-danger" : "text-ink")}>{won(p.amount)}</span>
                </div>
              ))}
            </Card>
          )
        )}
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <div className="rounded-[16px] border border-dashed border-line px-4 py-12 text-center text-[13px] text-muted">{text}</div>
  );
}
