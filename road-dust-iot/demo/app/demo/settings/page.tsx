"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Database,
  Loader2,
  Server,
  Stethoscope,
  Timer,
  X,
} from "lucide-react";
import {
  Btn,
  Field,
  Panel,
  Pill,
  Switch,
  PageHead,
  inputCls,
} from "@/components/demo/ui";
import { useStore } from "@/lib/demo/store";
import {
  PERIODS,
  capacityOf,
  deviceById,
  fmtBytes,
  fmtNum,
} from "@/lib/demo/data";
import { cn } from "@/lib/utils";

const CHECKS = [
  { id: "uart", name: "PMS7003 UART 포트", detail: "/dev/ttyAMA0 · 9600bps" },
  { id: "fan", name: "PMS7003 팬·레이저 구동", detail: "예열 30초 후 안정화" },
  { id: "i2c", name: "BME280 I2C 응답", detail: "주소 0x76 · chip id 0x60" },
  { id: "net", name: "수집 서버 연결", detail: "TLS 핸드셰이크 · RTT 측정" },
  { id: "buf", name: "로컬 버퍼 무결성", detail: "SQLite WAL · 보관 큐 검사" },
];

type CheckState = "idle" | "running" | "ok" | "fail";

export default function SettingsPage() {
  const { periodSec, settings, deviceId, set, setSettings, ready } = useStore();
  const dev = deviceById(deviceId);

  const [draftPeriod, setDraftPeriod] = useState(periodSec);
  const [draft, setDraft] = useState(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (ready) {
      setDraftPeriod(periodSec);
      setDraft(settings);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const cap = capacityOf(draftPeriod);
  const current = capacityOf(periodSec);
  const dirty =
    draftPeriod !== periodSec ||
    JSON.stringify(draft) !== JSON.stringify(settings);

  const [states, setStates] = useState<Record<string, CheckState>>({});
  const [rtt, setRtt] = useState<number | null>(null);
  const running = useRef(false);

  function runDiagnostics() {
    if (running.current) return;
    running.current = true;
    setStates({});
    setRtt(null);
    CHECKS.forEach((c, i) => {
      setTimeout(() => {
        setStates((s) => ({ ...s, [c.id]: "running" }));
      }, i * 620);
      setTimeout(() => {
        setStates((s) => ({ ...s, [c.id]: "ok" }));
        if (c.id === "net") setRtt(38 + (Date.now() % 17));
        if (i === CHECKS.length - 1) running.current = false;
      }, i * 620 + 460);
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHead
        title="장치 설정"
        right={
          <>
            {saved && !dirty ? (
              <Pill tone="good">
                <Check size={11} strokeWidth={3} />
                저장됨
              </Pill>
            ) : null}
            <Btn
              variant="ghost"
              disabled={!dirty}
              onClick={() => {
                setDraftPeriod(periodSec);
                setDraft(settings);
              }}
            >
              되돌리기
            </Btn>
            <Btn
              variant="dark"
              disabled={!dirty}
              onClick={() => {
                set({ periodSec: draftPeriod });
                setSettings(draft);
                setSaved(true);
              }}
            >
              설정 저장
            </Btn>
          </>
        }
      >
        <span className="pb-[3px] text-[12px] text-muted">
          {dev.id} · {dev.name}
        </span>
      </PageHead>

      <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-[1.15fr_1fr]">
        <Panel
          title="측정 주기"
          sub="장치가 센서를 읽고 서버로 전송하는 간격"
          icon={<Timer size={15} strokeWidth={2.2} />}
          bodyClass="p-4"
        >
          <div className="grid grid-cols-5 gap-1 rounded-[6px] bg-soft p-[3px]">
            {PERIODS.map((p) => (
              <button
                key={p.sec}
                type="button"
                onClick={() => setDraftPeriod(p.sec)}
                className={cn(
                  "rounded-[5px] py-[7px] text-[12px] font-semibold transition-colors duration-150",
                  draftPeriod === p.sec
                    ? "bg-surface text-primary shadow-[0_1px_2px_rgba(11,28,48,0.08)]"
                    : "text-muted hover:text-ink"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              {
                k: "하루 예상 수집",
                v: fmtNum(cap.perDay),
                u: "행",
                prev: current.perDay,
                cur: cap.perDay,
              },
              {
                k: "1년 예상 행 수",
                v: fmtNum(cap.perYear),
                u: "행",
                prev: current.perYear,
                cur: cap.perYear,
              },
              {
                k: "1년 예상 용량",
                v: fmtBytes(cap.bytes),
                u: "",
                prev: current.bytes,
                cur: cap.bytes,
              },
            ].map((c) => (
              <div
                key={c.k}
                className={cn(
                  "rounded-[6px] border px-3 py-2.5 transition-colors duration-200",
                  c.cur !== c.prev
                    ? "border-primary-line bg-primary-soft"
                    : "border-line bg-surface"
                )}
              >
                <p className="sec-label">{c.k}</p>
                <p className="tnum mt-1 text-[22px] font-bold leading-none text-ink">
                  {c.v}
                  {c.u ? (
                    <span className="ml-1 text-[11.5px] font-medium text-muted">
                      {c.u}
                    </span>
                  ) : null}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-[6px] border border-line px-3 py-2.5">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="text-muted">
                장치 1대 · 5개 항목 · 1행 {fmtNum(120)} bytes 기준
              </span>
              <span className="tnum font-semibold text-ink">
                장치 4대 = {fmtBytes(cap.bytes * 4)} / 년
              </span>
            </div>
            <div className="mt-2 h-[6px] w-full overflow-hidden rounded-full bg-soft-2">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-300"
                style={{
                  width: `${Math.min(100, (cap.perDay / 8640) * 100)}%`,
                }}
              />
            </div>
          </div>
        </Panel>

        <Panel
          title="전송·보관"
          sub="수집 서버 연결과 장치 내 임시 보관 정책"
          icon={<Server size={15} strokeWidth={2.2} />}
          bodyClass="p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="수집 서버 주소" className="sm:col-span-2">
              <input
                className={inputCls}
                value={draft.serverUrl}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, serverUrl: e.target.value }))
                }
              />
            </Field>
            <Field label="수집 엔드포인트">
              <input
                className={inputCls}
                value={draft.ingestPath}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, ingestPath: e.target.value }))
                }
              />
            </Field>
            <Field label="장치 식별자">
              <input
                className={inputCls}
                value={draft.deviceUid}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, deviceUid: e.target.value }))
                }
              />
            </Field>
            <Field label="재전송 재시도 간격" hint="연결 실패 시 재시도 주기">
              <select
                className={inputCls}
                value={draft.retrySec}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, retrySec: Number(e.target.value) }))
                }
              >
                {[10, 30, 60, 300].map((s) => (
                  <option key={s} value={s}>
                    {s < 60 ? `${s}초` : `${s / 60}분`}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              label="장치 내 보관 한도"
              hint={`최대 ${fmtNum(
                Math.floor((draft.bufferHours * 3600) / draftPeriod)
              )}행 버퍼`}
            >
              <select
                className={inputCls}
                value={draft.bufferHours}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    bufferHours: Number(e.target.value),
                  }))
                }
              >
                {[24, 72, 168, 720].map((h) => (
                  <option key={h} value={h}>
                    {h < 168 ? `${h}시간` : `${h / 24}일`}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-[6px] border border-line bg-soft px-3 py-2.5">
            <Database size={15} className="text-primary" strokeWidth={2.2} />
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-ink">TLS 전송 암호화</p>
              <p className="text-[11px] text-muted">HTTPS · 장치 인증서 기반</p>
            </div>
            <span className="ml-auto">
              <Switch
                checked={draft.tlsOn}
                label="TLS 전송 암호화"
                onChange={(v) => setDraft((d) => ({ ...d, tlsOn: v }))}
              />
            </span>
          </div>
        </Panel>
      </div>

      <Panel
        title="센서 자가진단"
        sub={`${dev.id} 장치의 센서·통신·버퍼 상태를 순차 점검`}
        icon={<Stethoscope size={15} strokeWidth={2.2} />}
        bodyClass="p-4"
        action={
          <Btn variant="primary" onClick={runDiagnostics}>
            <Stethoscope size={14} strokeWidth={2.2} />
            자가진단 실행
          </Btn>
        }
      >
        <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          {CHECKS.map((c) => {
            const st = states[c.id] ?? "idle";
            return (
              <li
                key={c.id}
                className={cn(
                  "flex items-center gap-3 rounded-[6px] border px-3 py-2.5 transition-colors duration-200",
                  st === "ok"
                    ? "border-success/25 bg-success-soft"
                    : st === "fail"
                    ? "border-danger/25 bg-danger-soft"
                    : st === "running"
                    ? "border-primary-line bg-primary-soft"
                    : "border-line bg-surface"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                    st === "ok"
                      ? "border-success bg-success text-white"
                      : st === "fail"
                      ? "border-danger bg-danger text-white"
                      : st === "running"
                      ? "border-primary text-primary"
                      : "border-line-strong text-muted"
                  )}
                >
                  {st === "ok" ? (
                    <Check size={14} strokeWidth={3} className="pop-in" />
                  ) : st === "fail" ? (
                    <X size={14} strokeWidth={3} />
                  ) : st === "running" ? (
                    <Loader2 size={14} strokeWidth={2.4} className="animate-spin" />
                  ) : (
                    <span className="h-[6px] w-[6px] rounded-full bg-line-strong" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold text-ink">
                    {c.name}
                  </p>
                  <p className="truncate text-[11px] text-muted">{c.detail}</p>
                </div>
                <span
                  className={cn(
                    "tnum shrink-0 text-[11.5px] font-semibold",
                    st === "ok"
                      ? "text-success"
                      : st === "running"
                      ? "text-primary"
                      : "text-muted"
                  )}
                >
                  {st === "ok"
                    ? c.id === "net" && rtt
                      ? `정상 ${rtt}ms`
                      : "정상"
                    : st === "running"
                    ? "검사 중"
                    : st === "fail"
                    ? "실패"
                    : "대기"}
                </span>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
