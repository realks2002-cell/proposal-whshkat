// 요양병원 B2B 발주 플랫폼 — 데모 시드 데이터 (프론트 목 데이터)

export type HospitalStatus = "approved" | "pending" | "rejected";

export type Hospital = {
  id: string;
  name: string;
  bizNo: string;
  owner: string;
  contact: string;
  status: HospitalStatus;
  bizFile: string; // 사업자등록증 파일명 (데모)
  joinedAt: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  unit: string;
  basePrice: number;
};

// pricing[hospitalId][productId] = 맞춤 공급단가
export type Pricing = Record<string, Record<string, number>>;

export type OrderStatus = "발주완료" | "출고완료" | "배송중" | "배송완료";
export type SettleStatus = "미정산" | "정산완료";

export type OrderItem = { productId: string; name: string; qty: number; price: number };

export type Order = {
  id: string;
  hospitalId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  settle: SettleStatus;
  createdAt: string;
};

export const ORDER_FLOW: OrderStatus[] = ["발주완료", "출고완료", "배송중", "배송완료"];

export const CATEGORIES = ["위생·방역", "환자 케어", "의료 소모품", "영양·식이"];

export const HOSPITALS: Hospital[] = [
  { id: "h1", name: "햇살요양병원", bizNo: "123-45-67890", owner: "김보건", contact: "010-2841-1102", status: "approved", bizFile: "햇살_사업자등록증.pdf", joinedAt: "2026-03-04" },
  { id: "h2", name: "푸른요양병원", bizNo: "234-56-78901", owner: "이정민", contact: "010-3320-5567", status: "approved", bizFile: "푸른_사업자등록증.pdf", joinedAt: "2026-03-19" },
  { id: "h3", name: "해담요양병원", bizNo: "345-67-89012", owner: "박서연", contact: "010-7741-8830", status: "approved", bizFile: "해담_사업자등록증.pdf", joinedAt: "2026-04-02" },
  { id: "h4", name: "늘봄요양병원", bizNo: "456-78-90123", owner: "최준호", contact: "010-9913-2204", status: "approved", bizFile: "늘봄_사업자등록증.pdf", joinedAt: "2026-04-21" },
  { id: "h5", name: "미소요양병원", bizNo: "567-89-01234", owner: "정하늘", contact: "010-6628-7741", status: "approved", bizFile: "미소_사업자등록증.pdf", joinedAt: "2026-05-12" },
  { id: "h6", name: "온누리요양병원", bizNo: "678-90-12345", owner: "강도윤", contact: "010-5104-9982", status: "approved", bizFile: "온누리_사업자등록증.pdf", joinedAt: "2026-05-30" },
];

export const PRODUCTS: Product[] = [
  { id: "p1", name: "멸균 거즈", category: "위생·방역", unit: "1box / 100매", basePrice: 12000 },
  { id: "p2", name: "라텍스 위생장갑", category: "위생·방역", unit: "1box / 100매", basePrice: 9000 },
  { id: "p3", name: "일회용 덴탈 마스크", category: "위생·방역", unit: "1box / 50매", basePrice: 7000 },
  { id: "p4", name: "손소독제 500ml", category: "위생·방역", unit: "1통", basePrice: 8500 },
  { id: "p5", name: "성인용 기저귀(중)", category: "환자 케어", unit: "1box / 30매", basePrice: 28000 },
  { id: "p6", name: "방수 위생 패드", category: "환자 케어", unit: "1box / 50매", basePrice: 18000 },
  { id: "p7", name: "체위변경 쿠션", category: "환자 케어", unit: "1개", basePrice: 24000 },
  { id: "p8", name: "알코올 스왑", category: "의료 소모품", unit: "1box / 200매", basePrice: 6000 },
  { id: "p9", name: "일회용 주사기 10ml", category: "의료 소모품", unit: "1box / 100개", basePrice: 15000 },
  { id: "p10", name: "단백질 영양식", category: "영양·식이", unit: "1box / 24팩", basePrice: 42000 },
  { id: "p11", name: "점도 증진제", category: "영양·식이", unit: "1통 / 1kg", basePrice: 16000 },
  { id: "p12", name: "니트릴 검진장갑", category: "의료 소모품", unit: "1box / 100매", basePrice: 11000 },
];

// 병원별 맞춤단가: 승인 병원마다 다른 할인율로 시드 (병원마다 단가가 다름을 데모)
const FACTOR: Record<string, number> = { h1: 0.9, h2: 0.93, h3: 0.88, h4: 0.95, h5: 0.91, h6: 0.86 };

export function buildSeedPricing(): Pricing {
  const pricing: Pricing = {};
  for (const h of HOSPITALS) {
    if (h.status !== "approved") continue;
    const f = FACTOR[h.id] ?? 1;
    pricing[h.id] = {};
    for (const p of PRODUCTS) {
      pricing[h.id][p.id] = Math.round((p.basePrice * f) / 100) * 100;
    }
  }
  return pricing;
}

export const SEED_ORDERS: Order[] = [
  {
    id: "ORD-26060108", hospitalId: "h4", status: "배송완료", settle: "정산완료", createdAt: "2026-06-08",
    items: [
      { productId: "p5", name: "성인용 기저귀(중)", qty: 20, price: 26600 },
      { productId: "p6", name: "방수 위생 패드", qty: 10, price: 17100 },
    ], total: 20 * 26600 + 10 * 17100,
  },
  {
    id: "ORD-26060119", hospitalId: "h1", status: "배송완료", settle: "정산완료", createdAt: "2026-06-19",
    items: [
      { productId: "p1", name: "멸균 거즈", qty: 15, price: 10800 },
      { productId: "p4", name: "손소독제 500ml", qty: 12, price: 7700 },
    ], total: 15 * 10800 + 12 * 7700,
  },
  {
    id: "ORD-26060125", hospitalId: "h3", status: "배송중", settle: "미정산", createdAt: "2026-06-25",
    items: [
      { productId: "p10", name: "단백질 영양식", qty: 8, price: 36900 },
      { productId: "p11", name: "점도 증진제", qty: 6, price: 14100 },
    ], total: 8 * 36900 + 6 * 14100,
  },
  {
    id: "ORD-26060138", hospitalId: "h2", status: "출고완료", settle: "미정산", createdAt: "2026-06-28",
    items: [
      { productId: "p2", name: "라텍스 위생장갑", qty: 30, price: 8400 },
      { productId: "p3", name: "일회용 덴탈 마스크", qty: 20, price: 6500 },
    ], total: 30 * 8400 + 20 * 6500,
  },
  {
    id: "ORD-26060142", hospitalId: "h1", status: "발주완료", settle: "미정산", createdAt: "2026-06-29",
    items: [
      { productId: "p9", name: "일회용 주사기 10ml", qty: 10, price: 13500 },
      { productId: "p8", name: "알코올 스왑", qty: 15, price: 5400 },
    ], total: 10 * 13500 + 15 * 5400,
  },
];

export function formatKRW(n: number): string {
  return "₩" + n.toLocaleString("ko-KR");
}

export function priceFor(pricing: Pricing, hospitalId: string, p: Product): number {
  return pricing[hospitalId]?.[p.id] ?? p.basePrice;
}
