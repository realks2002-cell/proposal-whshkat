"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, Pause, X } from "lucide-react";
import {
  EXERCISES, PLANK_ALIGN_MIN, formatClock, initialRepState, stepRep,
  type RepState,
} from "@/lib/engine";
import {
  angleVertex, buildSkeleton, trackedAngle, type ExerciseId, type Pt, type Skeleton,
} from "@/lib/pose";
import SkeletonOverlay from "./SkeletonOverlay";
import { StatusBar } from "@/components/PhoneFrame";

export type SessionResult = {
  exercise: ExerciseId;
  value: number;
  durationSec: number;
  errors: number;
};

type Frame = {
  skeleton: Skeleton;
  vertex: Pt;
  angle: number;
  reps: number;
  errors: number;
  status: string;
  engaged: boolean;
  aligned: boolean;
  heldSec: number;
  elapsedSec: number;
  alert: string | null;
};

const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, t: number) => a + (b - a) * smooth(Math.min(1, Math.max(0, t)));

/** 플랭크 시뮬레이션: 주기적으로 허리가 내려가 정렬이 무너진다 */
function plankSag(t: number): number {
  if (t < 0.5) return 0.04;
  if (t < 0.62) return mix(0.04, 0.52, (t - 0.5) / 0.12);
  if (t < 0.78) return 0.52;
  if (t < 0.9) return mix(0.52, 0.04, (t - 0.78) / 0.12);
  return 0.04;
}

