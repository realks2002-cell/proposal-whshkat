// 무역/수출입 통합 ERP — 데모 시드 데이터 + 타입
// 부산 소재 무역상사 가정. 일본/중국/미국 파트너. 모든 날짜는 2026년 6~7월 기준(현재월 캘린더용).

export type Lang = "ja" | "en" | "zh" | "ko";
export type Currency = "USD" | "JPY" | "CNY" | "KRW";
export type Role = "sales" | "admin";

export type QuoteStatus = "draft" | "sent" | "accepted" | "rejected";
export type PoStatus = "registered" | "producing" | "shipped" | "done";
export type ShipStatus = "booked" | "loading" | "onboard" | "arrived" | "cleared";
export type ClaimStatus = "open" | "reviewing" | "resolved";
export type MailCategory = "quote_request" | "claim" | "shipping" | "general";
export type MailStatus = "unread" | "read" | "replied" | "pending";

export interface Customer {
  id: string;
  name: string;
  country: string;
  lang: Lang;
  contact: string;
  email: string;
}

export interface Manufacturer {
  id: string;
  name: string;
  country: string;
  item: string;
}

export interface Project {
  id: string;
  code: string; // 선번 PJ-2606-001
  name: string;
  customerId: string;
  manufacturerId: string;
  incoterms: string;
  currency: Currency;
  status: "active" | "closed";
}

export interface LineItem {
  name: string;
  hsCode: string;
  qty: number;
  unit: string;
  unitPrice: number;
}

export interface Quote {
  id: string;
  no: string; // QT-2606-014
  projectId: string;
  customerId: string;
  date: string;
  validUntil: string;
  incoterms: string;
  currency: Currency;
  items: LineItem[];
  status: QuoteStatus;
  source?: "manual" | "ai"; // AI 자동 생성 표시
  memo?: string;
}

export interface PurchaseOrder {
  id: string;
  no: string; // PO-2606-022
  projectId: string;
  manufacturerId: string;
  date: string;
  dueDate: string; // 납기일
  currency: Currency;
  items: LineItem[];
  status: PoStatus;
}

export interface Shipment {
  id: string;
  no: string; // SH-2606-009
  projectId: string;
  poId?: string;
  vessel: string;
  blNo: string;
  portLoad: string;
  portDest: string;
  etd: string;
  eta: string;
  status: ShipStatus;
  ciplGenerated: boolean;
}

export interface Claim {
  id: string;
  no: string;
  projectId: string;
  date: string;
  type: string;
  status: ClaimStatus;
  description: string;
}

export interface Mail {
  id: string;
  from: string;
  fromName: string;
  customerId?: string;
  subject: string;
  lang: Lang;
  body: string;
  receivedAt: string;
  status: MailStatus;
  // AI 분석 결과 (데모: 사전 분석된 목업, 실제 구축 시 OpenAI 연동)
  aiCategory: MailCategory;
  aiSummaryKo: string;
  aiTranslationKo: string;
  aiUrgency: "high" | "normal" | "low";
  // 견적요청 메일에서 AI가 파싱한 품목(자동 견적 초안용)
  parsedItems?: LineItem[];
  daysSinceReply?: number; // 미회신 탐지용
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "sales" | "logistics" | "finance";
  active: boolean;
}

export interface DemoState {
  role: Role;
  customers: Customer[];
  manufacturers: Manufacturer[];
  projects: Project[];
  quotes: Quote[];
  orders: PurchaseOrder[];
  shipments: Shipment[];
  claims: Claim[];
  mails: Mail[];
  users: User[];
}

// ---- 시드 ----

const customers: Customer[] = [
  { id: "c1", name: "Sakura Trading Co., Ltd.", country: "일본", lang: "ja", contact: "Tanaka Hiroshi", email: "tanaka@sakura-trading.co.jp" },
  { id: "c2", name: "Golden Harvest Ltd.", country: "미국", lang: "en", contact: "Michael Brooks", email: "m.brooks@goldenharvest.com" },
  { id: "c3", name: "上海远洋贸易有限公司", country: "중국", lang: "zh", contact: "李伟", email: "liwei@shyy-trade.cn" },
  { id: "c4", name: "Pacific Rim Imports", country: "미국", lang: "en", contact: "Sarah Kim", email: "sarah@pacificrim.com" },
  { id: "c5", name: "九州産業株式会社", country: "일본", lang: "ja", contact: "Yamamoto Kenji", email: "yamamoto@kyushu-sangyo.jp" },
];

