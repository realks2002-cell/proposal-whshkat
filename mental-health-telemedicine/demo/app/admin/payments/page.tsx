"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { PageHead, Panel, Stat } from "@/components/demo/desk/shell";
import { Badge } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { SETTLEMENT } from "@/lib/demo/data";
import { won } from "@/lib/demo/util";

type Kind = "전체" | "결제" | "연장 결제" | "취소" | "환불";

export default function AdminPayments() {
  const { payments } = useDemo();
  const [kind, setKind] = useState<Kind>("전체");

  const list = payments.filter((p) => kind === "전체" || p.kind === kind);
  const paid = payments.filter((p) => p.amount > 0).reduce((s, p) => s + p.amount, 0);
  const refunded = payments.filter((p) => p.amount < 0).reduce((s, p) => s + p.amount, 0);
  const extendCount = payments.filter((p) => p.kind === "연장 결제").length;

  const totalGross = SETTLEMENT.reduce((s, r) => s + r.gross, 0);
  const totalFee = SETTLEMENT.reduce((s, r) => s + Math.round(r.gross * r.rate), 0);

  return (
    <>
      <PageHead title="결제 · 정산" desc="2026년 8월" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="결제 총액" value={won(paid)} sub={`${payments.filter((p) => p.amount > 0).length}건`} />
        <Stat label="취소 · 환불" value={won(refunded)} tone="danger" sub={`${payments.filter((p) => p.amount < 0).length}건`} />
        <Stat label="연장 결제" value={`${extendCount}건`} tone="warning" sub="상담 중 5분 연장" />
        <Stat label="플랫폼 수수료" value={won(totalFee)} tone="success" sub={`거래액 ${won(totalGross)}`} />
      </div>

      <Panel
        title="결제 내역"
        className="mt-4"
        right={
          <div className="flex flex-wrap gap-1">
            {(["전체", "결제", "연장 결제", "취소", "환불"] as Kind[]).map((k) => (
              <button
                key={k}
                onClick={() => setKind(k)}
                className={clsx(
                  "press rounded-full px-3 py-1.5 text-[13px] font-semibold",
                  kind === k ? "bg-primary text-white" : "bg-page text-muted hover:text-ink",
                )}
              >
                {k}
              </button>
            ))}
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="px-5 py-3 font-semibold">일시</th>
                <th className="px-5 py-3 font-semibold">환자</th>
                <th className="px-5 py-3 font-semibold">담당 의사</th>
                <th className="px-5 py-3 font-semibold">구분</th>
                <th className="px-5 py-3 font-semibold">결제 수단</th>
                <th className="px-5 py-3 text-right font-semibold">금액</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {list.map((p) => (
                <tr key={p.id} className="hover:bg-page">
                  <td className="px-5 py-3 tabular-nums">{p.at}</td>
                  <td className="px-5 py-3 font-semibold">{p.patientName}</td>
                  <td className="px-5 py-3">{p.doctorName}</td>
                  <td className="px-5 py-3">
                    <Badge tone={p.kind === "결제" ? "primary" : p.kind === "연장 결제" ? "warning" : "danger"}>{p.kind}</Badge>
                  </td>
                  <td className="px-5 py-3 text-muted">{p.method}</td>
                  <td className={clsx("px-5 py-3 text-right font-bold tabular-nums", p.amount < 0 && "text-danger")}>{won(p.amount)}</td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-14 text-center text-[14px] text-muted">해당 구분의 내역이 없습니다</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="의사별 정산" className="mt-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="px-5 py-3 font-semibold">의사</th>
                <th className="px-5 py-3 font-semibold">의료기관</th>
                <th className="px-5 py-3 text-right font-semibold">상담 건수</th>
                <th className="px-5 py-3 text-right font-semibold">상담료 합계</th>
                <th className="px-5 py-3 text-right font-semibold">수수료</th>
                <th className="px-5 py-3 text-right font-semibold">지급액</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {SETTLEMENT.map((r) => {
                const fee = Math.round(r.gross * r.rate);
                return (
                  <tr key={r.doctorName} className="hover:bg-page">
                    <td className="px-5 py-3 font-semibold">{r.doctorName}</td>
                    <td className="px-5 py-3 text-muted">{r.hospital}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{r.count}건</td>
                    <td className="px-5 py-3 text-right tabular-nums">{won(r.gross)}</td>
                    <td className="px-5 py-3 text-right tabular-nums text-muted">{won(fee)} ({Math.round(r.rate * 100)}%)</td>
                    <td className="px-5 py-3 text-right font-bold tabular-nums">{won(r.gross - fee)}</td>
                  </tr>
                );
              })}
              <tr className="bg-page font-bold">
                <td className="px-5 py-3" colSpan={2}>합계</td>
                <td className="px-5 py-3 text-right tabular-nums">{SETTLEMENT.reduce((s, r) => s + r.count, 0)}건</td>
                <td className="px-5 py-3 text-right tabular-nums">{won(totalGross)}</td>
                <td className="px-5 py-3 text-right tabular-nums">{won(totalFee)}</td>
                <td className="px-5 py-3 text-right tabular-nums">{won(totalGross - totalFee)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
