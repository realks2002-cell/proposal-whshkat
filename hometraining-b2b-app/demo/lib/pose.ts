export type Pt = { x: number; y: number };

export type Joint =
  | "head" | "neck" | "shoulder" | "elbow" | "wrist"
  | "hip" | "knee" | "ankle" | "toe" | "heel"
  | "elbowFar" | "wristFar" | "kneeFar" | "ankleFar";

export type Skeleton = Record<Joint, Pt>;

export const BONES: [Joint, Joint][] = [
  ["head", "neck"],
  ["neck", "shoulder"],
  ["shoulder", "elbowFar"],
  ["elbowFar", "wristFar"],
  ["hip", "kneeFar"],
  ["kneeFar", "ankleFar"],
  ["shoulder", "hip"],
  ["shoulder", "elbow"],
  ["elbow", "wrist"],
  ["hip", "knee"],
  ["knee", "ankle"],
  ["ankle", "toe"],
  ["ankle", "heel"],
];

const RAD = Math.PI / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const add = (p: Pt, dx: number, dy: number): Pt => ({ x: p.x + dx, y: p.y + dy });

/** 세 점 a-b-c 가 이루는 b 에서의 각도(도). atan2 기반 실측. */
export function angleAt(a: Pt, b: Pt, c: Pt): number {
  const ab = Math.atan2(a.y - b.y, a.x - b.x);
  const cb = Math.atan2(c.y - b.y, c.x - b.x);
  let d = Math.abs(ab - cb) / RAD;
  if (d > 180) d = 360 - d;
  return d;
}

/** 2본 IK: a(고정)에서 c(고정)까지 길이 l1,l2 로 이어질 때 중간 관절 위치 */
function ik(a: Pt, c: Pt, l1: number, l2: number, sign: 1 | -1): Pt {
  const dx = c.x - a.x;
  const dy = c.y - a.y;
  const dist = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
  const base = Math.atan2(dy, dx);
  const cosA = (dist * dist + l1 * l1 - l2 * l2) / (2 * dist * l1);
  const inner = Math.acos(Math.max(-1, Math.min(1, cosA)));
  const th = base + sign * inner;
  return { x: a.x + l1 * Math.cos(th), y: a.y + l1 * Math.sin(th) };
}

function polar(from: Pt, len: number, degFromXAxis: number): Pt {
  return {
    x: from.x + len * Math.cos(degFromXAxis * RAD),
    y: from.y + len * Math.sin(degFromXAxis * RAD),
  };
}

/** d: 0(기립) → 1(최대 하강) */
export function poseSquat(d: number): Skeleton {
  const ankle: Pt = { x: 68, y: 176 };
  const shinDeg = lerp(0, 26, d);
  const knee = polar(ankle, 40, -90 + shinDeg);
  const thighDeg = lerp(2, 72, d);
  const hip = polar(knee, 42, -90 - thighDeg);
  const lean = lerp(6, 42, d);
  const shoulder = polar(hip, 52, -90 + lean);
  const neck = polar(shoulder, 9, -90 + lean);
  const head = polar(neck, 12, -90 + lean * 0.5);
  const elbow = polar(shoulder, 24, lerp(80, 4, d));
  const wrist = polar(elbow, 22, lerp(86, -6, d));
  const elbowFar = polar(add(shoulder, -6, 2), 24, lerp(74, 12, d));
  const wristFar = polar(elbowFar, 22, lerp(80, 2, d));
  return {
    head, neck, shoulder, elbow, wrist, hip, knee, ankle,
    toe: add(ankle, 16, 4),
    heel: add(ankle, -9, 4),
    elbowFar, wristFar,
    kneeFar: add(knee, -8, 3),
    ankleFar: add(ankle, -9, 1),
  };
}

