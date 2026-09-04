import type { ExerciseId } from "./pose";

export type RepMode = "flex" | "ext";

export type ExerciseConfig = {
  id: ExerciseId;
  name: string;
  short: string;
  unit: "reps" | "time";
  jointLabel: string;
  weeklyTarget: number;
  sessionTarget: number;
  cycleMs: number;
  depthMax: number;
  mode: RepMode;
  engage: number;
  release: number;
  minRepMs: number;
  gaugeMin: number;
  gaugeMax: number;
  towardLabel: string;
  awayLabel: string;
};

export const EXERCISES: Record<ExerciseId, ExerciseConfig> = {
  squat: {
    id: "squat", name: "스쿼트", short: "스쿼트", unit: "reps", jointLabel: "무릎 각도",
    weeklyTarget: 150, sessionTarget: 12, cycleMs: 3000, depthMax: 1,
    mode: "flex", engage: 100, release: 155, minRepMs: 1500, gaugeMin: 70, gaugeMax: 180,
    towardLabel: "내려가는 중", awayLabel: "올라오는 중",
  },
  bridge: {
    id: "bridge", name: "글루트브릿지", short: "브릿지", unit: "reps", jointLabel: "엉덩관절 각도",
    weeklyTarget: 100, sessionTarget: 10, cycleMs: 2800, depthMax: 0.85,
    mode: "ext", engage: 168, release: 142, minRepMs: 1400, gaugeMin: 120, gaugeMax: 182,
    towardLabel: "들어올리는 중", awayLabel: "내리는 중",
  },
  crunch: {
    id: "crunch", name: "크런치", short: "크런치", unit: "reps", jointLabel: "상체 각도",
    weeklyTarget: 120, sessionTarget: 12, cycleMs: 2400, depthMax: 1,
    mode: "flex", engage: 110, release: 128, minRepMs: 1200, gaugeMin: 95, gaugeMax: 145,
    towardLabel: "말아올리는 중", awayLabel: "내리는 중",
  },
  plank: {
    id: "plank", name: "플랭크", short: "플랭크", unit: "time", jointLabel: "정렬 각도",
    weeklyTarget: 900, sessionTarget: 30, cycleMs: 9000, depthMax: 1,
    mode: "flex", engage: 165, release: 165, minRepMs: 0, gaugeMin: 120, gaugeMax: 182,
    towardLabel: "정렬 유지", awayLabel: "정렬 무너짐",
  },
};

export const EXERCISE_ORDER: ExerciseId[] = ["squat", "bridge", "crunch", "plank"];

export const PLANK_ALIGN_MIN = 165;

export type RepState = {
  phase: "ready" | "engaged";
  reps: number;
  errors: number;
  topAt: number;
  lastRepMs: number;
};

export type RepEvent = "rep" | "fast" | null;

export const initialRepState = (now: number): RepState => ({
  phase: "ready", reps: 0, errors: 0, topAt: now, lastRepMs: 0,
});

/**
 * 프레임마다 실제 관절 각도를 받아 상태를 전이시키는 카운팅 상태머신.
 * flex: 각도가 engage 밑으로 내려가면 수축 진입, release 위로 복귀할 때 1회 인정.
 * ext : 각도가 engage 위로 올라가면 신전 진입, release 밑으로 복귀할 때 1회 인정.
 */
export function stepRep(
  st: RepState,
  angle: number,
  cfg: ExerciseConfig,
  now: number,
): { state: RepState; event: RepEvent } {
  const entered = cfg.mode === "flex" ? angle < cfg.engage : angle > cfg.engage;
  const atRest = cfg.mode === "flex" ? angle > cfg.release : angle < cfg.release;

  if (st.phase === "ready") {
    if (entered) return { state: { ...st, phase: "engaged" }, event: null };
    // 시작 자세(정점)에 머무는 동안 기준 시각을 갱신 → 1회 소요시간의 시작점
    if (atRest) return { state: { ...st, topAt: now }, event: null };
    return { state: st, event: null };
  }

  if (atRest) {
    const duration = now - st.topAt;
    const tooFast = duration < cfg.minRepMs;
    return {
      state: {
        phase: "ready",
        reps: st.reps + 1,
        errors: st.errors + (tooFast ? 1 : 0),
        topAt: now,
        lastRepMs: duration,
      },
      event: tooFast ? "fast" : "rep",
    };
  }
  return { state: st, event: null };
}

export function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function formatDuration(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  if (m === 0) return `${s}초`;
  return s % 60 === 0 ? `${m}분` : `${m}분 ${s % 60}초`;
}
