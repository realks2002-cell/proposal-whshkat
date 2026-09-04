"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { PhoneCall, Clock, Star, ArrowRight } from "lucide-react";
import { PageHead, Panel, Stat } from "@/components/demo/desk/shell";
import { Badge, Button } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { won, mmss, iso, TODAY } from "@/lib/demo/util";

const ME = "d1";

export default function DoctorHome() {
  const { bookings } = useDemo();
  const today = iso(TODAY);
  const list = bookings
    .filter((b) => b.doctorId === ME && b.date === today && b.status !== "거절")
    .sort((a, b) => a.time.localeCompare(b.time));

  const next = list.find((b) => b.status === "확정");
  const [left, setLeft] = useState(42 * 60 + 15);

  useEffect(() => {
    const id = window.setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const todayMin = list.filter((b) => b.status !== "요청").reduce((s, b) => s + b.minutes, 0);
  const revenue = list.reduce((s, b) => s + b.fee, 0);

  return (
    <>
      <PageHead title="오늘 일정" desc="2026년 8월 31일 (월)" />

      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-[18px] border border-line bg-primary p-6 text-white">
          <p className="text-[13px] font-semibold text-white/70">다음 상담까지</p>
          <p className="mt-2 text-[39px] font-bold leading-none tabular-nums tracking-tight">{mmss(left)}</p>
          {next ? (
            <>
              <div className="mt-5 rounded-[14px] bg-white/12 p-4">
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-bold">{next.patientName}</span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[12px] font-semibold">{next.type} · {next.minutes}분</span>
                  <span className="ml-auto text-[14px] font-semibold">{next.time}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/80">
                  {next.intake?.concern}
                </p>
              </div>
              <Link href="/doctor/consult" className="mt-4 inline-flex">
                <Button variant="soft" size="lg" className="bg-white text-primary hover:bg-white/90">
                  <PhoneCall className="h-4 w-4" />상담 화면 열기
                </Button>
              </Link>
            </>
          ) : (
            <p className="mt-5 text-[14px] text-white/70">확정된 다음 상담이 없습니다</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Stat label="오늘 상담" value={`${list.filter((b) => b.status !== "요청").length}건`} sub={`총 ${todayMin}분`} />
          <Stat label="승인 대기" value={`${list.filter((b) => b.status === "요청").length}건`} tone="warning" sub="예약 관리에서 처리" />
          <Stat label="오늘 상담료" value={won(revenue)} tone="success" sub="정산 예정 금액" />
          <Stat label="내 평점" value="4.9" sub="후기 214건" tone="primary" />
        </div>
      </div>

      <Panel
        title="오늘 예약"
        className="mt-4"
        right={
          <Link href="/doctor/schedule" className="press flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline">
            전체 일정 <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      >
        <ul className="divide-y divide-line">
          {list.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
              <span className="flex w-[68px] items-center gap-1.5 text-[15px] font-bold tabular-nums">
                <Clock className="h-4 w-4 text-muted" />{b.time}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-[15px] font-bold">{b.patientName}</span>
                  <span className="text-[13px] text-muted">{b.patientAge}세</span>
                  <Badge tone={b.type === "초진" ? "primary" : "neutral"}>{b.type} {b.minutes}분</Badge>
                </span>
                <span className="mt-0.5 block truncate text-[13px] text-muted">{b.intake?.concern}</span>
              </span>
              <Badge tone={b.status === "확정" ? "success" : "warning"}>{b.status === "확정" ? "확정" : "승인 대기"}</Badge>
              <span className="w-[86px] text-right text-[14px] font-semibold tabular-nums">{won(b.fee)}</span>
            </li>
          ))}
          {list.length === 0 && <li className="px-5 py-10 text-center text-[14px] text-muted">오늘 예약이 없습니다</li>}
        </ul>
      </Panel>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel title="이번 주 요약">
          <div className="space-y-3 px-5 py-4">
            {[
              { label: "완료 상담", value: 18, max: 24, tone: "bg-primary" },
              { label: "재진 전환", value: 11, max: 18, tone: "bg-success" },
              { label: "연장 결제", value: 4, max: 18, tone: "bg-warning" },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-semibold text-muted">{r.label}</span>
                  <span className="font-bold tabular-nums">{r.value}건</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-soft">
                  <div className={clsx("h-full rounded-full", r.tone)} style={{ width: `${(r.value / r.max) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="최근 후기">
          <ul className="divide-y divide-line">
            {[
              { name: "이**", rating: 5, text: "30분을 온전히 이야기한 건 처음이었어요." },
              { name: "정**", rating: 5, text: "휴직 이야기를 판단 없이 들어주셨습니다." },
              { name: "김**", rating: 4, text: "예약 시간이 정확했고 통화 품질도 좋았습니다." },
            ].map((r) => (
              <li key={r.name} className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold">{r.name}</span>
                  <span className="flex items-center gap-0.5 text-[13px] font-semibold text-warning">
                    <Star className="h-3.5 w-3.5 fill-warning" />{r.rating}.0
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
