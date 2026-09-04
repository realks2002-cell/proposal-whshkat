"use client";

import type { ExerciseId } from "./pose";

export type Progress = Record<ExerciseId, number>;

const KEY = "hn-employee-progress-v1";

export const BASE_PROGRESS: Progress = {
  squat: 92,
  bridge: 100,
  crunch: 47,
  plank: 500,
};

export function readProgress(): Progress {
  if (typeof window === "undefined") return { ...BASE_PROGRESS };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { ...BASE_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...BASE_PROGRESS, ...parsed };
  } catch {
    return { ...BASE_PROGRESS };
  }
}

export function writeProgress(p: Progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* 저장 불가 환경 */
  }
}

export function resetProgress(): Progress {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
  return { ...BASE_PROGRESS };
}

export type SessionLog = {
  id: string;
  exercise: ExerciseId;
  value: number;
  durationSec: number;
  errors: number;
  at: string;
};

const LOG_KEY = "hn-employee-log-v1";

export function readLogs(): SessionLog[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOG_KEY);
    return raw ? (JSON.parse(raw) as SessionLog[]) : [];
  } catch {
    return [];
  }
}

export function appendLog(log: SessionLog) {
  try {
    const next = [log, ...readLogs()].slice(0, 30);
    window.localStorage.setItem(LOG_KEY, JSON.stringify(next));
  } catch {
    /* noop */
  }
}

export function clearLogs() {
  try {
    window.localStorage.removeItem(LOG_KEY);
  } catch {
    /* noop */
  }
}
