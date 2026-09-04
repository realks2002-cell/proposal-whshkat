// 사이즈·핏 추천 위젯 데모 시드 데이터
// "AI 추천"이지만 실제는 데이터사전 + 계산식 기반 룰(rule-based) 핏스코어 — 결정적·재현 가능.
// 아래 computeFits가 그 계산식을 코드로 옮긴 예시 구현.

export interface SizeSpec {
  size: string;
  shoulder: number; // 어깨너비 cm
  chest: number; // 가슴둘레 cm
  length: number; // 총장 cm
  sleeve: number; // 소매길이 cm
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
  from: string;
  to: string;
  sizes: SizeSpec[];
}

export const PRODUCT: Product = {
  id: "shirt-01",
  brand: "MONO LABEL",
  name: "오버핏 코튼 셔츠",
  price: 39000,
  category: "셔츠",
  emoji: "👔",
  from: "#6366F1",
  to: "#8B5CF6",
  sizes: [
    { size: "S", shoulder: 46, chest: 108, length: 68, sleeve: 58 },
    { size: "M", shoulder: 48, chest: 114, length: 70, sleeve: 59.5 },
    { size: "L", shoulder: 50, chest: 120, length: 72, sleeve: 61 },
    { size: "XL", shoulder: 52, chest: 126, length: 74, sleeve: 62.5 },
  ],
};

export type FitPref = "slim" | "regular" | "loose";

export const FIT_PREFS: { key: FitPref; label: string; desc: string }[] = [
  { key: "slim", label: "딱 맞게", desc: "몸에 붙는 핏" },
  { key: "regular", label: "적당하게", desc: "보통 핏" },
  { key: "loose", label: "여유롭게", desc: "오버핏" },
];

export interface Body {
  height: number; // cm
  weight: number; // kg
  pref: FitPref;
}

// 키·몸무게 → 신체 치수 추정 (데이터사전의 회귀식을 단순화한 예시)
export function estimateBody(height: number, weight: number) {
  const shoulder = +(height * 0.25 + (weight - 65) * 0.05).toFixed(1);
  const chest = +(82 + (weight - 60) * 0.8 + (height - 170) * 0.2).toFixed(1);
  const preferredLength = +(height * 0.4).toFixed(1);
  return { shoulder, chest, preferredLength };
}

const IDEAL: Record<FitPref, { chest: number; shoulder: number; minC: number; maxC: number }> = {
  slim: { chest: 10, shoulder: 1.5, minC: 5, maxC: 15 },
  regular: { chest: 18, shoulder: 2.5, minC: 12, maxC: 26 },
  loose: { chest: 28, shoulder: 4, minC: 20, maxC: 38 },
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export interface FitResult {
  size: string;
  score: number; // 0-100
  chestEase: number;
  shoulderEase: number;
  lengthEase: number;
  verdict: "타이트" | "적정" | "루즈";
}

// 룰 기반 핏스코어 — 같은 입력엔 항상 같은 결과(결정적)
export function computeFits(body: Body): { results: FitResult[]; best: FitResult } {
  const est = estimateBody(body.height, body.weight);
  const ideal = IDEAL[body.pref];

  const results: FitResult[] = PRODUCT.sizes.map((s) => {
    const chestEase = +(s.chest - est.chest).toFixed(1);
    const shoulderEase = +(s.shoulder - est.shoulder).toFixed(1);
    const lengthEase = +(s.length - est.preferredLength).toFixed(1);

    const chestScore = clamp(100 - (Math.abs(chestEase - ideal.chest) / 14) * 100, 0, 100);
    const shoulderScore = clamp(100 - (Math.abs(shoulderEase - ideal.shoulder) / 5) * 100, 0, 100);
    const lengthScore = clamp(100 - (Math.abs(lengthEase) / 8) * 100, 0, 100);

    const score = Math.round(chestScore * 0.55 + shoulderScore * 0.3 + lengthScore * 0.15);
    const verdict: FitResult["verdict"] =
      chestEase < ideal.minC ? "타이트" : chestEase > ideal.maxC ? "루즈" : "적정";

    return { size: s.size, score, chestEase, shoulderEase, lengthEase, verdict };
  });

  const best = results.reduce((a, b) => (b.score > a.score ? b : a));
  return { results, best };
}

export function scoreColor(score: number): string {
  if (score >= 80) return "var(--good)";
  if (score >= 50) return "var(--mid)";
  return "var(--low)";
}

// 내 옷장 시드 (회원 상태에서 노출)
export interface ClosetItem {
  id: string;
  brand: string;
  name: string;
  size: string;
  score: number;
  emoji: string;
  from: string;
  to: string;
}

export const CLOSET_SEED: ClosetItem[] = [
  { id: "c1", brand: "MONO LABEL", name: "베이식 크루넥 니트", size: "M", score: 91, emoji: "🧶", from: "#0EA5A4", to: "#22C55E" },
  { id: "c2", brand: "DAILY", name: "와이드 데님 팬츠", size: "L", score: 84, emoji: "👖", from: "#3B82F6", to: "#6366F1" },
];

// 어드민 대시보드 시드 (읽기전용 집계)
export const ADMIN_STATS = {
  requests7d: 1284,
  conversion: 18.6, // %
  avgScore: 87,
  returnRateDelta: -31, // 반품률 변화 %
  sizeDist: [
    { size: "S", pct: 18 },
    { size: "M", pct: 41 },
    { size: "L", pct: 29 },
    { size: "XL", pct: 12 },
  ],
  daily: [42, 55, 61, 48, 73, 88, 95], // 최근 7일 추천요청
};
