// 강사-학생 매칭 추천 엔진 — 타입 · 시드 데이터 · 스코어링 로직 (순수 함수)
// 총점 공식: total = Σ (정규화가중치_i × 항목매칭도_i(0~1)) × 100  (i = 지역·수준·시간·이탈회피)

export const REGIONS = ["강남", "서초", "송파", "분당", "목동", "노원"] as const;
export type Region = (typeof REGIONS)[number];

export const LEVELS = ["중", "중상", "상"] as const;
export type Level = (typeof LEVELS)[number];

export const TIMESLOTS = [
  "평일오전",
  "평일오후",
  "평일저녁",
  "주말오전",
  "주말오후",
] as const;
export type TimeSlot = (typeof TIMESLOTS)[number];

export const TRAITS = [
  "입시전문",
  "기초탄탄",
  "성적향상",
  "꼼꼼함",
  "친화력",
  "소통우수",
  "가성비",
  "유연스케줄",
  "동기부여",
  "개념중심",
] as const;
export type Trait = (typeof TRAITS)[number];

export const DROP_REASONS = [
  "성적정체",
  "강사불만",
  "비용",
  "거리",
  "시간충돌",
] as const;
export type DropReason = (typeof DROP_REASONS)[number];

export type WeightKey = "region" | "level" | "time" | "avoid";

export interface Weights {
  region: number;
  level: number;
  time: number;
  avoid: number;
}

export interface Tutor {
  id: string;
  name: string;
  subject: string;
  regions: Region[];
  level: Level;
  timeslots: TimeSlot[];
  traits: Trait[];
  capacity: number;
  load: number;
}

export interface StudentInput {
  region: Region;
  level: Level;
  timeslots: TimeSlot[];
  dropReason: DropReason | "none";
}

export type ExcludeReason = "활동 지역 밖" | "가능 시간 불일치" | "수용 한도 초과";

export interface ExcludedTutor {
  tutor: Tutor;
  reasons: ExcludeReason[];
}

export interface ScoreBreakdown {
  region: number;
  level: number;
  time: number;
  avoid: number;
}

export interface ScoredTutor {
  tutor: Tutor;
  scores: ScoreBreakdown; // 항목별 매칭도 0~1
  contributions: ScoreBreakdown; // 항목별 총점 기여분 0~100
  base: number; // 쏠림 완화 전 총점 0~100
  penalty: number; // 쏠림 완화 감점폭
  total: number; // 최종 총점 0~100
  loadRatio: number;
}

export interface MatchRecord {
  id: string;
  at: number;
  region: Region;
  level: Level;
  timeslots: TimeSlot[];
  dropReason: DropReason | "none";
  topName: string; // 추천 시점 1순위
  tutorId: string;
  tutorName: string;
  accepted: boolean;
  rejectReason?: string;
}

// --- 지역 거리 (좌표 기반, 0=동일 … 3=원거리) ---
const REGION_COORD: Record<Region, [number, number]> = {
  강남: [4, 4],
  서초: [3, 4],
  송파: [5, 4],
  목동: [1, 4],
  분당: [4, 0],
  노원: [7, 8],
};

export function regionDistance(a: Region, b: Region): number {
  const [ax, ay] = REGION_COORD[a];
  const [bx, by] = REGION_COORD[b];
  const e = Math.hypot(ax - bx, ay - by);
  return Math.min(3, Math.round(e / 1.8));
}

// 학생 거주지에서 강사 활동지역까지 최소 거리
function nearestRegionDistance(studentRegion: Region, tutorRegions: Region[]): number {
  return Math.min(...tutorRegions.map((r) => regionDistance(studentRegion, r)));
}

const REASON_TRAITS: Record<DropReason, Trait[]> = {
  성적정체: ["입시전문", "성적향상", "동기부여"],
  강사불만: ["친화력", "소통우수", "꼼꼼함"],
  비용: ["가성비", "유연스케줄"],
  거리: ["유연스케줄"],
  시간충돌: ["유연스케줄", "동기부여"],
};

export interface RiskDiagnosis {
  reason: DropReason | "none";
  label: string;
  note: string;
  boostTraits: Trait[];
}

