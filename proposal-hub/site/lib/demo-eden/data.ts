// EDEN OS 데모 — 철강 제조·유통 통합 운영 시스템
// 로그인·DB 없이 동작하는 시연용 시드 + 계산 로직(원가·환율·BH Cutting Plan 네스팅 최적화).

export const DEMO_TODAY = "2026-07-15";

// ── 디자인 토큰(관리자 웹 시스템) ─────────────────────────────
export const C = {
  primary: "#447D9B",
  dark: "#273F4F",
  accent: "#FE7743",
  emerald: "#10B981",
  amber: "#F59E0B",
  red: "#DC2626",
  slate: "#64748B",
  sky: "#0EA5E9",
} as const;
export const CHART_PRIMARY = C.primary;

// ── 권한(부서/직급 RBAC) ─────────────────────────────────────
export type Role = "ceo" | "sales" | "production" | "quality" | "finance";
export const ROLES: { key: Role; label: string; dept: string; color: string }[] = [
  { key: "ceo", label: "대표이사", dept: "경영", color: C.dark },
  { key: "sales", label: "영업팀", dept: "영업", color: C.primary },
  { key: "production", label: "생산팀", dept: "생산", color: C.sky },
  { key: "quality", label: "품질팀", dept: "품질", color: C.emerald },
  { key: "finance", label: "자금팀", dept: "재무", color: C.amber },
];

// 모듈 키 → 접근 허용 역할
export type ModuleKey =
  | "dashboard"
  | "projects"
  | "quote"
  | "cutting"
  | "orders"
  | "production"
  | "quality"
  | "shipping"
  | "distribution"
  | "finance"
  | "masters";

export const MODULE_ACCESS: Record<ModuleKey, Role[]> = {
  dashboard: ["ceo", "sales", "production", "quality", "finance"],
  projects: ["ceo", "sales", "production", "quality", "finance"],
  quote: ["ceo", "sales"],
  cutting: ["ceo", "sales", "production"],
  orders: ["ceo", "sales"],
  production: ["ceo", "production"],
  quality: ["ceo", "quality"],
  shipping: ["ceo", "production", "sales"],
  distribution: ["ceo", "sales", "finance"],
  finance: ["ceo", "finance"],
  masters: ["ceo", "sales", "finance"],
};

// ── 환율 ─────────────────────────────────────────────────────
export type Currency = "KRW" | "USD" | "JPY" | "AUD";
export type Fx = { code: Exclude<Currency, "KRW">; label: string; rate: number; unit: number; change: number };
// rate = 원/통화(unit 기준). JPY는 100엔 기준.
export const SEED_FX: Fx[] = [
  { code: "USD", label: "미국 달러", rate: 1386.5, unit: 1, change: +0.42 },
  { code: "JPY", label: "일본 엔(100)", rate: 889.3, unit: 100, change: -0.31 },
  { code: "AUD", label: "호주 달러", rate: 918.7, unit: 1, change: +0.18 },
];
export function toKRW(amount: number, cur: Currency, fx: Fx[]): number {
  if (cur === "KRW") return amount;
  const f = fx.find((x) => x.code === cur);
  if (!f) return amount;
  return Math.round((amount / f.unit) * f.rate);
}

// ── 거래처 / 제강사 / 사용자 (기준정보) ──────────────────────
export type Client = { id: string; name: string; country: "국내" | "일본" | "호주"; type: "고객사" | "공급사" | "외주"; manager: string; credit: string };
export const SEED_CLIENTS: Client[] = [
  { id: "CL01", name: "대한중공업", country: "국내", type: "고객사", manager: "김상무", credit: "AA" },
  { id: "CL02", name: "부산조선해양", country: "국내", type: "고객사", manager: "이부장", credit: "A" },
  { id: "CL03", name: "Tokyo Steel Works", country: "일본", type: "고객사", manager: "사토", credit: "AA" },
  { id: "CL04", name: "Osaka Bridge Eng.", country: "일본", type: "고객사", manager: "다나카", credit: "A" },
  { id: "CL05", name: "Sydney Infra Ltd.", country: "호주", type: "고객사", manager: "James", credit: "A" },
  { id: "CL06", name: "현대제철", country: "국내", type: "공급사", manager: "박과장", credit: "AAA" },
  { id: "CL07", name: "동국제강", country: "국내", type: "공급사", manager: "정대리", credit: "AA" },
];

