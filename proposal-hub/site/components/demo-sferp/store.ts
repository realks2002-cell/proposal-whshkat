"use client";

import { useSyncExternalStore } from "react";

export type CheckVal = "적합" | "부적합" | "해당없음";
export type Status = "예정" | "작성중" | "승인대기" | "승인완료" | "반려";

export type Site = {
  id: string; client: string; name: string; address: string; manager: string; tel: string;
};

export type Report = {
  id: string;
  siteId: string;
  type: "정기진단" | "위험성평가";
  worker: string;
  date: string;
  status: Status;
  gps: { ok: boolean; dist: number } | null;
  checks: { k: string; v: CheckVal }[];
  photos: string[];
  signWorker: string | null;
  signClient: string | null;
  opinion: string;
  rejectReason?: string;
  submittedAt?: string;
  approvedAt?: string;
};

export type Assign = { id: string; date: string; time: string; siteId: string; worker: string; type: "정기진단" | "위험성평가" };
export type Leave = { id: string; date: string; worker: string; kind: "연차" | "반차" };

export const SITES: Site[] = [
  { id: "S1", client: "대성기계", name: "대성기계 수원공장", address: "경기 수원시 권선구 산업로 120", manager: "이정호 안전관리자", tel: "031-232-1188" },
  { id: "S2", client: "한빛산업", name: "한빛산업 화성2공장", address: "경기 화성시 향남읍 발안로 88", manager: "정민수 안전관리자", tel: "031-355-7720" },
  { id: "S3", client: "성진테크", name: "성진테크 안산사업장", address: "경기 안산시 단원구 번영2로 41", manager: "오세훈 부장", tel: "031-491-0345" },
  { id: "S4", client: "동방정밀", name: "동방정밀 평택공장", address: "경기 평택시 청북읍 청북산단로 9", manager: "강나래 과장", tel: "031-683-2211" },
  { id: "S5", client: "대성기계", name: "대성기계 오산2공장", address: "경기 오산시 가장산업로 55", manager: "이정호 안전관리자", tel: "031-232-1190" },
];

export const WORKERS = ["김현우", "박지훈", "이서연"];

export const CHECK_ITEMS: Record<string, string[]> = {
  정기진단: [
    "기계·기구 방호조치 상태",
    "전기 설비 접지 및 절연 상태",
    "위험물 보관 구역 표시·격리",
    "국소배기장치 작동 상태",
    "비상구·피난통로 확보",
    "소화설비 배치 및 점검 기록",
    "보호구 지급 및 착용 실태",
    "안전보건 표지 부착 상태",
  ],
  위험성평가: [
    "작업 공정별 유해·위험요인 파악",
    "위험성 추정(빈도×강도) 산출",
    "허용 가능 위험성 판단 기준",
    "감소대책 수립 여부",
    "감소대책 이행 및 잔류 위험성",
    "근로자 참여 기록",
    "평가 결과 공유·게시",
  ],
};