const manufacturers: Manufacturer[] = [
  { id: "m1", name: "대성정밀공업", country: "한국", item: "정밀 가공 부품" },
  { id: "m2", name: "한일밸브", country: "한국", item: "산업용 밸브" },
  { id: "m3", name: "부산스틸", country: "한국", item: "특수강 자재" },
  { id: "m4", name: "동양전자부품", country: "한국", item: "전자 커넥터" },
];

const projects: Project[] = [
  { id: "p1", code: "PJ-2606-001", name: "Sakura 정밀부품 1차", customerId: "c1", manufacturerId: "m1", incoterms: "FOB Busan", currency: "JPY", status: "active" },
  { id: "p2", code: "PJ-2606-002", name: "Golden Harvest 밸브 수출", customerId: "c2", manufacturerId: "m2", incoterms: "CIF Long Beach", currency: "USD", status: "active" },
  { id: "p3", code: "PJ-2605-014", name: "上海远洋 특수강 정기", customerId: "c3", manufacturerId: "m3", incoterms: "FOB Busan", currency: "USD", status: "active" },
  { id: "p4", code: "PJ-2606-003", name: "Pacific Rim 커넥터", customerId: "c4", manufacturerId: "m4", incoterms: "CIF Oakland", currency: "USD", status: "active" },
  { id: "p5", code: "PJ-2604-009", name: "九州産業 밸브 2차", customerId: "c5", manufacturerId: "m2", incoterms: "FOB Busan", currency: "JPY", status: "active" },
];

const quotes: Quote[] = [
  {
    id: "q1", no: "QT-2606-014", projectId: "p1", customerId: "c1", date: "2026-06-12", validUntil: "2026-07-12",
    incoterms: "FOB Busan", currency: "JPY", status: "accepted", source: "manual",
    items: [
      { name: "정밀 샤프트 A-200", hsCode: "8483.10", qty: 500, unit: "EA", unitPrice: 3200 },
      { name: "베어링 하우징 BH-12", hsCode: "8483.30", qty: 300, unit: "EA", unitPrice: 1850 },
    ],
  },
  {
    id: "q2", no: "QT-2606-018", projectId: "p2", customerId: "c2", date: "2026-06-20", validUntil: "2026-07-20",
    incoterms: "CIF Long Beach", currency: "USD", status: "accepted", source: "manual",
    items: [
      { name: "Gate Valve 6inch SS316", hsCode: "8481.80", qty: 120, unit: "EA", unitPrice: 245 },
      { name: "Ball Valve 4inch", hsCode: "8481.80", qty: 200, unit: "EA", unitPrice: 132 },
    ],
  },
  {
    id: "q3", no: "QT-2605-031", projectId: "p3", customerId: "c3", date: "2026-05-28", validUntil: "2026-06-28",
    incoterms: "FOB Busan", currency: "USD", status: "accepted", source: "manual",
    items: [
      { name: "특수강 SCM440 환봉", hsCode: "7228.30", qty: 12, unit: "TON", unitPrice: 1620 },
    ],
  },
  {
    id: "q4", no: "QT-2604-022", projectId: "p5", customerId: "c5", date: "2026-04-20", validUntil: "2026-05-20",
    incoterms: "FOB Busan", currency: "JPY", status: "accepted", source: "manual",
    items: [
      { name: "Globe Valve 3inch", hsCode: "8481.80", qty: 150, unit: "EA", unitPrice: 16800 },
    ],
  },
  {
    id: "q5", no: "QT-2606-024", projectId: "p4", customerId: "c4", date: "2026-06-24", validUntil: "2026-07-24",
    incoterms: "CIF Oakland", currency: "USD", status: "sent", source: "manual",
    items: [
      { name: "전자 커넥터 CN-44", hsCode: "8536.69", qty: 5000, unit: "EA", unitPrice: 1.15 },
    ],
  },
];