export type Steelmaker = { id: string; name: string; unitPrice: number; freight: number; leadDays: number; note: string };
// unitPrice: 원/kg, freight: 원/톤
export const SEED_STEELMAKERS: Steelmaker[] = [
  { id: "SM01", name: "현대제철", unitPrice: 1120, freight: 42000, leadDays: 7, note: "대형 정척 다량 보유" },
  { id: "SM02", name: "동국제강", unitPrice: 1098, freight: 55000, leadDays: 10, note: "단가 최저·리드타임 김" },
  { id: "SM03", name: "포스코", unitPrice: 1145, freight: 38000, leadDays: 5, note: "운임 최저·납기 빠름" },
];

export type User = { id: string; name: string; dept: string; role: string; email: string; active: boolean };
export const SEED_USERS: User[] = [
  { id: "U01", name: "정대표", dept: "경영", role: "대표이사", email: "ceo@eden.co.kr", active: true },
  { id: "U02", name: "김영업", dept: "영업", role: "팀장", email: "sales1@eden.co.kr", active: true },
  { id: "U03", name: "이생산", dept: "생산", role: "팀장", email: "prod@eden.co.kr", active: true },
  { id: "U04", name: "박품질", dept: "품질", role: "책임", email: "qa@eden.co.kr", active: true },
  { id: "U05", name: "최자금", dept: "재무", role: "과장", email: "fin@eden.co.kr", active: true },
  { id: "U06", name: "한사원", dept: "영업", role: "사원", email: "sales2@eden.co.kr", active: false },
];

// ── 프로젝트(수주~손익 코어) ─────────────────────────────────
export type Stage = "견적" | "수주" | "생산" | "품질" | "출하" | "수금완료";
export const STAGES: Stage[] = ["견적", "수주", "생산", "품질", "출하", "수금완료"];

export type Project = {
  id: string;
  code: string;
  name: string;
  clientId: string;
  country: "국내" | "일본" | "호주";
  currency: Currency;
  contractAmount: number; // 계약통화 기준
  stage: Stage;
  progress: number; // 0~100
  tonnage: number; // 톤
  owner: string;
  createdAt: string;
  dueDate: string;
  // 원가 구성(원가분석표) — KRW
  cost: {
    material: number; // 원자재비
    manufacturing: number; // 제조원가(가공)
    overhead: number; // 간접비
    outsourcing: number; // 외주
    logistics: number; // 물류
  };
  // 수금(기성)
  billedRatio: number; // 청구 완료 비율
  receivedRatio: number; // 수금 완료 비율
};