export function diagnoseRisk(dropReason: DropReason | "none"): RiskDiagnosis {
  if (dropReason === "none") {
    return {
      reason: "none",
      label: "이탈위험 낮음",
      note: "특이 중단 이력 없음 — 이탈회피 항목은 중립 가중",
      boostTraits: [],
    };
  }
  const boost = REASON_TRAITS[dropReason];
  const notes: Record<DropReason, string> = {
    성적정체: "성적 향상·입시 전문 성향 강사 우대, 그 외 감점",
    강사불만: "친화력·소통 우수 성향 강사 우대, 그 외 감점",
    비용: "가성비·유연 스케줄 강사 우대",
    거리: "근거리 활동 강사 우대 — 이동 부담 최소화",
    시간충돌: "가능 시간 밀착·유연 스케줄 강사 우대",
  };
  return {
    reason: dropReason,
    label: `이탈위험 진단 · ${dropReason}`,
    note: notes[dropReason],
    boostTraits: boost,
  };
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

// --- 1단계: 하드 조건 필터링 ---
export function filterTutors(
  tutors: Tutor[],
  input: StudentInput
): { passed: Tutor[]; excluded: ExcludedTutor[] } {
  const passed: Tutor[] = [];
  const excluded: ExcludedTutor[] = [];

  for (const t of tutors) {
    const reasons: ExcludeReason[] = [];

    if (nearestRegionDistance(input.region, t.regions) >= 3) {
      reasons.push("활동 지역 밖");
    }
    const overlap =
      input.timeslots.length === 0
        ? 1
        : t.timeslots.filter((s) => input.timeslots.includes(s)).length;
    if (overlap === 0) reasons.push("가능 시간 불일치");

    if (t.load >= t.capacity) reasons.push("수용 한도 초과");

    if (reasons.length > 0) excluded.push({ tutor: t, reasons });
    else passed.push(t);
  }

  return { passed, excluded };
}

// 항목별 매칭도 (0~1)
function componentScores(tutor: Tutor, input: StudentInput): ScoreBreakdown {
  const dist = nearestRegionDistance(input.region, tutor.regions);
  const region = clamp01(1 - dist * 0.4); // 0→1, 1→0.6, 2→0.2

  const levelDiff = Math.abs(LEVELS.indexOf(tutor.level) - LEVELS.indexOf(input.level));
  const level = clamp01(1 - levelDiff * 0.4); // 동일 1, 1단계 0.6, 2단계 0.2

  const need = input.timeslots.length || 1;
  const overlap = tutor.timeslots.filter((s) => input.timeslots.includes(s)).length;
  const time = input.timeslots.length === 0 ? 0.6 : clamp01(overlap / need);

  let avoid: number;
  if (input.dropReason === "none") {
    avoid = 0.5;
  } else {
    const helpful = REASON_TRAITS[input.dropReason];
    const matched = helpful.filter((tr) => tutor.traits.includes(tr)).length;
    let base = matched / helpful.length;
    if (input.dropReason === "거리") base = 0.5 * base + 0.5 * region;
    if (input.dropReason === "시간충돌") base = 0.5 * base + 0.5 * time;
    avoid = clamp01(base);
  }

  return { region, level, time, avoid };
}

export function normalizeWeights(w: Weights): Weights {
  const sum = w.region + w.level + w.time + w.avoid;
  if (sum <= 0) return { region: 0.25, level: 0.25, time: 0.25, avoid: 0.25 };
  return {
    region: w.region / sum,
    level: w.level / sum,
    time: w.time / sum,
    avoid: w.avoid / sum,
  };
}

const BALANCE_PENALTY = 30; // 만석 강사 최대 감점폭(점)

// --- 2·3단계: 스코어링 + (옵션) 쏠림 완화 재랭킹 ---
export function scoreTutors(
  passed: Tutor[],
  input: StudentInput,
  weights: Weights,
  balancing: boolean
): ScoredTutor[] {
  const nw = normalizeWeights(weights);

  const scored: ScoredTutor[] = passed.map((tutor) => {
    const scores = componentScores(tutor, input);
    const contributions: ScoreBreakdown = {
      region: nw.region * scores.region * 100,
      level: nw.level * scores.level * 100,
      time: nw.time * scores.time * 100,
      avoid: nw.avoid * scores.avoid * 100,
    };
    const base =
      contributions.region + contributions.level + contributions.time + contributions.avoid;
    const loadRatio = tutor.capacity > 0 ? tutor.load / tutor.capacity : 0;
    const penalty = balancing ? loadRatio * BALANCE_PENALTY : 0;
    return {
      tutor,
      scores,
      contributions,
      base,
      penalty,
      total: Math.max(0, base - penalty),
      loadRatio,
    };
  });

  scored.sort((a, b) => b.total - a.total || a.tutor.load - b.tutor.load);
  return scored;
}

// --- 시드 강사 14명 ---
export const SEED_TUTORS: Tutor[] = [
  { id: "t01", name: "김서연", subject: "수학", regions: ["강남", "서초"], level: "상", timeslots: ["평일저녁", "주말오전"], traits: ["입시전문", "꼼꼼함", "성적향상"], capacity: 6, load: 5 },
  { id: "t02", name: "이준호", subject: "영어", regions: ["강남"], level: "상", timeslots: ["평일저녁", "평일오후"], traits: ["소통우수", "친화력", "입시전문"], capacity: 5, load: 2 },
  { id: "t03", name: "박민지", subject: "국어", regions: ["서초", "송파"], level: "중상", timeslots: ["평일오전", "주말오후"], traits: ["친화력", "소통우수", "기초탄탄"], capacity: 6, load: 1 },
  { id: "t04", name: "정우성", subject: "수학", regions: ["분당"], level: "상", timeslots: ["평일저녁", "주말오전", "주말오후"], traits: ["입시전문", "개념중심", "성적향상"], capacity: 5, load: 4 },
  { id: "t05", name: "최유진", subject: "영어", regions: ["목동", "서초"], level: "중상", timeslots: ["평일오후", "평일저녁"], traits: ["친화력", "가성비", "유연스케줄"], capacity: 7, load: 3 },
  { id: "t06", name: "한지민", subject: "과학", regions: ["송파", "강남"], level: "중", timeslots: ["주말오전", "주말오후"], traits: ["기초탄탄", "친화력", "동기부여"], capacity: 6, load: 0 },
  { id: "t07", name: "강태오", subject: "수학", regions: ["노원"], level: "중상", timeslots: ["평일저녁"], traits: ["꼼꼼함", "개념중심"], capacity: 4, load: 1 },
  { id: "t08", name: "윤아름", subject: "국어", regions: ["강남", "서초", "송파"], level: "상", timeslots: ["평일오전", "평일오후", "평일저녁"], traits: ["입시전문", "꼼꼼함", "소통우수"], capacity: 6, load: 6 },
  { id: "t09", name: "서지훈", subject: "영어", regions: ["분당", "강남"], level: "중", timeslots: ["주말오전", "주말오후"], traits: ["가성비", "친화력", "유연스케줄"], capacity: 8, load: 2 },
  { id: "t10", name: "문가영", subject: "수학", regions: ["서초"], level: "중상", timeslots: ["평일저녁", "주말오전"], traits: ["성적향상", "동기부여", "꼼꼼함"], capacity: 5, load: 3 },
  { id: "t11", name: "임재현", subject: "과학", regions: ["강남"], level: "상", timeslots: ["평일오후", "평일저녁"], traits: ["입시전문", "개념중심"], capacity: 5, load: 5 },
  { id: "t12", name: "오하늘", subject: "국어", regions: ["목동"], level: "중", timeslots: ["평일오전", "주말오전"], traits: ["기초탄탄", "가성비", "친화력"], capacity: 7, load: 1 },
  { id: "t13", name: "신유나", subject: "영어", regions: ["송파", "분당"], level: "중상", timeslots: ["평일저녁", "주말오후"], traits: ["소통우수", "유연스케줄", "동기부여"], capacity: 6, load: 2 },
  { id: "t14", name: "배도윤", subject: "수학", regions: ["강남", "분당"], level: "상", timeslots: ["주말오전", "주말오후", "평일저녁"], traits: ["입시전문", "성적향상", "꼼꼼함", "동기부여"], capacity: 5, load: 1 },
];

export const DEFAULT_WEIGHTS: Weights = { region: 30, level: 25, time: 25, avoid: 20 };

export const DEFAULT_INPUT: StudentInput = {
  region: "강남",
  level: "상",
  timeslots: ["평일저녁"],
  dropReason: "강사불만",
};

export const WEIGHT_META: { key: WeightKey; label: string }[] = [
  { key: "region", label: "지역" },
  { key: "level", label: "수준" },
  { key: "time", label: "시간" },
  { key: "avoid", label: "이탈회피" },
];