const today = "2026-08-27";
const D = (n: number) => {
  const d = new Date(2026, 7, 27 + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function mkChecks(type: "정기진단" | "위험성평가", bad: number[] = []): { k: string; v: CheckVal }[] {
  return CHECK_ITEMS[type].map((k, i) => ({ k, v: bad.includes(i) ? "부적합" : "적합" }));
}

const SIG = "M12 32 C30 8, 42 38, 58 20 S86 6, 100 28 S128 40, 146 16 S176 10, 190 26";

export type State = { reports: Report[]; assigns: Assign[]; leaves: Leave[] };

const SEED: State = {
  reports: [
    { id: "R-2408-0041", siteId: "S1", type: "정기진단", worker: "김현우", date: today, status: "승인완료", gps: { ok: true, dist: 45 }, checks: mkChecks("정기진단"), photos: ["p1", "p2", "p3", "p4"], signWorker: SIG, signClient: SIG, opinion: "전반적으로 양호하며 지적사항 없음.", submittedAt: `${today} 09:52`, approvedAt: `${today} 10:15` },
    { id: "R-2408-0042", siteId: "S2", type: "정기진단", worker: "박지훈", date: today, status: "승인대기", gps: { ok: true, dist: 62 }, checks: mkChecks("정기진단", [1]), photos: ["p1", "p2", "p3", "p4", "p5", "p6"], signWorker: SIG, signClient: SIG, opinion: "배전반 접지선 이완 확인. 30일 이내 보수 필요.", submittedAt: `${today} 11:42` },
    { id: "R-2408-0043", siteId: "S3", type: "위험성평가", worker: "김현우", date: today, status: "승인대기", gps: { ok: false, dist: 1840 }, checks: mkChecks("위험성평가", [4]), photos: ["p1", "p2"], signWorker: SIG, signClient: SIG, opinion: "프레스 구역 감소대책 이행 지연.", submittedAt: `${today} 14:20` },
    { id: "R-2408-0039", siteId: "S4", type: "정기진단", worker: "이서연", date: D(-2), status: "승인완료", gps: { ok: true, dist: 88 }, checks: mkChecks("정기진단"), photos: ["p1", "p2", "p3"], signWorker: SIG, signClient: SIG, opinion: "이상 없음.", submittedAt: `${D(-2)} 15:05`, approvedAt: `${D(-2)} 16:30` },
    { id: "R-2408-0038", siteId: "S5", type: "위험성평가", worker: "박지훈", date: D(-3), status: "승인완료", gps: { ok: true, dist: 120 }, checks: mkChecks("위험성평가"), photos: ["p1", "p2", "p3"], signWorker: SIG, signClient: SIG, opinion: "감소대책 이행 완료 확인.", submittedAt: `${D(-3)} 11:10`, approvedAt: `${D(-3)} 13:40` },
    { id: "R-2408-0037", siteId: "S1", type: "위험성평가", worker: "김현우", date: D(-5), status: "반려", gps: { ok: true, dist: 30 }, checks: mkChecks("위험성평가", [2]), photos: ["p1"], signWorker: SIG, signClient: null, opinion: "", rejectReason: "고객사 담당자 서명이 누락되었습니다. 재방문 후 서명 받아 재제출 바랍니다.", submittedAt: `${D(-5)} 16:22` },
  ],
  assigns: [
    { id: "A1", date: today, time: "09:00", siteId: "S1", worker: "김현우", type: "정기진단" },
    { id: "A2", date: today, time: "11:00", siteId: "S2", worker: "박지훈", type: "정기진단" },
    { id: "A3", date: today, time: "13:30", siteId: "S3", worker: "김현우", type: "위험성평가" },
    { id: "A4", date: today, time: "15:00", siteId: "S4", worker: "이서연", type: "정기진단" },
    { id: "A5", date: D(1), time: "10:00", siteId: "S5", worker: "박지훈", type: "정기진단" },
    { id: "A6", date: D(1), time: "14:00", siteId: "S2", worker: "이서연", type: "위험성평가" },
    { id: "A7", date: D(3), time: "09:30", siteId: "S3", worker: "김현우", type: "정기진단" },
    { id: "A8", date: D(4), time: "13:00", siteId: "S1", worker: "박지훈", type: "위험성평가" },
  ],
  leaves: [{ id: "L1", date: D(2), worker: "이서연", kind: "연차" }],
};

const KEY = "safety-erp-demo-v1";

let state: State = SEED;
let loaded = false;
const subs = new Set<() => void>();

function load(): State {
  if (typeof window === "undefined") return SEED;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as State;
  } catch { /* 무시 */ }
  return SEED;
}

function emit() {
  subs.forEach((f) => f());
}

function persist() {
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* 무시 */ }
}

function subscribe(cb: () => void) {
  if (!loaded) { state = load(); loaded = true; }
  subs.add(cb);
  return () => { subs.delete(cb); };
}

export function useDemo(): State {
  return useSyncExternalStore(subscribe, () => state, () => SEED);
}

export function update(fn: (s: State) => State) {
  if (!loaded) { state = load(); loaded = true; }
  state = fn(state);
  persist();
  emit();
}

export function reset() {
  state = SEED;
  persist();
  emit();
}

export const site = (id: string) => SITES.find((s) => s.id === id)!;

export const TODAY = today;
export const dayOffset = D;
