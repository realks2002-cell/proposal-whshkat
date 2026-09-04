"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Badge, Card } from "@/components/demo/ui";
import { labelFromKey, won } from "@/lib/demo/format";
import { useDemo } from "@/lib/demo/store";

export default function BookingsPage() {
  const { ready, bookings } = useDemo();

  return (
    <Page title="내 예약">
      <h2 className="mb-5 text-[22px] font-semibold">예약 내역</h2>

      {!ready ? (
        <div className="space-y-3">
          {[0, 1].map((i) => (
            <Card key={i} className="h-[150px] animate-pulse bg-surface-soft/60" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <Card className="px-6 py-16 text-center">
          <p className="text-[15px] text-ink-soft">예약 내역이 없습니다.</p>
          <Link href="/" className="mt-4 inline-block text-[14px] font-semibold text-primary">
            빈소 찾아보기
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <Card key={b.no} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-[17px] font-semibold">{b.hallName}</h3>
                  <p className="num mt-1 text-[13px] text-muted">예약번호 {b.no}</p>
                </div>
                <Badge tone="ok">예약 확정</Badge>
              </div>

              <dl className="mt-4 space-y-2 border-t border-line pt-4 text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">빈소</dt>
                  <dd className="font-medium">{b.roomName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">입실</dt>
                  <dd className="font-medium">
                    {labelFromKey(b.startKey)} · {b.days}일장
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">고인</dt>
                  <dd className="font-medium">고 {b.deceased}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">{b.payType === "deposit" ? "예약금 결제" : "전액 결제"}</dt>
                  <dd className="num font-semibold">{won(b.paid)}</dd>
                </div>
              </dl>

              <Link
                href="/obituary"
                className="mt-4 flex items-center justify-end gap-0.5 text-[13px] font-semibold text-primary"
              >
                부고장 작성 <ChevronRight size={15} />
              </Link>
            </Card>
          ))}
        </div>
      )}
    </Page>
  );
}