const orders: PurchaseOrder[] = [
  {
    id: "o1", no: "PO-2606-022", projectId: "p1", manufacturerId: "m1", date: "2026-06-14", dueDate: "2026-07-05",
    currency: "JPY", status: "producing",
    items: [
      { name: "정밀 샤프트 A-200", hsCode: "8483.10", qty: 500, unit: "EA", unitPrice: 2800 },
      { name: "베어링 하우징 BH-12", hsCode: "8483.30", qty: 300, unit: "EA", unitPrice: 1600 },
    ],
  },
  {
    id: "o2", no: "PO-2606-025", projectId: "p2", manufacturerId: "m2", date: "2026-06-22", dueDate: "2026-07-02",
    currency: "USD", status: "producing",
    items: [
      { name: "Gate Valve 6inch SS316", hsCode: "8481.80", qty: 120, unit: "EA", unitPrice: 198 },
      { name: "Ball Valve 4inch", hsCode: "8481.80", qty: 200, unit: "EA", unitPrice: 104 },
    ],
  },
  {
    id: "o3", no: "PO-2605-040", projectId: "p3", manufacturerId: "m3", date: "2026-05-30", dueDate: "2026-06-25",
    currency: "USD", status: "done",
    items: [{ name: "특수강 SCM440 환봉", hsCode: "7228.30", qty: 12, unit: "TON", unitPrice: 980 }],
  },
  {
    id: "o4", no: "PO-2604-031", projectId: "p5", manufacturerId: "m2", date: "2026-04-18", dueDate: "2026-06-28",
    currency: "JPY", status: "producing",
    items: [{ name: "Globe Valve 3inch", hsCode: "8481.80", qty: 150, unit: "EA", unitPrice: 14200 }],
  },
];

const shipments: Shipment[] = [
  { id: "s1", no: "SH-2605-009", projectId: "p3", poId: "o3", vessel: "HMM ROTTERDAM", blNo: "HMMU2605119", portLoad: "Busan", portDest: "Shanghai", etd: "2026-06-08", eta: "2026-06-11", status: "cleared", ciplGenerated: true },
  { id: "s2", no: "SH-2606-012", projectId: "p1", poId: "o1", vessel: "ONE COMMITMENT", blNo: "ONEY2606442", portLoad: "Busan", portDest: "Yokohama", etd: "2026-07-08", eta: "2026-07-11", status: "booked", ciplGenerated: false },
  { id: "s3", no: "SH-2606-013", projectId: "p2", poId: "o2", vessel: "MAERSK SELETAR", blNo: "MAEU2606771", portLoad: "Busan", portDest: "Long Beach", etd: "2026-07-04", eta: "2026-07-22", status: "booked", ciplGenerated: false },
  { id: "s4", no: "SH-2606-010", projectId: "p4", vessel: "EVER GIVEN", blNo: "EGLV2606330", portLoad: "Busan", portDest: "Oakland", etd: "2026-06-26", eta: "2026-07-14", status: "onboard", ciplGenerated: true },
  { id: "s5", no: "SH-2606-011", projectId: "p5", poId: "o4", vessel: "ONE HARMONY", blNo: "ONEY2606558", portLoad: "Busan", portDest: "Hakata", etd: "2026-06-30", eta: "2026-07-02", status: "loading", ciplGenerated: false },
];

const claims: Claim[] = [
  { id: "cl1", no: "CL-2606-003", projectId: "p3", date: "2026-06-18", type: "품질 불량", status: "reviewing", description: "특수강 환봉 표면 스크래치 12건 — 上海远洋 검수 반려" },
  { id: "cl2", no: "CL-2605-008", projectId: "p1", date: "2026-05-22", type: "수량 부족", status: "resolved", description: "베어링 하우징 5EA 부족분 익월 선적 합의" },
];

