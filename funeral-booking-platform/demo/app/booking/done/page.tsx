"use client";

import Link from "next/link";
import { Calculator, Check, ScrollText } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Button, Card, Divider } from "@/components/demo/ui";
import { hallById } from "@/lib/demo/data";
import { labelFromKey, won } from "@/lib/demo/format";
import { useDemo } from "@/lib/demo/store";

export default function BookingDonePage() {
  const { ready, bookings } = useDemo();
  const booking = bookings[0];

  if (!ready) {
    return (
      <Page title="예약 완료">
        <Card className="h-[240px] animate-pulse bg-surface-soft/60" />
      </Page>
    );
  }

  if (!booking) {
    return (
      <Page title="예약 완료">
        <Card className="px-6 py-16 text-center">
          <p className="text-[15px] text-ink-soft">완료된 예약이 없습니다.</p>
          <Link href="/" className="mt-4 inline-block text-[14px] font-semibold text-primary">
            빈소 찾아보기
          </Link>
        </Card>
      </Page>
    );
  }

  const hall = hallById(booking.hallId);

  return (
    <Page title="예약 완료">
      <div className="fade-up py-8 text-center">
        <span className="mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-full bg-ok-soft">
          <Check size={32} className="text-ok" strokeWidth={2.4} />
        </span>
        <h2 className="mt-5 text-[22px] font-semibold">예약이 확정되었습니다</h2>
        <p className="num mt-2 text-[14px] text-muted">예약번호 {booking.no}</p>
      </div>

      <Card className="p-5 sm:p-6">
        <dl className="space-y-3 text-[14px]">
          <Row label="장례식장" value={booking.hallName} />
          <Row label="빈소" value={booking.roomName} />
          <Row label="입실" value={`${labelFromKey(booking.startKey)} · ${booking.days}일장`} />
          {hall && <Row label="주소" value={hall.address} />}
          {hall && <Row label="대표번호" value={hall.phone} num />}
        </dl>
        <Divider className="my-4" />
        <dl className="space-y-3 text-[14px]">
          <Row label="신청자" value={`${booking.applicant} (${booking.relation})`} />
          <Row label="연락처" value={booking.phone} num />
          <Row label="고인" value={`고 ${booking.deceased}`} />
        </dl>
        <Divider className="my-4" />
        <dl className="space-y-3 text-[14px]">
          <Row label="결제 수단" value={booking.method} />
          <Row label={booking.payType === "deposit" ? "결제 완료 (예약금)" : "결제 완료 (전액)"} value={won(booking.paid)} num strong />
          {booking.payType === "deposit" && <Row label="현장 정산 예정" value={won(booking.total - booking.paid)} num />}
        </dl>
      </Card>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link href="/estimate">
          <Card className="flex h-full items-center gap-4 p-5 transition-colors duration-150 hover:border-line-strong">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-accent-soft">
              <Calculator size={20} className="text-accent" />
            </span>
            <span>
              <span className="block text-[15px] font-semibold">장례용품 견적</span>
              <span className="block text-[13px] text-muted">관·수의·제단 구성</span>
            </span>
          </Card>
        </Link>
        <Link href="/obituary">
          <Card className="flex h-full items-center gap-4 p-5 transition-colors duration-150 hover:border-line-strong">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-accent-soft">
              <ScrollText size={20} className="text-accent" />
            </span>
            <span>
              <span className="block text-[15px] font-semibold">부고장 작성</span>
              <span className="block text-[13px] text-muted">카카오톡으로 전하기</span>
            </span>
          </Card>
        </Link>
      </div>

      <Link href="/" className="mt-6 block">
        <Button variant="outline" size="lg" className="w-full">
          홈으로
        </Button>
      </Link>
    </Page>
  );
}

function Row({ label, value, num, strong }: { label: string; value: string; num?: boolean; strong?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className={`${num ? "num " : ""}${strong ? "font-semibold " : "font-medium "}text-right`}>{value}</dd>
    </div>
  );
}