export const SEED_PROJECTS: Project[] = [
  {
    id: "P24", code: "EDN-2601", name: "대한중공업 플랜트 H형강 300t", clientId: "CL01", country: "국내",
    currency: "KRW", contractAmount: 1_480_000_000, stage: "생산", progress: 62, tonnage: 305, owner: "김영업",
    createdAt: "2026-05-12", dueDate: "2026-08-20",
    cost: { material: 720_000_000, manufacturing: 265_000_000, overhead: 92_000_000, outsourcing: 58_000_000, logistics: 41_000_000 },
    billedRatio: 40, receivedRatio: 30,
  },
  {
    id: "P25", code: "EDN-2602", name: "Tokyo Steel 교량 Built-Up Beam", clientId: "CL03", country: "일본",
    currency: "JPY", contractAmount: 168_000_000, stage: "품질", progress: 78, tonnage: 210, owner: "김영업",
    createdAt: "2026-04-28", dueDate: "2026-08-05",
    cost: { material: 640_000_000, manufacturing: 232_000_000, overhead: 86_000_000, outsourcing: 44_000_000, logistics: 96_000_000 },
    billedRatio: 60, receivedRatio: 50,
  },
  {
    id: "P26", code: "EDN-2603", name: "Sydney Infra 스틸박스 거더", clientId: "CL05", country: "호주",
    currency: "AUD", contractAmount: 1_620_000, stage: "수주", progress: 22, tonnage: 260, owner: "한사원",
    createdAt: "2026-06-18", dueDate: "2026-10-15",
    cost: { material: 690_000_000, manufacturing: 248_000_000, overhead: 88_000_000, outsourcing: 52_000_000, logistics: 118_000_000 },
    billedRatio: 10, receivedRatio: 0,
  },
  {
    id: "P27", code: "EDN-2604", name: "부산조선 선체 보강재 H형강", clientId: "CL02", country: "국내",
    currency: "KRW", contractAmount: 890_000_000, stage: "출하", progress: 92, tonnage: 175, owner: "김영업",
    createdAt: "2026-04-02", dueDate: "2026-07-25",
    cost: { material: 430_000_000, manufacturing: 158_000_000, overhead: 54_000_000, outsourcing: 33_000_000, logistics: 25_000_000 },
    billedRatio: 80, receivedRatio: 60,
  },
  {
    id: "P28", code: "EDN-2605", name: "Osaka Bridge 보수 부재", clientId: "CL04", country: "일본",
    currency: "JPY", contractAmount: 96_000_000, stage: "견적", progress: 8, tonnage: 120, owner: "한사원",
    createdAt: "2026-07-08", dueDate: "2026-11-10",
    cost: { material: 372_000_000, manufacturing: 141_000_000, overhead: 49_000_000, outsourcing: 21_000_000, logistics: 58_000_000 },
    billedRatio: 0, receivedRatio: 0,
  },
  {
    id: "P29", code: "EDN-2606", name: "대한중공업 증설 2차 H형강", clientId: "CL01", country: "국내",
    currency: "KRW", contractAmount: 1_150_000_000, stage: "수금완료", progress: 100, tonnage: 240, owner: "김영업",
    createdAt: "2026-02-15", dueDate: "2026-06-30",
    cost: { material: 548_000_000, manufacturing: 205_000_000, overhead: 71_000_000, outsourcing: 40_000_000, logistics: 30_000_000 },
    billedRatio: 100, receivedRatio: 100,
  },
];

// 프로젝트 파생계산 — KRW 매출/원가/손익
export function projectFinance(p: Project, fx: Fx[]) {
  const revenue = toKRW(p.contractAmount, p.currency, fx);
  const cost = p.cost.material + p.cost.manufacturing + p.cost.overhead + p.cost.outsourcing + p.cost.logistics;
  const profit = revenue - cost;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
  return { revenue, cost, profit, margin };
}

// ── 발주(PO) ─────────────────────────────────────────────────
export type PurchaseOrder = { id: string; projectId: string; steelmaker: string; tonnage: number; amount: number; status: "대기" | "발주" | "입고"; date: string };
export const SEED_POS: PurchaseOrder[] = [
  { id: "PO-2601", projectId: "P24", steelmaker: "동국제강", tonnage: 305, amount: 372_090_000, status: "입고", date: "2026-05-20" },
  { id: "PO-2602", projectId: "P25", steelmaker: "포스코", tonnage: 210, amount: 248_800_000, status: "입고", date: "2026-05-06" },
  { id: "PO-2604", projectId: "P27", steelmaker: "현대제철", tonnage: 175, amount: 208_950_000, status: "발주", date: "2026-04-10" },
];

// ── 작업지시(생산) ───────────────────────────────────────────
export type WorkOrder = { id: string; projectId: string; process: string; qtyDone: number; qtyTotal: number; status: "대기" | "진행" | "완료"; worker: string };
export const SEED_WORKORDERS: WorkOrder[] = [
  { id: "WO-2601-1", projectId: "P24", process: "절단/네스팅", qtyDone: 305, qtyTotal: 305, status: "완료", worker: "이생산" },
  { id: "WO-2601-2", projectId: "P24", process: "조립/용접(Built-Up)", qtyDone: 180, qtyTotal: 305, status: "진행", worker: "이생산" },
  { id: "WO-2601-3", projectId: "P24", process: "도장", qtyDone: 0, qtyTotal: 305, status: "대기", worker: "외주-대한도장" },
  { id: "WO-2602-1", projectId: "P25", process: "절단/네스팅", qtyDone: 210, qtyTotal: 210, status: "완료", worker: "이생산" },
  { id: "WO-2602-2", projectId: "P25", process: "조립/용접(Built-Up)", qtyDone: 210, qtyTotal: 210, status: "완료", worker: "이생산" },
];

