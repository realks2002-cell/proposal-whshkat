"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Booking,
  PERIODS,
  PeriodKey,
  dateLabel,
  settlementRows,
  teacherById,
  won,
} from "@/lib/demo-rehab/data";
import { useDemo } from "@/lib/demo-rehab/store";
import { cn } from "@/lib/utils";
import {
  CalculatorIcon,
  CheckCircle2,
  Coins,
  Download,
  FileSpreadsheet,
  Percent,
  Sheet,
  Wallet,
} from "lucide-react";
import { Avatar, Button, Card, Empty, SectionTitle, StatusPill } from "./ui";

export function AdminView() {
  const { state } = useDemo();
  const pending = useMemo(
    () => state.bookings.filter((b) => b.status === "입금대기"),
    [state.bookings],
  );

  return (
    <div className="space-y-4">
      <AdminKpis />
      <DepositQueue pending={pending} />
      <Settlement />
    </div>
  );
}

function AdminKpis() {
  const { state } = useDemo();
  const pending = state.bookings.filter((b) => b.status === "입금대기").length;
  const confirmed = state.bookings.filter((b) => b.status === "예약확정").length;
  const rows = settlementRows(state, "2026-07");
  const payout = rows.reduce((s, r) => s + r.payout, 0);
  const commission = rows.reduce((s, r) => s + r.commission, 0);

  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      <Kpi label="입금 대기" value={`${pending}건`} tone="primary" />
      <Kpi label="진행중 예약" value={`${confirmed}건`} />
      <Kpi label="이번 달 지급액" value={won(payout)} />
      <Kpi label="이번 달 수수료 수익" value={won(commission)} tone="accent" />
    </div>
  );
}

