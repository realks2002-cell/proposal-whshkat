import type { Point } from "./data";

const KEY = "ktsm-demo-uploaded";

export function loadUploaded(): Point[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Point[]) : [];
  } catch {
    return [];
  }
}

export function saveUploaded(points: Point[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(points));
}

export function clearUploaded() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}