// ── 품질관리(QMS) ────────────────────────────────────────────
export type MtcStandard = "KS" | "JIS" | "AS/NZS";
export type QualityRecord = {
  id: string; projectId: string; standard: MtcStandard; heatNo: string;
  yieldStrength: number; tensile: number; elongation: number; // 시험값
  result: "합격" | "재검" | "불합격"; inspector: string; date: string;
};
export const SEED_QUALITY: QualityRecord[] = [
  { id: "MTC-2601-A", projectId: "P24", standard: "KS", heatNo: "H24-5521", yieldStrength: 352, tensile: 498, elongation: 24, result: "합격", inspector: "박품질", date: "2026-06-28" },
  { id: "MTC-2602-A", projectId: "P25", standard: "JIS", heatNo: "H24-6103", yieldStrength: 366, tensile: 512, elongation: 23, result: "합격", inspector: "박품질", date: "2026-07-02" },
  { id: "MTC-2602-B", projectId: "P25", standard: "JIS", heatNo: "H24-6104", yieldStrength: 318, tensile: 462, elongation: 19, result: "재검", inspector: "박품질", date: "2026-07-03" },
  { id: "MTC-2604-A", projectId: "P27", standard: "KS", heatNo: "H24-4880", yieldStrength: 358, tensile: 505, elongation: 25, result: "합격", inspector: "박품질", date: "2026-06-15" },
];

export type Claim = { id: string; projectId: string; supplier: string; type: string; defectRate: number; status: "접수" | "조치중" | "종결"; date: string };
export const SEED_CLAIMS: Claim[] = [
  { id: "CLM-01", projectId: "P25", supplier: "외주-오사카가공", type: "치수 불량(플랜지 폭)", defectRate: 2.4, status: "조치중", date: "2026-07-04" },
  { id: "CLM-02", projectId: "P24", supplier: "동국제강", type: "표면 스케일", defectRate: 0.8, status: "종결", date: "2026-06-10" },
];

// ── 출하 ─────────────────────────────────────────────────────
export type Shipment = { id: string; projectId: string; plan: string; tonnage: number; vehicle: string; status: "계획" | "상차" | "출하완료"; invoiceNo: string };
export const SEED_SHIPMENTS: Shipment[] = [
  { id: "SHP-2604-1", projectId: "P27", plan: "2026-07-18", tonnage: 90, vehicle: "25톤 트레일러×4", status: "출하완료", invoiceNo: "INV-2604-1" },
  { id: "SHP-2604-2", projectId: "P27", plan: "2026-07-24", tonnage: 85, vehicle: "25톤 트레일러×4", status: "상차", invoiceNo: "INV-2604-2" },
  { id: "SHP-2602-1", projectId: "P25", plan: "2026-07-30", tonnage: 210, vehicle: "컨테이너 선적(부산항)", status: "계획", invoiceNo: "-" },
];

// ── 유통 매입/매출 ───────────────────────────────────────────
export type DistDeal = { id: string; item: string; spec: string; buyClient: string; sellClient: string; buy: number; sell: number; date: string };
export const SEED_DIST: DistDeal[] = [
  { id: "DS-101", item: "H-BEAM", spec: "H-400×200×8/13", buyClient: "현대제철", sellClient: "대한중공업", buy: 62_400_000, sell: 71_800_000, date: "2026-07-09" },
  { id: "DS-102", item: "STEEL PLATE", spec: "PL-12t 2438×6096", buyClient: "동국제강", sellClient: "부산조선해양", buy: 48_900_000, sell: 55_200_000, date: "2026-07-11" },
  { id: "DS-103", item: "CHANNEL", spec: "C-200×80×7.5", buyClient: "포스코", sellClient: "경남철강", buy: 21_300_000, sell: 24_950_000, date: "2026-07-13" },
];

