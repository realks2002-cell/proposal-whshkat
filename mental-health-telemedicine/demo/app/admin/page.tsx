"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { PageHead, Panel, Stat } from "@/components/demo/desk/shell";
import { Badge } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { KPI_TREND, ALL_CONSULTS } from "@/lib/demo/data";
import { won } from "@/lib/demo/util";

type Metric = "complete" | "ontime" | "revisit" | "rating";

const METRICS: { k: Metric; label: string; unit: string; max: number; color: string }[] = [
  { k: "complete", label: "예약 완결률", unit: "%", max: 100, color: "bg-primary" },
  { k: "ontime", label: "상담 정시 연결률", unit: "%", max: 100, color: "bg-accent" },
  { k: "revisit", label: "재진 전환율", unit: "%", max: 100, color: "bg-success" },
  { k: "rating", label: "평균 평점", unit: "", max: 5, color: "bg-warning" },
];

export default function AdminHome() {
  const { applicants, reviews, payments } = useDemo();
  const [metric, setMetric] = useState<Metric>("revisit");
  const m = METRICS.find((x) => x.k === metric)!;
  const last = KPI_TREND[KPI_TREND.length - 1];

  const pending = applicants.filter((a) => a.status === "대기").length;
  const hidden = reviews.filter((r) => !r.visible).length;
  const gross = payments.reduce((s, p) => s + p.amount, 0);

  return (
    <>
      <PageHead title="대시보드" desc="2026년 8월 기준" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="예약 완결률" value={`${last.complete}%`} sub="예약 대비 상담 완료" />
        <Stat label="상담 정시 연결률" value={`${last.ontime}%`} sub="예약 시각 ±2분 이내 연결" tone="success" />
        <Stat label="재진 전환율" value={`${last.revisit}%`} sub="초진 후 30일 내 재진" tone="warning" />
        <Stat label="평균 평점" value={last.rating.toFixed(1)} sub={`누적 후기 ${reviews.length + 1042}건`} tone="primary" />
      </div>

      <Panel
        title="기간별 추이"
        className="mt-4"
        right={
          <div className="flex flex-wrap gap-1">
            {METRICS.map((x) => (
              <button
                key={x.k}
                onClick={() => setMetric(x.k)}
                className={clsx(
                  "press rounded-full px-3 py-1.5 text-[13px] font-semibold",
                  metric === x.k ? "bg-primary text-white" : "bg-page text-muted hover:text-ink",
                )}
              >
                {x.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="px-5 py-6">
          <div className="flex h-[220px] items-stretch gap-3">
            {KPI_TREND.map((row) => {
              const v = row[metric];
              const h = (v / m.max) * 100;
              return (
                <div key={row.label} className="flex flex-1 flex-col items-center justify-end gap-2">
                  <div className="flex min-h-0 w-full flex-1 items-end">
                    <div
                      className={clsx("flex w-full items-start justify-center rounded-t-[8px] pt-2", m.color)}
                      style={{ height: `${h}%`, transition: "height 300ms cubic-bezier(.22,1,.36,1)" }}
                    >
                      <span className="text-[13px] font-bold tabular-nums text-white">
                        {metric === "rating" ? v.toFixed(1) : `${v}${m.unit}`}
                      </span>
                    </div>
                  </div>
                  <span className="text-[13px] font-semibold text-muted">{row.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Stat label="의사 가입 승인 대기" value={`${pending}건`} tone="warning" sub="의사 회원 관리에서 처리" />
        <Stat label="비노출 처리 후기" value={`${hidden}건`} tone="danger" sub="신고 · 운영정책 위반" />
        <Stat label="결제 순액" value={won(gross)} tone="success" sub="취소 · 환불 반영" />
      </div>

      <Panel title="최근 상담" className="mt-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <Th>일시</Th><Th>환자</Th><Th>담당 의사</Th><Th>유형</Th><Th>상담 시간</Th><Th>상태</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {ALL_CONSULTS.slice(0, 6).map((c) => (
                <tr key={c.id} className="hover:bg-page">
                  <Td className="tabular-nums">{c.at}</Td>
                  <Td className="font-semibold">{c.patient}</Td>
                  <Td>{c.doctor}</Td>
                  <Td>{c.type}</Td>
                  <Td className="tabular-nums">{c.minutes > 0 ? `${c.minutes}분` : "-"}</Td>
                  <Td>
                    <Badge tone={c.state === "완료" ? "success" : c.state === "예정" ? "primary" : c.state === "취소" ? "neutral" : "danger"}>
                      {c.state}
                    </Badge>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-3 font-semibold">{children}</th>;
}
function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={clsx("px-5 py-3", className)}>{children}</td>;
}