export default function WorkoutScreen({
  exercise,
  onFinish,
  onExit,
}: {
  exercise: ExerciseId;
  onFinish: (r: SessionResult) => void;
  onExit: () => void;
}) {
  const cfg = EXERCISES[exercise];
  const isTime = cfg.unit === "time";

  const build = useCallback(() => {
    const s = buildSkeleton(exercise, 0);
    return {
      skeleton: s,
      vertex: angleVertex(exercise, s),
      angle: trackedAngle(exercise, s),
      reps: 0,
      errors: 0,
      status: cfg.awayLabel,
      engaged: false,
      aligned: true,
      heldSec: 0,
      elapsedSec: 0,
      alert: null,
    } satisfies Frame;
  }, [exercise, cfg.awayLabel]);

  const [frame, setFrame] = useState<Frame>(build);

  const phase = useRef(0);
  const last = useRef(0);
  const started = useRef(0);
  const rep = useRef<RepState>(initialRepState(0));
  const held = useRef(0);
  const prevAngle = useRef(180);
  const alertUntil = useRef(0);
  const alertText = useRef<string | null>(null);
  const done = useRef(false);

  useEffect(() => {
    let raf = 0;
    done.current = false;
    phase.current = 0;
    held.current = 0;
    alertUntil.current = 0;
    alertText.current = null;

    const tick = (ts: number) => {
      if (!started.current) {
        started.current = ts;
        last.current = ts;
        rep.current = initialRepState(ts);
      }
      const dt = Math.min(64, ts - last.current);
      last.current = ts;

      // 7회차 진입 시 동작 속도가 빨라져 과속 판정 조건에 들어간다
      const speed = !isTime && rep.current.reps === 6 ? 0.34 : 1;
      phase.current = (phase.current + dt / (cfg.cycleMs * speed)) % 1;

      const d = isTime
        ? plankSag(phase.current)
        : cfg.depthMax * ((1 - Math.cos(2 * Math.PI * phase.current)) / 2);

      const skeleton = buildSkeleton(exercise, d);
      const angle = trackedAngle(exercise, skeleton);

      let aligned = true;
      if (isTime) {
        aligned = angle >= PLANK_ALIGN_MIN;
        if (aligned) held.current += dt / 1000;
        alertText.current = aligned ? null : "허리가 내려갔습니다 — 몸을 일자로 유지하세요";
      } else {
        const res = stepRep(rep.current, angle, cfg, ts);
        rep.current = res.state;
        if (res.event === "fast") {
          alertText.current = "너무 빠릅니다 — 천천히 내려오세요";
          alertUntil.current = ts + 2200;
        }
      }

      if (alertText.current && ts > alertUntil.current && !isTime) alertText.current = null;

      const goingToward =
        cfg.mode === "flex" ? angle < prevAngle.current : angle > prevAngle.current;
      prevAngle.current = angle;

      const status = isTime
        ? aligned ? "정렬 유지 — 측정 중" : "정렬이 무너졌습니다 — 측정 정지"
        : rep.current.phase === "engaged"
          ? "좋습니다"
          : goingToward ? cfg.towardLabel : cfg.awayLabel;

      setFrame({
        skeleton,
        vertex: angleVertex(exercise, skeleton),
        angle,
        reps: rep.current.reps,
        errors: rep.current.errors,
        status,
        engaged: rep.current.phase === "engaged",
        aligned,
        heldSec: held.current,
        elapsedSec: (ts - started.current) / 1000,
        alert: alertText.current,
      });

      const complete = isTime
        ? held.current >= cfg.sessionTarget
        : rep.current.reps >= cfg.sessionTarget;

      if (complete && !done.current) {
        done.current = true;
        onFinish({
          exercise,
          value: isTime ? Math.round(held.current) : rep.current.reps,
          durationSec: Math.round((ts - started.current) / 1000),
          errors: rep.current.errors,
        });
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      started.current = 0;
    };
  }, [exercise, cfg, isTime, onFinish]);

  const gaugePct = Math.min(
    100,
    Math.max(0, ((frame.angle - cfg.gaugeMin) / (cfg.gaugeMax - cfg.gaugeMin)) * 100),
  );
  const progressPct = isTime
    ? Math.min(100, (frame.heldSec / cfg.sessionTarget) * 100)
    : Math.min(100, (frame.reps / cfg.sessionTarget) * 100);

  return (
    <div
      className="relative flex h-full flex-col"
      style={{
        background:
          "radial-gradient(120% 70% at 50% 26%, var(--c-surface2) 0%, var(--c-bg) 68%)",
      }}
    >
      <div className="relative z-10 flex h-full flex-col">
        <StatusBar />

        <header className="flex items-start justify-between px-6 pb-2 pt-1">
          <div>
            <p className="text-[20px] font-bold tracking-tight text-ink">{cfg.name}</p>
            <p className="mt-0.5 text-[12px] text-muted">주간 미션 · 1주차</p>
          </div>
          <button
            type="button"
            onClick={onExit}
            aria-label="운동 종료"
            className="flex h-[34px] w-[34px] items-center justify-center rounded-token border border-line bg-surface/70 text-muted transition-colors duration-150 hover:text-ink"
          >
            <X size={17} strokeWidth={2.2} />
          </button>
        </header>

        <div className="relative flex-1">
          <SkeletonOverlay
            exercise={exercise}
            skeleton={frame.skeleton}
            vertex={frame.vertex}
            active={frame.engaged || frame.aligned}
          />

          <div className="absolute left-6 top-6">
            {isTime ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-[61px] font-bold leading-none tabular-nums tracking-tight transition-opacity duration-150 ${
                      frame.aligned ? "text-accent" : "text-muted"
                    }`}
                  >
                    {formatClock(frame.heldSec)}
                  </span>
                  {!frame.aligned && (
                    <span className="flex items-center gap-1 rounded-token bg-surface px-2 py-1 text-[12px] font-semibold text-warn">
                      <Pause size={11} strokeWidth={2.6} />
                      정지
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[14px] font-medium text-muted tabular-nums">
                  목표 {formatClock(cfg.sessionTarget)}
                </p>
              </>
            ) : (
              <>
                <span
                  key={frame.reps}
                  className="anim-fade-up block text-[61px] font-bold leading-none tabular-nums tracking-tight text-accent"
                >
                  {frame.reps}
                </span>
                <p className="mt-2 text-[14px] font-medium text-muted tabular-nums">
                  {frame.reps} / {cfg.sessionTarget}회
                </p>
              </>
            )}
          </div>

          <div className="absolute right-6 top-6 flex flex-col items-end gap-2">
            <span className="text-[12px] font-medium text-muted">{cfg.jointLabel}</span>
            <div className="flex items-center gap-2">
              <div className="flex h-[128px] w-[8px] flex-col-reverse overflow-hidden rounded-token bg-surface">
                <div
                  className="w-full rounded-token bg-accent transition-[height] duration-100 ease-out"
                  style={{ height: `${gaugePct}%` }}
                />
              </div>
              <span className="w-[52px] text-right text-[25px] font-bold tabular-nums tracking-tight text-ink">
                {Math.round(frame.angle)}°
              </span>
            </div>
            <span className="text-[12px] tabular-nums text-muted">
              기준 {isTime ? `${PLANK_ALIGN_MIN}° 이상` : `${cfg.engage}°`}
            </span>
          </div>
        </div>

        <footer className="px-6 pb-7">
          {frame.alert && (
            <div className="anim-fade-up mb-3 flex items-center gap-2 rounded-token border border-danger bg-surface px-3 py-2.5">
              <AlertTriangle size={15} strokeWidth={2.2} className="shrink-0 text-danger" />
              <span className="text-[12px] font-semibold text-danger">{frame.alert}</span>
            </div>
          )}

          <div className="rounded-token border border-line bg-surface/85 p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <span
                className={`text-[16px] font-semibold ${
                  frame.engaged || (isTime && frame.aligned) ? "text-accent" : "text-ink"
                }`}
              >
                {frame.status}
              </span>
              <span className="text-[12px] tabular-nums text-muted">
                {formatClock(frame.elapsedSec)}
              </span>
            </div>
            <div className="mt-3 h-[6px] overflow-hidden rounded-token bg-surface2">
              <div
                className="h-full rounded-token bg-accent transition-[width] duration-200 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[12px] text-muted">
              <span>오류 판정 {frame.errors}회</span>
              <span className="tabular-nums">{Math.round(progressPct)}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="mt-3 w-full rounded-token border border-line bg-surface py-3.5 text-[14px] font-semibold text-ink transition-colors duration-150 hover:bg-surface2"
          >
            종료
          </button>
        </footer>
      </div>
    </div>
  );
}