// ── 대시보드 집계용: 월별 수주/매출 추이 ────────────────────
export const MONTHLY_TREND = [
  { label: "2월", 수주: 42, 매출: 30 },
  { label: "3월", 수주: 55, 매출: 38 },
  { label: "4월", 수주: 61, 매출: 47 },
  { label: "5월", 수주: 73, 매출: 52 },
  { label: "6월", 수주: 68, 매출: 64 },
  { label: "7월", 수주: 84, 매출: 58 },
];

// ═══════════════════════════════════════════════════════════════
//  BH Cutting Plan — 1D 커팅스톡 네스팅 최적화
// ═══════════════════════════════════════════════════════════════
export type CutPiece = { id: string; label: string; length: number; qty: number };
export type StockOption = { length: number; pricePerBar: number }; // mm, 원/본

export type BarLayout = { stockLength: number; cuts: { label: string; length: number }[]; used: number; scrap: number };
export type CuttingResult = {
  bars: BarLayout[];
  barsUsed: number;
  totalStock: number; // 투입 원자재 총길이(mm)
  totalUsed: number; // 실사용(mm)
  totalScrap: number; // 잔재(mm)
  totalKerf: number; // 톱손실(mm)
  yieldPct: number; // 수율 %
  materialCost: number; // 원자재 비용(원)
};

// 기본 CP 데이터(플랜지/웹 부재 — Built-Up H Beam 전개 예시)
export const DEFAULT_PIECES: CutPiece[] = [
  { id: "f1", label: "플랜지 A", length: 5400, qty: 8 },
  { id: "f2", label: "플랜지 B", length: 4200, qty: 6 },
  { id: "w1", label: "웹 A", length: 3600, qty: 10 },
  { id: "w2", label: "웹 B", length: 2800, qty: 7 },
  { id: "s1", label: "스티프너", length: 1200, qty: 14 },
];
export const DEFAULT_STOCK: StockOption[] = [
  { length: 12000, pricePerBar: 156_000 },
  { length: 9000, pricePerBar: 118_000 },
  { length: 6000, pricePerBar: 79_000 },
];
export const DEFAULT_KERF = 5; // mm

// 부재 목록을 개별 조각으로 전개(내림차순)
function expand(pieces: CutPiece[]): { label: string; length: number }[] {
  const out: { label: string; length: number }[] = [];
  for (const p of pieces) for (let i = 0; i < p.qty; i++) out.push({ label: p.label, length: p.length });
  return out.sort((a, b) => b.length - a.length);
}

// 특정 조각 길이를 담을 수 있는 최소 원자재 길이 선택
function pickStock(len: number, stock: StockOption[]): StockOption {
  const sorted = [...stock].sort((a, b) => a.length - b.length);
  return sorted.find((s) => s.length >= len) ?? sorted[sorted.length - 1];
}