const mails: Mail[] = [
  {
    id: "ml1", from: "tanaka@sakura-trading.co.jp", fromName: "田中 浩 (Sakura Trading)", customerId: "c1",
    subject: "見積依頼：精密シャフト追加発注の件", lang: "ja", receivedAt: "2026-06-29 09:14", status: "unread",
    body: "いつもお世話になっております。\n精密シャフトA-200を追加で800個、ベアリングハウジングBH-12を400個、見積をお願いいたします。\n納期は8月上旬を希望します。FOB Busan建てでお願いします。",
    aiCategory: "quote_request", aiUrgency: "high",
    aiSummaryKo: "정밀 샤프트 A-200 800EA, 베어링 하우징 BH-12 400EA 추가 발주 견적 요청. 납기 8월 초 희망, FOB Busan.",
    aiTranslationKo: "늘 신세 지고 있습니다. 정밀 샤프트 A-200 800개, 베어링 하우징 BH-12 400개 견적 부탁드립니다. 납기는 8월 초 희망, FOB Busan 조건으로 부탁드립니다.",
    parsedItems: [
      { name: "정밀 샤프트 A-200", hsCode: "8483.10", qty: 800, unit: "EA", unitPrice: 3200 },
      { name: "베어링 하우징 BH-12", hsCode: "8483.30", qty: 400, unit: "EA", unitPrice: 1850 },
    ],
  },
  {
    id: "ml2", from: "liwei@shyy-trade.cn", fromName: "李伟 (上海远洋贸易)", customerId: "c3",
    subject: "关于特殊钢表面质量问题的索赔", lang: "zh", receivedAt: "2026-06-28 16:40", status: "unread",
    body: "您好，本次到货的SCM440圆钢表面有划痕，共发现12处不良。我司质检已退回，请贵司尽快处理并说明补偿方案。",
    aiCategory: "claim", aiUrgency: "high",
    aiSummaryKo: "SCM440 환봉 표면 스크래치 12건 불량으로 검수 반려. 처리 및 보상안 요청 — 클레임 건.",
    aiTranslationKo: "안녕하세요. 이번 입고된 SCM440 환봉 표면에 스크래치가 있어 총 12건 불량이 발견되었습니다. 당사 품질검사에서 반려했으니, 신속히 처리하고 보상안을 설명해 주시기 바랍니다.",
  },
  {
    id: "ml3", from: "m.brooks@goldenharvest.com", fromName: "Michael Brooks (Golden Harvest)", customerId: "c2",
    subject: "PO-2606-025 shipping schedule confirmation", lang: "en", receivedAt: "2026-06-27 23:05", status: "read",
    body: "Hi, could you confirm the ETD for our valve order? Our customer in LA needs delivery before end of July. Please advise the vessel and B/L details once booked.",
    aiCategory: "shipping", aiUrgency: "normal",
    aiSummaryKo: "PO-2606-025 밸브 주문 ETD 확인 요청. 7월 말 전 납품 필요. 선명·B/L 정보 회신 요청.",
    aiTranslationKo: "안녕하세요, 밸브 주문의 ETD를 확인해 주시겠어요? LA 고객사가 7월 말 전 납품을 필요로 합니다. 부킹되면 선명과 B/L 정보를 알려주세요.",
  },
  {
    id: "ml4", from: "sarah@pacificrim.com", fromName: "Sarah Kim (Pacific Rim)", customerId: "c4",
    subject: "Re: Connector samples follow-up", lang: "en", receivedAt: "2026-06-23 10:30", status: "pending",
    body: "We reviewed the connector samples and they look good. Waiting for your formal quotation to proceed with the PO. Please send at your earliest convenience.",
    aiCategory: "quote_request", aiUrgency: "normal",
    aiSummaryKo: "커넥터 샘플 검토 완료, 양호. 정식 견적서 회신 대기 중 — 6일째 미회신.",
    aiTranslationKo: "커넥터 샘플을 검토했고 양호합니다. PO 진행을 위해 정식 견적서를 기다리고 있습니다. 가능한 한 빨리 보내주세요.",
    daysSinceReply: 6,
    parsedItems: [
      { name: "전자 커넥터 CN-44", hsCode: "8536.69", qty: 5000, unit: "EA", unitPrice: 0.85 },
    ],
  },
  {
    id: "ml5", from: "yamamoto@kyushu-sangyo.jp", fromName: "山本 健司 (九州産業)", customerId: "c5",
    subject: "Globe Valve 納期確認のお願い", lang: "ja", receivedAt: "2026-06-21 14:12", status: "pending",
    body: "Globe Valve 3inchの納期について確認させてください。当初6月末でしたが、進捗はいかがでしょうか。",
    aiCategory: "shipping", aiUrgency: "normal",
    aiSummaryKo: "Globe Valve 3inch 납기 확인 요청. 당초 6월 말 예정 진행 상황 문의 — 8일째 미회신.",
    aiTranslationKo: "Globe Valve 3inch 납기에 대해 확인 부탁드립니다. 당초 6월 말이었는데 진행 상황은 어떤가요?",
    daysSinceReply: 8,
  },
];

