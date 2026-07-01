// 동일산업 그룹 통합구매 B2B 플랫폼 — 데모 시드 데이터 (프론트 목 데이터)
// 모델: 전국 계열사(자재부서)가 구매요청 → 본사 구매팀(중앙구매)이 집계·통합발주

export type AffiliateStatus = "approved" | "pending" | "rejected";

export type Affiliate = {
  id: string;
  name: string;
  bizNo: string;
  owner: string;   // 자재부서 담당
  contact: string;
  region: string;  // 지역(전국 분산)
  grade: string;   // 단가 정책 기준 등급
  status: AffiliateStatus;
  bizFile: string;
  joinedAt: string;
};

export type Product = {
  id: string;
  code: string; // 품번
  name: string;
  category: string;
  spec: string;
  unit: string;
  moq: number;
  basePrice: number;
};

// pricing[affiliateId][productId] = 계열사별 적용 단가
export type Pricing = Record<string, Record<string, number>>;

export type OrderStatus = "요청접수" | "발주완료" | "배송중" | "입고완료";
export type SettleStatus = "미정산" | "정산완료";

export type OrderItem = { productId: string; code: string; name: string; qty: number; price: number };

// Order = 한 건의 구매요청(요청번호 PR-)
export type Order = {
  id: string;
  affiliateId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  settle: SettleStatus;
  createdAt: string;
};

export const ORDER_FLOW: OrderStatus[] = ["요청접수", "발주완료", "배송중", "입고완료"];

export const CATEGORIES = ["체결·고정", "구동·전동", "센서·제어", "원자재·소재"];

export const AFFILIATES: Affiliate[] = [
  { id: "c1", name: "대성정밀(주)", bizNo: "201-81-45012", owner: "김태성", contact: "031-441-2201", region: "경기", grade: "VIP", status: "approved", bizFile: "대성정밀_사업자등록증.pdf", joinedAt: "2026-02-11" },
  { id: "c2", name: "한일기계공업", bizNo: "312-86-30144", owner: "이정훈", contact: "032-555-1180", region: "인천", grade: "A", status: "approved", bizFile: "한일기계_사업자등록증.pdf", joinedAt: "2026-02-27" },
  { id: "c3", name: "동양테크놀로지", bizNo: "124-87-66021", owner: "박서진", contact: "055-264-7740", region: "경남", grade: "A", status: "approved", bizFile: "동양테크_사업자등록증.pdf", joinedAt: "2026-03-15" },
  { id: "c4", name: "우진산업", bizNo: "608-81-22039", owner: "최민호", contact: "051-323-9912", region: "부산", grade: "B", status: "approved", bizFile: "우진산업_사업자등록증.pdf", joinedAt: "2026-04-03" },
  { id: "c5", name: "세아메탈", bizNo: "514-85-71028", owner: "정하늘", contact: "053-588-3360", region: "대구", grade: "B", status: "approved", bizFile: "세아메탈_사업자등록증.pdf", joinedAt: "2026-05-09" },
  { id: "c6", name: "광성ENG", bizNo: "220-88-14507", owner: "강도윤", contact: "070-4102-8821", region: "충북", grade: "신규", status: "approved", bizFile: "광성ENG_사업자등록증.pdf", joinedAt: "2026-06-01" },
];

export const PRODUCTS: Product[] = [
  { id: "p1", code: "BLT-M10-40", name: "육각 볼트 M10×40", category: "체결·고정", spec: "SCM435 / 흑색 산화", unit: "1box / 200ea", moq: 1, basePrice: 18000 },
  { id: "p2", code: "WSH-SP-M10", name: "스프링 와셔 M10", category: "체결·고정", spec: "SUS304", unit: "1box / 500ea", moq: 1, basePrice: 9500 },
  { id: "p3", code: "NUT-INS-M8", name: "인서트 너트 M8", category: "체결·고정", spec: "황동 / 니켈도금", unit: "1box / 300ea", moq: 2, basePrice: 21000 },
  { id: "p4", code: "BRG-6204-ZZ", name: "딥그루브 볼베어링 6204ZZ", category: "구동·전동", spec: "20×47×14 / 양실드", unit: "1ea", moq: 5, basePrice: 7800 },
  { id: "p5", code: "BLT-TMG-200", name: "타이밍 벨트 200-S3M", category: "구동·전동", spec: "네오프렌 / 폭 9mm", unit: "1ea", moq: 5, basePrice: 12500 },
  { id: "p6", code: "MTR-GR-60W", name: "AC 기어드 모터 60W", category: "구동·전동", spec: "감속비 1:30 / 단상 220V", unit: "1ea", moq: 1, basePrice: 86000 },
  { id: "p7", code: "RAL-LM-400", name: "리니어 가이드 레일 400mm", category: "구동·전동", spec: "HGR15 / SUS", unit: "1ea", moq: 2, basePrice: 54000 },
  { id: "p8", code: "SNS-PRX-PNP", name: "근접 센서 PNP M12", category: "센서·제어", spec: "감지거리 4mm / NO", unit: "1ea", moq: 3, basePrice: 16500 },
  { id: "p9", code: "SNS-PHO-R20", name: "광전 센서 회귀반사형", category: "센서·제어", spec: "감지거리 2m / NPN", unit: "1ea", moq: 3, basePrice: 23000 },
  { id: "p10", code: "PLC-DI-16", name: "PLC 입력 모듈 16점", category: "센서·제어", spec: "DC24V / 소스타입", unit: "1ea", moq: 1, basePrice: 132000 },
  { id: "p11", code: "ALP-4040-6", name: "알루미늄 프로파일 40×40", category: "원자재·소재", spec: "6063-T5 / 길이 6m", unit: "1본 / 6m", moq: 4, basePrice: 28000 },
  { id: "p12", code: "STL-304-15", name: "SUS304 강판 1.5T", category: "원자재·소재", spec: "1219×2438 / #4 헤어라인", unit: "1매", moq: 2, basePrice: 96000 },
];