// 최적화(FFD + Best-Fit): 큰 조각부터, 남는 자투리가 가장 적은 기존 바에 배치
export function optimizeCutting(
  pieces: CutPiece[],
  stock: StockOption[],
  kerf: number,
): CuttingResult {
  const items = expand(pieces);
  const priceMap = new Map(stock.map((s) => [s.length, s.pricePerBar]));
  type OpenBar = { stockLength: number; remain: number; cuts: { label: string; length: number }[] };
  const bars: OpenBar[] = [];

  for (const it of items) {
    // 이미 열린 바 중, 담을 수 있고 남는 공간이 가장 적어지는 곳(best-fit)
    let best = -1;
    let bestRemain = Infinity;
    for (let i = 0; i < bars.length; i++) {
      const need = it.length + (bars[i].cuts.length > 0 ? kerf : 0);
      if (bars[i].remain >= need) {
        const after = bars[i].remain - need;
        if (after < bestRemain) {
          bestRemain = after;
          best = i;
        }
      }
    }
    if (best >= 0) {
      const need = it.length + (bars[best].cuts.length > 0 ? kerf : 0);
      bars[best].remain -= need;
      bars[best].cuts.push({ label: it.label, length: it.length });
    } else {
      const s = pickStock(it.length, stock);
      bars.push({ stockLength: s.length, remain: s.length - it.length, cuts: [{ label: it.label, length: it.length }] });
    }
  }

  const layouts: BarLayout[] = bars.map((b) => {
    const used = b.cuts.reduce((s, c) => s + c.length, 0);
    return { stockLength: b.stockLength, cuts: b.cuts, used, scrap: b.stockLength - used - Math.max(0, b.cuts.length - 1) * kerf };
  });
  const totalStock = layouts.reduce((s, b) => s + b.stockLength, 0);
  const totalUsed = layouts.reduce((s, b) => s + b.used, 0);
  const totalKerf = layouts.reduce((s, b) => s + Math.max(0, b.cuts.length - 1) * kerf, 0);
  const totalScrap = totalStock - totalUsed - totalKerf;
  const materialCost = layouts.reduce((s, b) => s + (priceMap.get(b.stockLength) ?? 0), 0);
  return {
    bars: layouts,
    barsUsed: layouts.length,
    totalStock,
    totalUsed,
    totalScrap,
    totalKerf,
    yieldPct: totalStock > 0 ? (totalUsed / totalStock) * 100 : 0,
    materialCost,
  };
}

// 단순안(비교용): 조각 1개당 원자재 1본 — 최적화 이전의 소박한 방식
export function naiveCutting(pieces: CutPiece[], stock: StockOption[]): CuttingResult {
  const items = expand(pieces);
  const priceMap = new Map(stock.map((s) => [s.length, s.pricePerBar]));
  const layouts: BarLayout[] = items.map((it) => {
    const s = pickStock(it.length, stock);
    return { stockLength: s.length, cuts: [{ label: it.label, length: it.length }], used: it.length, scrap: s.length - it.length };
  });
  const totalStock = layouts.reduce((s, b) => s + b.stockLength, 0);
  const totalUsed = layouts.reduce((s, b) => s + b.used, 0);
  const materialCost = layouts.reduce((s, b) => s + (priceMap.get(b.stockLength) ?? 0), 0);
  return {
    bars: layouts,
    barsUsed: layouts.length,
    totalStock,
    totalUsed,
    totalScrap: totalStock - totalUsed,
    totalKerf: 0,
    yieldPct: totalStock > 0 ? (totalUsed / totalStock) * 100 : 0,
    materialCost,
  };
}

// ── 포맷 헬퍼 ────────────────────────────────────────────────
export function fmtWon(n: number): string {
  return "₩" + Math.round(n).toLocaleString("ko-KR");
}
export function fmtEok(n: number): string {
  const eok = n / 100_000_000;
  if (Math.abs(eok) >= 1) return eok.toFixed(1) + "억";
  return (n / 10_000).toFixed(0) + "만";
}
export function fmtCur(n: number, cur: Currency): string {
  const sym = cur === "KRW" ? "₩" : cur === "USD" ? "$" : cur === "JPY" ? "¥" : "A$";
  return sym + Math.round(n).toLocaleString("ko-KR");
}
export function fmtMm(n: number): string {
  return n.toLocaleString("ko-KR") + "mm";
}

// ── 데모 상태 ────────────────────────────────────────────────
export type DemoState = {
  role: Role;
  fx: Fx[];
  projects: Project[];
  pos: PurchaseOrder[];
  workOrders: WorkOrder[];
  quality: QualityRecord[];
  claims: Claim[];
  shipments: Shipment[];
  dist: DistDeal[];
  clients: Client[];
  steelmakers: Steelmaker[];
  users: User[];
};

export const SEED_STATE: DemoState = {
  role: "ceo",
  fx: SEED_FX,
  projects: SEED_PROJECTS,
  pos: SEED_POS,
  workOrders: SEED_WORKORDERS,
  quality: SEED_QUALITY,
  claims: SEED_CLAIMS,
  shipments: SEED_SHIPMENTS,
  dist: SEED_DIST,
  clients: SEED_CLIENTS,
  steelmakers: SEED_STEELMAKERS,
  users: SEED_USERS,
};
