"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { Play, Pause, Save, History, ClipboardList, Pill, Plus } from "lucide-react";
import { PageHead, Panel } from "@/components/demo/desk/shell";
import { Badge, Button, inputCls } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { mmss, korDate, iso, TODAY } from "@/lib/demo/util";

const ME = "d1";
const SPEED = 20;
const TICK = 50;

export default function ConsultPage() {
  const { bookings, updateBooking, notify } = useDemo();
  const today = iso(TODAY);

  const candidates = useMemo(
    () => bookings.filter((b) => b.doctorId === ME && b.date === today && b.status !== "거절").sort((a, b) => a.time.localeCompare(b.time)),
    [bookings, today],
  );

  const [sel, setSel] = useState<string>(candidates[0]?.id ?? "");
  const active = candidates.find((b) => b.id === sel) ?? candidates[0];

  const [running, setRunning] = useState(false);
  const [left, setLeft] = useState((active?.minutes ?? 30) * 60);
  const [memo, setMemo] = useState("");

  useEffect(() => {
    setRunning(false);
    setLeft((active?.minutes ?? 30) * 60);
    setMemo(active?.summary && active.status === "완료" ? active.summary : "");
  }, [active?.id, active?.minutes, active?.summary, active?.status]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((v) => Math.max(0, v - (SPEED * TICK) / 1000)), TICK);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && left <= 0) setRunning(false);
  }, [left, running]);

  if (!active) {
    return (
      <>
        <PageHead title="상담 진행" />
        <Panel><p className="px-5 py-16 text-center text-[14px] text-muted">오늘 진행할 상담이 없습니다</p></Panel>
      </>
    );
  }

  const prev = bookings
    .filter((b) => b.doctorId === ME && b.patientName === active.patientName && b.status === "완료" && b.id !== active.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const ratio = left / (active.minutes * 60);

  return (
    <>
      <PageHead
        title="상담 진행"
        desc={`${korDate(active.date)} · ${active.patientName}님`}
        right={
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {candidates.map((b) => (
              <button
                key={b.id}
                onClick={() => setSel(b.id)}
                className={clsx(
                  "press shrink-0 rounded-[10px] border px-3 py-2 text-[13px] font-semibold",
                  b.id === active.id ? "border-primary bg-primary text-white" : "border-line bg-surface text-muted hover:border-primary",
                )}
              >
                {b.time} {b.patientName}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_420px]">
        <div className="space-y-4">
          <Panel title="사전 문진">
            <div className="space-y-4 px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[20px] font-bold tracking-tight">{active.patientName}</span>
                <span className="text-[14px] text-muted">{active.patientAge}세</span>
                <Badge tone={active.type === "초진" ? "primary" : "neutral"}>{active.type} · {active.minutes}분</Badge>
              </div>

              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                  <ClipboardList className="h-4 w-4" />증상 체크
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {active.intake?.symptoms.map((s) => (
                    <span key={s} className="rounded-full bg-primary-soft px-3 py-1 text-[13px] font-semibold text-primary">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                  <Pill className="h-4 w-4" />복용 중인 약
                </p>
                <p className="text-[14px] font-semibold">{active.intake?.meds}</p>
              </div>

              <div>
                <p className="mb-1.5 text-[13px] font-semibold text-muted">상담받고 싶은 내용</p>
                <p className="rounded-[12px] bg-page px-4 py-3 text-[14px] leading-relaxed">{active.intake?.concern}</p>
              </div>
            </div>
          </Panel>

          {active.type === "재진" && (
            <Panel title="이전 상담 요약">
              <div className="space-y-3 px-5 py-4">
                {(prev.some((p) => p.summary)
                  ? prev.filter((p) => p.summary).map((p) => ({ date: p.date, type: p.type, text: p.summary as string }))
                  : active.summary
                    ? [{ date: active.date, type: active.type, text: active.summary }]
                    : []
                ).map((s, i) => (
                  <div key={i} className="rounded-[12px] border border-line p-3.5">
                    <p className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                      <History className="h-4 w-4 text-primary" />
                      {korDate(s.date)} · {s.type}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed">{s.text}</p>
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>

        <div className="space-y-4">
          <Panel title="상담 타이머">
            <div className="px-5 py-5">
              <p className={clsx("text-center text-[39px] font-bold leading-none tabular-nums tracking-tight", left <= 300 ? "text-warning" : "text-ink")}>
                {mmss(left)}
              </p>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-soft">
                <div
                  className={clsx("h-full rounded-full", left <= 300 ? "bg-warning" : "bg-primary")}
                  style={{ width: `${Math.max(0, ratio) * 100}%`, transition: "width 120ms linear" }}
                />
              </div>
              <div className="mt-4 flex gap-2">
                <Button full size="lg" variant={running ? "outline" : "primary"} disabled={left <= 0} onClick={() => setRunning((v) => !v)}>
                  {running ? <><Pause className="h-4 w-4" />일시정지</> : <><Play className="h-4 w-4" />상담 시작</>}
                </Button>
                <Button
                  size="lg"
                  variant="soft"
                  className="shrink-0 whitespace-nowrap px-5"
                  onClick={() => { setLeft((v) => v + 300); notify("환자 연장 결제 승인 · 5분 추가"); }}
                >
                  <Plus className="h-4 w-4" />5분
                </Button>
              </div>
              {left <= 0 && <p className="mt-3 text-center text-[13px] font-semibold text-warning">상담 시간이 종료되었습니다</p>}
            </div>
          </Panel>

          <Panel title="상담 메모">
            <div className="px-5 py-4">
              <textarea
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                rows={9}
                placeholder="주요 호소, 평가, 처치 계획을 기록합니다."
                className={clsx(inputCls, "resize-none leading-relaxed")}
              />
              <div className="mt-3 flex gap-2">
                <Button
                  full
                  disabled={memo.trim().length < 5}
                  onClick={() => { updateBooking(active.id, { summary: memo.trim(), status: "완료" }); notify("상담 메모를 저장했습니다"); }}
                >
                  <Save className="h-4 w-4" />메모 저장 · 상담 종료
                </Button>
                <Link href="/doctor/prescribe"><Button variant="outline" className="whitespace-nowrap">처방전</Button></Link>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