const users: User[] = [
  { id: "u1", name: "김상무", email: "ceo@busantrade.co.kr", role: "admin", active: true },
  { id: "u2", name: "박영업", email: "sales1@busantrade.co.kr", role: "sales", active: true },
  { id: "u3", name: "이수출", email: "sales2@busantrade.co.kr", role: "sales", active: true },
  { id: "u4", name: "최물류", email: "logistics@busantrade.co.kr", role: "logistics", active: true },
  { id: "u5", name: "정경리", email: "finance@busantrade.co.kr", role: "finance", active: false },
];

// 역할별 권한 매트릭스 (데모: 읽기전용 시연)
export const ROLE_LABEL: Record<User["role"], string> = {
  admin: "관리자", sales: "영업", logistics: "물류", finance: "재무",
};
export const PERMISSIONS = ["견적", "발주", "선적", "클레임", "재무", "기준정보", "사용자"] as const;
export const ROLE_PERMS: Record<User["role"], Record<string, "edit" | "view" | "none">> = {
  admin: { 견적: "edit", 발주: "edit", 선적: "edit", 클레임: "edit", 재무: "edit", 기준정보: "edit", 사용자: "edit" },
  sales: { 견적: "edit", 발주: "edit", 선적: "view", 클레임: "edit", 재무: "view", 기준정보: "view", 사용자: "none" },
  logistics: { 견적: "view", 발주: "view", 선적: "edit", 클레임: "view", 재무: "none", 기준정보: "view", 사용자: "none" },
  finance: { 견적: "view", 발주: "view", 선적: "view", 클레임: "view", 재무: "edit", 기준정보: "view", 사용자: "none" },
};

export function seedState(role: Role = "sales"): DemoState {
  return {
    role,
    customers: structuredClone(customers),
    manufacturers: structuredClone(manufacturers),
    projects: structuredClone(projects),
    quotes: structuredClone(quotes),
    orders: structuredClone(orders),
    shipments: structuredClone(shipments),
    claims: structuredClone(claims),
    mails: structuredClone(mails),
    users: structuredClone(users),
  };
}

// ---- 헬퍼 ----

// 데모 기준일 — 실행 시점과 무관하게 "납기 임박/캘린더"가 항상 의미 있게 보이도록 고정
export const DEMO_TODAY = "2026-06-30";
export function demoToday(): Date {
  return new Date(DEMO_TODAY + "T00:00:00");
}
export function daysUntil(dateStr: string): number {
  const d = new Date(dateStr + "T00:00:00").getTime();
  return Math.round((d - demoToday().getTime()) / (1000 * 60 * 60 * 24));
}

export const currencySymbol: Record<Currency, string> = { USD: "$", JPY: "¥", CNY: "¥", KRW: "₩" };

export function fmtMoney(amount: number, cur: Currency): string {
  const frac = cur === "USD" ? 2 : 0;
  return currencySymbol[cur] + amount.toLocaleString("en-US", { minimumFractionDigits: frac, maximumFractionDigits: frac });
}

export function lineTotal(it: LineItem): number {
  return it.qty * it.unitPrice;
}

export function quoteTotal(q: Quote): number {
  return q.items.reduce((s, it) => s + lineTotal(it), 0);
}

export function poTotal(o: PurchaseOrder): number {
  return o.items.reduce((s, it) => s + lineTotal(it), 0);
}

export const langLabel: Record<Lang, string> = { ja: "日本語", en: "English", zh: "中文", ko: "한국어" };
export const langFlag: Record<Lang, string> = { ja: "🇯🇵", en: "🇺🇸", zh: "🇨🇳", ko: "🇰🇷" };

export const CLAIM_FLOW: ClaimStatus[] = ["open", "reviewing", "resolved"];
export const claimStatusLabel: Record<ClaimStatus, string> = { open: "접수", reviewing: "처리중", resolved: "완료" };

// 통화→KRW 환산(데모용 고정 환율) — 재무 집계 공용
export const FX_KRW: Record<Currency, number> = { USD: 1380, JPY: 9.1, CNY: 192, KRW: 1 };
export function toKRW(amount: number, cur: Currency): number {
  return Math.round(amount * (FX_KRW[cur] ?? 1));
}