/** d: 0(엉덩이 내림) → 1(브릿지 최고점) */
export function poseBridge(d: number): Skeleton {
  const shoulder: Pt = { x: 34, y: 170 };
  const ankle: Pt = { x: 116, y: 178 };
  const alpha = lerp(2, 26, d);
  const hip = polar(shoulder, 46, -alpha);
  const knee = ik(hip, ankle, 34, 40, -1);
  const neck = add(shoulder, -9, -2);
  const head = add(neck, -11, -3);
  const elbow = add(shoulder, 6, 8);
  const wrist = add(elbow, 20, 3);
  return {
    head, neck, shoulder, elbow, wrist, hip, knee, ankle,
    toe: add(ankle, -12, 2),
    heel: add(ankle, 7, 3),
    elbowFar: add(elbow, -2, -6),
    wristFar: add(wrist, -2, -6),
    kneeFar: add(knee, -6, 6),
    ankleFar: add(ankle, -7, 2),
  };
}

/** d: 0(누움) → 1(상체 최대 컬) */
export function poseCrunch(d: number): Skeleton {
  const hip: Pt = { x: 74, y: 172 };
  const ankle: Pt = { x: 120, y: 176 };
  const knee: Pt = { x: 104, y: 144 };
  const theta = lerp(3, 34, d);
  const shoulder = polar(hip, 44, 180 + theta);
  const neck = polar(shoulder, 10, 180 + theta + 12);
  const head = polar(neck, 11, 180 + theta + 20);
  const elbow = add(shoulder, -3, -15);
  const wrist = add(head, 5, 7);
  return {
    head, neck, shoulder, elbow, wrist, hip, knee, ankle,
    toe: add(ankle, 13, 2),
    heel: add(ankle, -6, 3),
    elbowFar: add(elbow, 4, 7),
    wristFar: add(wrist, 5, 6),
    kneeFar: add(knee, -6, 6),
    ankleFar: add(ankle, -6, 2),
  };
}

/** sag: 0(정렬 유지) → 1(허리 무너짐) */
export function posePlank(sag: number): Skeleton {
  const shoulder: Pt = { x: 40, y: 124 };
  const ankle: Pt = { x: 124, y: 172 };
  const hip: Pt = {
    x: lerp(shoulder.x, ankle.x, 0.5),
    y: lerp(shoulder.y, ankle.y, 0.5) + 26 * sag,
  };
  const knee: Pt = {
    x: lerp(hip.x, ankle.x, 0.55),
    y: lerp(hip.y, ankle.y, 0.55),
  };
  const neck = add(shoulder, -10, -3);
  const head = add(neck, -12, -3);
  const elbow: Pt = { x: 36, y: 170 };
  const wrist: Pt = { x: 17, y: 174 };
  return {
    head, neck, shoulder, elbow, wrist, hip, knee, ankle,
    toe: add(ankle, 11, 6),
    heel: add(ankle, -4, 8),
    elbowFar: add(elbow, 7, -5),
    wristFar: add(wrist, 8, -5),
    kneeFar: add(knee, -5, 7),
    ankleFar: add(ankle, -6, 3),
  };
}

export type ExerciseId = "squat" | "bridge" | "crunch" | "plank";

export function buildSkeleton(id: ExerciseId, d: number): Skeleton {
  if (id === "squat") return poseSquat(d);
  if (id === "bridge") return poseBridge(d);
  if (id === "crunch") return poseCrunch(d);
  return posePlank(d);
}

/** 종목별 판정에 쓰는 관절 각도를 스켈레톤 좌표에서 실제 계산 */
export function trackedAngle(id: ExerciseId, s: Skeleton): number {
  if (id === "squat") return angleAt(s.hip, s.knee, s.ankle);
  if (id === "bridge") return angleAt(s.shoulder, s.hip, s.knee);
  if (id === "crunch") return angleAt(s.shoulder, s.hip, s.knee);
  return angleAt(s.shoulder, s.hip, s.ankle);
}

/** 각도 계측 지점(어느 관절에 각도 라벨을 붙일지) */
export function angleVertex(id: ExerciseId, s: Skeleton): Pt {
  return id === "squat" ? s.knee : s.hip;
}
