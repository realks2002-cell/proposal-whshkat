"use client";

import { CheckCircle2, Phone, FileText, Star } from "lucide-react";
import { AppBar } from "./phone";
import { Button, Card } from "@/components/demo/ui";
import { won, korDate } from "@/lib/demo/util";
import { useDemo } from "@/lib/demo/store";
import type { Booking } from "@/lib/demo/data";

export function BookedScreen({ booking, onCall, onMy }: { booking: Booking; onCall: () => void; onMy: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 flex-col items-center px-4 pt-14">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success-soft">
          <CheckCircle2 className="h-8 w-8 text-success" />
        </span>
        <h1 className="mt-4 text-[20px] font-bold tracking-tight">예약이 완료되었습니다</h1>
        <p className="mt-1 text-[13px] text-muted">상담 10분 전에 알림을 보내드립니다</p>

        <Card className="mt-6 w-full p-4">
          <p className="text-[15px] font-bold">{booking.doctorName} · {booking.hospital}</p>
          <div className="mt-3 space-y-1.5 text-[13px]">
            <Row label="유형" value={`${booking.type} · ${booking.minutes}분`} />
            <Row label="일시" value={`${korDate(booking.date)} ${booking.time}`} />
            <Row label="결제" value={won(booking.fee)} />
            <Row label="문진" value={`증상 ${booking.intake?.symptoms.length ?? 0}개 전달됨`} />
          </div>
        </Card>
      </div>

      <div className="space-y-2 px-4 pb-5">
        <Button size="lg" full onClick={onCall}><Phone className="h-4 w-4" />지금 상담 연결</Button>
        <Button size="lg" full variant="outline" onClick={onMy}>내 진료에서 보기</Button>
      </div>
    </div>
  );
}

export function CallEndScreen({
  booking, onReview, onPrescription, onHome,
}: { booking: Booking; onReview: () => void; onPrescription: () => void; onHome: () => void }) {
  const { prescriptions } = useDemo();
  const rx = prescriptions.find((p) => p.bookingId === booking.id);
  const used = booking.minutes + (booking.extendedMin ?? 0);

  return (
    <div className="flex h-full flex-col">
      <AppBar title="상담 종료" />
      <div className="flex-1 px-4 pt-6">
        <h1 className="text-[20px] font-bold leading-tight tracking-tight">
          {booking.doctorName} 선생님과의
          <br />상담이 끝났습니다
        </h1>

        <Card className="mt-5 p-4">
          <div className="space-y-1.5 text-[13px]">
            <Row label="상담 시간" value={`${used}분${booking.extendedMin ? ` (연장 ${booking.extendedMin}분 포함)` : ""}`} />
            <Row label="유형" value={booking.type} />
            <Row label="결제 금액" value={won(booking.fee + (booking.extendedMin ? 12000 : 0))} />
          </div>
        </Card>

        <Card className="mt-3 p-4">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            <span className="text-[14px] font-bold">처방전</span>
          </div>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            {rx
              ? `${rx.items.map((i) => i.product).join(", ")} · ${rx.items[0].days}일분이 발급되었습니다.`
              : "의사가 작성을 마치면 앱으로 도착합니다."}
          </p>
          {rx && (
            <Button size="sm" variant="soft" className="mt-3" onClick={onPrescription}>처방전 보기</Button>
          )}
        </Card>
      </div>

      <div className="space-y-2 px-4 pb-5">
        <Button size="lg" full onClick={onReview}><Star className="h-4 w-4" />후기 남기기</Button>
        <Button size="lg" full variant="outline" onClick={onHome}>홈으로</Button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted">{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  );
}