// 계열사별 적용단가: 등급에 따라 다른 할인율로 시드
const FACTOR: Record<string, number> = { c1: 0.82, c2: 0.88, c3: 0.9, c4: 0.93, c5: 0.94, c6: 0.98 };

export function buildSeedPricing(): Pricing {
  const pricing: Pricing = {};
  for (const c of AFFILIATES) {
    if (c.status !== "approved") continue;
    const f = FACTOR[c.id] ?? 1;
    pricing[c.id] = {};
    for (const p of PRODUCTS) {
      pricing[c.id][p.id] = Math.round((p.basePrice * f) / 100) * 100;
    }
  }
  return pricing;
}

// 여러 계열사가 같은 품목을 요청한 상황을 보이도록 시드 (통합 수요 집계 데모)
export const SEED_ORDERS: Order[] = [
  {
    id: "PR-26060108", affiliateId: "c4", status: "입고완료", settle: "정산완료", createdAt: "2026-06-08",
    items: [
      { productId: "p1", code: "BLT-M10-40", name: "육각 볼트 M10×40", qty: 12, price: 16700 },
      { productId: "p8", code: "SNS-PRX-PNP", name: "근접 센서 PNP M12", qty: 8, price: 15300 },
    ], total: 12 * 16700 + 8 * 15300,
  },
  {
    id: "PR-26060119", affiliateId: "c1", status: "입고완료", settle: "정산완료", createdAt: "2026-06-19",
    items: [
      { productId: "p4", code: "BRG-6204-ZZ", name: "딥그루브 볼베어링 6204ZZ", qty: 40, price: 6400 },
      { productId: "p11", code: "ALP-4040-6", name: "알루미늄 프로파일 40×40", qty: 18, price: 23000 },
    ], total: 40 * 6400 + 18 * 23000,
  },
  {
    id: "PR-26060125", affiliateId: "c3", status: "배송중", settle: "미정산", createdAt: "2026-06-25",
    items: [
      { productId: "p11", code: "ALP-4040-6", name: "알루미늄 프로파일 40×40", qty: 20, price: 25200 },
      { productId: "p4", code: "BRG-6204-ZZ", name: "딥그루브 볼베어링 6204ZZ", qty: 25, price: 7000 },
    ], total: 20 * 25200 + 25 * 7000,
  },
  {
    id: "PR-26060138", affiliateId: "c2", status: "발주완료", settle: "미정산", createdAt: "2026-06-28",
    items: [
      { productId: "p8", code: "SNS-PRX-PNP", name: "근접 센서 PNP M12", qty: 20, price: 14500 },
      { productId: "p1", code: "BLT-M10-40", name: "육각 볼트 M10×40", qty: 15, price: 15800 },
    ], total: 20 * 14500 + 15 * 15800,
  },
  {
    id: "PR-26060142", affiliateId: "c5", status: "요청접수", settle: "미정산", createdAt: "2026-06-29",
    items: [
      { productId: "p8", code: "SNS-PRX-PNP", name: "근접 센서 PNP M12", qty: 15, price: 15500 },
      { productId: "p4", code: "BRG-6204-ZZ", name: "딥그루브 볼베어링 6204ZZ", qty: 30, price: 7300 },
    ], total: 15 * 15500 + 30 * 7300,
  },
];

export function formatKRW(n: number): string {
  return "₩" + n.toLocaleString("ko-KR");
}

export function priceFor(pricing: Pricing, affiliateId: string, p: Product): number {
  return pricing[affiliateId]?.[p.id] ?? p.basePrice;
}