function Kpi({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "primary" | "accent" }) {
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

function DepositQueue({ pending }: { pending: Booking[] }) {
  const { state, dispatch } = useDemo();
  return (
    <Card className="p-4">
      <SectionTitle
        icon={Wallet}
        right={<span className="text-xs font-medium text-muted tabular-nums">{pending.length}건 대기</span>}
      >
        무통장 입금 확인
      </SectionTitle>
      {pending.length === 0 ? (
        <Empty>입금 대기 중인 예약이 없습니다.</Empty>
      ) : (
        <div className="space-y-2">
          {pending.map((b) => {
            const teacher = teacherById(state, b.teacherId);
            return (
              <div
                key={b.id}
                className="flex flex-col gap-3 rounded-[5px] border border-line bg-soft/30 p-3 sm:flex-row sm:items-center"
              >
                <Avatar name={b.customerName} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-bold text-ink">{b.customerName}</span>
                    <StatusPill status={b.status} />
                  </div>
                  <div className="mt-0.5 text-xs text-muted tabular-nums">
                    {teacher?.name} · {b.program} · {dateLabel(b.date)} {b.time}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-muted">입금 예정</div>
                  <div className="text-sm font-bold text-ink tabular-nums">{won(b.price)}</div>
                </div>
                <Button
                  size="sm"
                  onClick={() => dispatch({ type: "CONFIRM_PAYMENT", bookingId: b.id })}
                  className="shrink-0"
                >
                  <CheckCircle2 className="size-4" />
                  입금 확인
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

type SheetState = "idle" | "sending" | "sent";

function Settlement() {
  const { state, dispatch } = useDemo();
  const [period, setPeriod] = useState<PeriodKey>("2026-07");
  const [sheet, setSheet] = useState<SheetState>("idle");
  const [toast, setToast] = useState<string | null>(null);

  const rows = settlementRows(state, period);
  const totals = rows.reduce(
    (a, r) => ({
      count: a.count + r.count,
      gross: a.gross + r.gross,
      commission: a.commission + r.commission,
      payout: a.payout + r.payout,
    }),
    { count: 0, gross: 0, commission: 0, payout: 0 },
  );

  useEffect(() => {
    setSheet("idle");
  }, [period, state.commissionRate, state.teachers]);

  const periodLabel = PERIODS.find((p) => p.key === period)?.label ?? "";

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const downloadCsv = () => {
    const header = ["선생님", "직함", "종목", "완료 건수", "회당 단가", "정산액", `수수료(${state.commissionRate}%)`, "지급액"];
    const body = rows.map((r) => [r.name, r.title, r.program, r.count, r.rate, r.gross, r.commission, r.payout]);
    body.push(["합계", "", "", totals.count, "", totals.gross, totals.commission, totals.payout]);
    const csv = [header, ...body].map((line) => line.join(",")).join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `정산_${periodLabel.replace(/\s/g, "")}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    flash("엑셀(CSV) 파일이 다운로드되었습니다.");
  };

  const sendToSheet = () => {
    setSheet("sending");
    setTimeout(() => {
      setSheet("sent");
      flash("구글 스프레드시트로 전송되었습니다.");
    }, 1100);
  };

  return (
    <Card className="p-4">
      <SectionTitle
        icon={CalculatorIcon}
        right={
          <div className="flex items-center gap-1.5">
            {PERIODS.map((p) => (
              <button
                key={p.key}
                onClick={() => setPeriod(p.key)}
                className={cn(
                  "rounded-[5px] border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                  period === p.key
                    ? "border-primary bg-primary text-white"
                    : "border-line text-muted hover:border-primary/40 hover:text-ink",
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        }
      >
        선생님 정산
      </SectionTitle>

      <div className="mb-4 rounded-[5px] border border-line bg-soft/30 p-3">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Percent className="size-3.5" />
            플랫폼 수수료율
          </span>
          <span className="text-lg font-bold text-primary tabular-nums">{state.commissionRate}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={30}
          step={1}
          value={state.commissionRate}
          onChange={(e) => dispatch({ type: "SET_COMMISSION", rate: Number(e.target.value) })}
          className="w-full accent-primary focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
          aria-label="플랫폼 수수료율"
        />
        <div className="mt-1 flex justify-between text-[11px] text-muted tabular-nums">
          <span>0%</span>
          <span>30%</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="px-2 py-2 text-left text-xs font-semibold text-muted">선생님</th>
              <th className="px-2 py-2 text-left text-xs font-semibold text-muted">종목</th>
              <th className="px-2 py-2 text-right text-xs font-semibold text-muted">완료 건수</th>
              <th className="px-2 py-2 text-right text-xs font-semibold text-muted">회당 단가</th>
              <th className="px-2 py-2 text-right text-xs font-semibold text-muted">정산액</th>
              <th className="px-2 py-2 text-right text-xs font-semibold text-muted">수수료</th>
              <th className="px-2 py-2 text-right text-xs font-semibold text-muted">지급액</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.teacherId} className="border-b border-line/60">
                <td className="px-2 py-2">
                  <div className="font-semibold text-ink">{r.name}</div>
                  <div className="text-xs text-muted">{r.title}</div>
                </td>
                <td className="px-2 py-2 text-muted">{r.program}</td>
                <td className="px-2 py-2 text-right font-medium text-ink tabular-nums">{r.count}</td>
                <td className="px-2 py-2 text-right">
                  <div className="inline-flex items-center gap-1">
                    <input
                      type="number"
                      step={1000}
                      min={0}
                      value={r.rate}
                      onChange={(e) =>
                        dispatch({
                          type: "SET_TEACHER_RATE",
                          teacherId: r.teacherId,
                          price: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className="w-24 rounded-[5px] border border-line bg-surface px-2 py-1 text-right text-sm text-ink tabular-nums transition-colors duration-150 hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      aria-label={`${r.name} 단가`}
                    />
                    <span className="text-xs text-muted">원</span>
                  </div>
                </td>
                <td className="px-2 py-2 text-right font-medium text-ink tabular-nums">{r.gross.toLocaleString("ko-KR")}</td>
                <td className="px-2 py-2 text-right text-red-600 tabular-nums">
                  {r.commission > 0 ? `−${r.commission.toLocaleString("ko-KR")}` : "0"}
                </td>
                <td className="px-2 py-2 text-right text-base font-bold text-primary tabular-nums">
                  {r.payout.toLocaleString("ko-KR")}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-line bg-soft/40">
              <td className="px-2 py-2.5 font-bold text-ink" colSpan={2}>
                합계 · {periodLabel}
              </td>
              <td className="px-2 py-2.5 text-right font-bold text-ink tabular-nums">{totals.count}</td>
              <td className="px-2 py-2.5" />
              <td className="px-2 py-2.5 text-right font-bold text-ink tabular-nums">{totals.gross.toLocaleString("ko-KR")}</td>
              <td className="px-2 py-2.5 text-right font-bold text-red-600 tabular-nums">
                −{totals.commission.toLocaleString("ko-KR")}
              </td>
              <td className="px-2 py-2.5 text-right text-base font-bold text-primary tabular-nums">
                {totals.payout.toLocaleString("ko-KR")}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-muted">
          <Coins className="size-4 text-accent" />
          {periodLabel} 기준 · 완료 수업 {totals.count}건 · 총 지급 {won(totals.payout)}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="md" onClick={downloadCsv}>
            <Download className="size-4" />
            엑셀 다운로드
          </Button>
          <Button
            variant={sheet === "sent" ? "accent" : "primary"}
            size="md"
            onClick={sendToSheet}
            disabled={sheet === "sending"}
          >
            {sheet === "sending" ? (
              <>
                <FileSpreadsheet className="size-4 animate-pulse" />
                전송 중…
              </>
            ) : sheet === "sent" ? (
              <>
                <CheckCircle2 className="size-4" />
                전송 완료
              </>
            ) : (
              <>
                <Sheet className="size-4" />
                구글 스프레드시트로 전송
              </>
            )}
          </Button>
        </div>
      </div>

      {toast ? (
        <div
          role="status"
          className="pointer-events-none fixed inset-x-0 bottom-6 z-50 mx-auto flex w-fit items-center gap-2 rounded-[5px] bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
        >
          <CheckCircle2 className="size-4 text-emerald-400" />
          {toast}
        </div>
      ) : null}
    </Card>
  );
}
