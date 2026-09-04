export const TODAY = "2026-09-01";

export const STAGES = [
  "거래확정",
  "배차대기",
  "배차완료",
  "상차완료",
  "운송중",
  "도착",
  "계근완료",
  "검수완료",
  "최종금액확정",
  "구매자 입금확인",
  "판매자 지급완료",
  "거래완료",
] as const;

export type StageIndex = number;

export const ITEMS = [
  "전선 스크랩",
  "황동 스크랩",
  "알루미늄 캔",
  "알루미늄 샤시",
  "알루미늄 휠",
  "스테인리스 304",
  "스테인리스 316",
  "동파이프",
  "신주",
  "납",
  "아연",
] as const;

export const GRADES_BY_ITEM: Record<string, string[]> = {
  "전선 스크랩": ["상동 1급", "중동 2급", "하동"],
  "황동 스크랩": ["황동 A급", "황동 B급", "황동 절삭분"],
  "알루미늄 캔": ["UBC A급", "UBC B급"],
  "알루미늄 샤시": ["샤시 A급", "샤시 B급"],
  "알루미늄 휠": ["휠 A급", "휠 B급"],
  "스테인리스 304": ["304 A급", "304 B급"],
  "스테인리스 316": ["316 A급", "316 B급"],
  "동파이프": ["상동 1급", "중동 2급"],
  "신주": ["신주 A급", "신주 B급"],
  "납": ["연괴 A급", "연 스크랩"],
  "아연": ["아연 A급", "아연 B급"],
};

export const ALL_GRADES = Array.from(
  new Set(Object.values(GRADES_BY_ITEM).flat())
);

export const REGIONS = [
  "경기 화성",
  "경기 시흥",
  "인천 서구",
  "충남 아산",
  "충북 청주",
  "경남 김해",
  "부산 사상",
  "대구 달서",
  "전북 익산",
  "광주 광산",
] as const;

export const CURRENT_BUYER = "제일제련";
export const CURRENT_SELLER = "대성금속";

export type ListingStatus = "승인대기" | "판매중" | "제안검토" | "거래확정" | "거래완료";

export type Listing = {
  id: string;
  code: string;
  seller: string;
  sellerPhone: string;
  item: string;
  grade: string;
  region: string;
  weightKg: number;
  askPrice: number;
  shipDate: string;
  status: ListingStatus;
  photos: number;
  memo: string;
  createdAt: string;
  channel: "판매자 직접" | "운영자 대행";
  member: boolean;
};

export type OfferStatus = "제안중" | "수락됨" | "거절됨";

export type Offer = {
  id: string;
  code: string;
  listingId: string;
  buyer: string;
  buyerPhone: string;
  qtyKg: number;
  unitPrice: number;
  terms: string;
  payTerm: string;
  memo: string;
  status: OfferStatus;
  createdAt: string;
};

export type HistoryEntry = {
  at: string;
  actor: string;
  from: string;
  to: string;
  detail: string;
};

export type Dispatch = {
  truckNo: string;
  driverName: string;
  driverPhone: string;
  carrier: string;
};

export type Weighing = {
  actualWeightKg: number;
  ticketFile: string;
  scaleName: string;
};

export type Inspection = {
  grade: string;
  lossRate: number;
  photos: number;
  note: string;
};

export type Settlement = {
  buyerPaid: boolean;
  buyerPaidAt: string;
  sellerPaid: boolean;
  sellerPaidAt: string;
};

export type Trade = {
  id: string;
  code: string;
  listingId: string;
  offerId: string;
  item: string;
  grade: string;
  region: string;
  seller: string;
  buyer: string;
  contractWeightKg: number;
  unitPrice: number;
  stage: StageIndex;
  stageEnteredAt: string;
  createdAt: string;
  dispatch: Dispatch | null;
  weighing: Weighing | null;
  inspection: Inspection | null;
  settlement: Settlement;
  history: HistoryEntry[];
};

export type Inquiry = {
  id: string;
  name: string;
  company: string;
  phone: string;
  item: string;
  memo: string;
  at: string;
  status: "신규" | "처리중" | "완료";
};

export type DemoState = {
  listings: Listing[];
  offers: Offer[];
  trades: Trade[];
  inquiries: Inquiry[];
  seq: { listing: number; offer: number; trade: number };
};

/* ---------- helpers ---------- */

export function fmt(n: number): string {
  const v = Math.round(n);
  return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function fmtKg(n: number): string {
  return fmt(n) + "kg";
}

export function fmtWon(n: number): string {
  return fmt(n) + "원";
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function stamp(base: string, hourOffset: number): string {
  const [y, m, d] = base.split("-").map(Number);
  const t = Date.UTC(y, m - 1, d, 9, 0) + hourOffset * 3600000;
  const dt = new Date(t);
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(
    dt.getUTCDate()
  )} ${pad(dt.getUTCHours())}:${pad(dt.getUTCMinutes())}`;
}

export function nowStamp(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function todayCompact(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}

export function daysSince(dateStr: string): number {
  const datePart = dateStr.slice(0, 10);
  const [y, m, d] = datePart.split("-").map(Number);
  const [ty, tm, td] = TODAY.split("-").map(Number);
  const a = Date.UTC(y, m - 1, d);
  const b = Date.UTC(ty, tm - 1, td);
  const diff = Math.round((b - a) / 86400000);
  return diff < 0 ? 0 : diff;
}

/* ---------- 최종금액 계산 ---------- */

export type Calc = {
  contractWeightKg: number;
  actualWeightKg: number | null;
  lossRate: number | null;
  lossKg: number;
  settleWeightKg: number;
  unitPrice: number;
  amount: number;
  ready: boolean;
};

export function calcFinal(t: {
  contractWeightKg: number;
  unitPrice: number;
  weighing: Weighing | null;
  inspection: Inspection | null;
}): Calc {
  const actual = t.weighing ? t.weighing.actualWeightKg : null;
  const loss = t.inspection ? t.inspection.lossRate : null;
  const baseW = actual ?? t.contractWeightKg;
  const lossKg = loss != null ? Math.round((baseW * loss) / 100) : 0;
  const settleW = baseW - lossKg;
  return {
    contractWeightKg: t.contractWeightKg,
    actualWeightKg: actual,
    lossRate: loss,
    lossKg,
    settleWeightKg: settleW,
    unitPrice: t.unitPrice,
    amount: Math.round(settleW * t.unitPrice),
    ready: actual != null && loss != null,
  };
}

/* ---------- 단계 전환 조건 ---------- */

export function stageBlockers(t: Trade, target: StageIndex): string[] {
  const miss: string[] = [];
  if (target === 2) {
    if (!t.dispatch?.truckNo) miss.push("차량번호 미입력");
    if (!t.dispatch?.driverPhone) miss.push("기사 연락처 미입력");
  }
  if (target === 6) {
    if (!t.weighing || !t.weighing.actualWeightKg) miss.push("실중량 미입력");
    if (!t.weighing || !t.weighing.ticketFile) miss.push("계근표 미첨부");
  }
  if (target === 7) {
    if (!t.inspection || !t.inspection.grade) miss.push("등급판정 미등록");
    if (!t.inspection || t.inspection.lossRate == null)
      miss.push("감량률 미입력");
    if (!t.inspection || !t.inspection.photos) miss.push("검수사진 미첨부");
  }
  if (target === 8) {
    if (!t.inspection || !t.inspection.grade || t.inspection.lossRate == null)
      miss.push("검수 결과 없음");
    if (!t.weighing || !t.weighing.actualWeightKg) miss.push("계근 결과 없음");
  }
  if (target === 10 && !t.settlement.buyerPaid) miss.push("구매자 입금 미확인");
  if (target === 11 && !t.settlement.sellerPaid) miss.push("판매자 지급 미완료");
  return miss;
}

export function nextAction(t: Trade): { text: string; alert: boolean } {
  const d = daysSince(t.stageEnteredAt);
  const suffix = d > 0 ? ` · ${d}일 경과` : " · 오늘";
  const alert = d >= 3;
  const map: Record<number, string> = {
    0: "배차 요청 대기",
    1: "배차 정보 미입력",
    2: "상차 예정 확인 필요",
    3: "운송 출발 확인 필요",
    4: "도착 예정 확인 필요",
    5: "계근표 미첨부",
    6: "검수 결과 미등록",
    7: "최종금액 확정 필요",
    8: "구매자 입금 확인 필요",
    9: "판매자 지급 필요",
    10: "거래 종결 처리 필요",
    11: "정산 완료",
  };
  if (t.stage === 11) return { text: "정산 완료", alert: false };
  return { text: map[t.stage] + suffix, alert };
}

/* ---------- seed ---------- */

type TradeSpec = {
  code: string;
  listingId: string;
  offerId: string;
  item: string;
  grade: string;
  region: string;
  seller: string;
  buyer: string;
  contractWeightKg: number;
  unitPrice: number;
  stage: number;
  start: string;
  truckNo?: string;
  driverName?: string;
  driverPhone?: string;
  carrier?: string;
  actualWeightKg?: number;
  scaleName?: string;
  inspGrade?: string;
  lossRate?: number;
  stageEnteredAt: string;
};

const STAGE_DETAIL: Record<number, string> = {
  0: "구매 제안 수락 · 거래번호 발번",
  1: "배차 요청 접수",
  2: "배차 정보 등록",
  3: "상차 완료 확인",
  4: "운송 출발",
  5: "하차지 도착 확인",
  6: "계근표 등록 · 실중량 확정",
  7: "검수 등급판정 · 감량률 확정",
  8: "정산중량 기준 최종금액 확정",
  9: "구매자 입금 확인",
  10: "판매자 지급 완료",
  11: "거래 종결",
};

const ACTOR_BY_STAGE: Record<number, string> = {
  0: "시스템",
  1: "운영자 김수현",
  2: "운영자 김수현",
  3: "현장 박정호",
  4: "현장 박정호",
  5: "현장 박정호",
  6: "계근담당 이민아",
  7: "검수담당 정태식",
  8: "운영자 김수현",
  9: "정산담당 한지우",
  10: "정산담당 한지우",
  11: "운영자 김수현",
};

function buildTrade(s: TradeSpec): Trade {
  const history: HistoryEntry[] = [];
  for (let i = 0; i <= s.stage; i++) {
    history.push({
      at: stamp(s.start, i * 9),
      actor: ACTOR_BY_STAGE[i],
      from: i === 0 ? "구매제안" : STAGES[i - 1],
      to: STAGES[i],
      detail: STAGE_DETAIL[i],
    });
  }
  const dispatch: Dispatch | null =
    s.stage >= 2 && s.truckNo
      ? {
          truckNo: s.truckNo,
          driverName: s.driverName || "",
          driverPhone: s.driverPhone || "",
          carrier: s.carrier || "",
        }
      : null;
  const weighing: Weighing | null =
    s.stage >= 6 && s.actualWeightKg
      ? {
          actualWeightKg: s.actualWeightKg,
          ticketFile: `계근표_${s.code}.jpg`,
          scaleName: s.scaleName || "",
        }
      : null;
  const inspection: Inspection | null =
    s.stage >= 7 && s.inspGrade
      ? {
          grade: s.inspGrade,
          lossRate: s.lossRate ?? 0,
          photos: 4,
          note: "이물질 혼입 정도 반영",
        }
      : null;
  return {
    id: s.code,
    code: s.code,
    listingId: s.listingId,
    offerId: s.offerId,
    item: s.item,
    grade: s.grade,
    region: s.region,
    seller: s.seller,
    buyer: s.buyer,
    contractWeightKg: s.contractWeightKg,
    unitPrice: s.unitPrice,
    stage: s.stage,
    stageEnteredAt: s.stageEnteredAt,
    createdAt: stamp(s.start, 0),
    dispatch,
    weighing,
    inspection,
    settlement: {
      buyerPaid: s.stage >= 9,
      buyerPaidAt: s.stage >= 9 ? stamp(s.start, 9 * 9) : "",
      sellerPaid: s.stage >= 10,
      sellerPaidAt: s.stage >= 10 ? stamp(s.start, 10 * 9) : "",
    },
    history,
  };
}

const TRADE_SPECS: TradeSpec[] = [
  {
    code: "TR-2026-0901-016",
    listingId: "LT-2026-0871",
    offerId: "OF-2026-0412",
    item: "전선 스크랩",
    grade: "상동 1급",
    region: "경기 화성",
    seller: "대성금속",
    buyer: "제일제련",
    contractWeightKg: 12000,
    unitPrice: 10450,
    stage: 0,
    start: "2026-09-01",
    stageEnteredAt: "2026-09-01 09:00",
  },
  {
    code: "TR-2026-0831-015",
    listingId: "LT-2026-0868",
    offerId: "OF-2026-0409",
    item: "황동 스크랩",
    grade: "황동 A급",
    region: "인천 서구",
    seller: "한신자원",
    buyer: "대륙메탈",
    contractWeightKg: 8500,
    unitPrice: 6120,
    stage: 1,
    start: "2026-08-30",
    stageEnteredAt: "2026-08-30 18:00",
  },
  {
    code: "TR-2026-0829-014",
    listingId: "LT-2026-0861",
    offerId: "OF-2026-0401",
    item: "알루미늄 샤시",
    grade: "샤시 A급",
    region: "충남 아산",
    seller: "우진메탈",
    buyer: "성원신소재",
    contractWeightKg: 21000,
    unitPrice: 2780,
    stage: 1,
    start: "2026-08-27",
    stageEnteredAt: "2026-08-27 18:00",
  },
  {
    code: "TR-2026-0828-013",
    listingId: "LT-2026-0857",
    offerId: "OF-2026-0396",
    item: "스테인리스 304",
    grade: "304 A급",
    region: "경남 김해",
    seller: "삼정산업",
    buyer: "태산제련",
    contractWeightKg: 16400,
    unitPrice: 2340,
    stage: 2,
    start: "2026-08-28",
    truckNo: "경남 81바 4207",
    driverName: "조성만",
    driverPhone: "010-3341-8802",
    carrier: "동남운수",
    stageEnteredAt: "2026-08-29 03:00",
  },
  {
    code: "TR-2026-0827-012",
    listingId: "LT-2026-0854",
    offerId: "OF-2026-0392",
    item: "전선 스크랩",
    grade: "중동 2급",
    region: "부산 사상",
    seller: "태평금속",
    buyer: "제일제련",
    contractWeightKg: 9800,
    unitPrice: 8940,
    stage: 3,
    start: "2026-08-27",
    truckNo: "부산 92사 1147",
    driverName: "윤재복",
    driverPhone: "010-7724-1180",
    carrier: "부산합동운송",
    stageEnteredAt: "2026-08-28 12:00",
  },
  {
    code: "TR-2026-0826-011",
    listingId: "LT-2026-0849",
    offerId: "OF-2026-0387",
    item: "알루미늄 휠",
    grade: "휠 A급",
    region: "대구 달서",
    seller: "동방자원",
    buyer: "성원신소재",
    contractWeightKg: 13200,
    unitPrice: 2960,
    stage: 4,
    start: "2026-08-26",
    truckNo: "대구 74어 3391",
    driverName: "임경택",
    driverPhone: "010-2210-4478",
    carrier: "달서로지스",
    stageEnteredAt: "2026-08-27 21:00",
  },
  {
    code: "TR-2026-0825-010",
    listingId: "LT-2026-0845",
    offerId: "OF-2026-0381",
    item: "동파이프",
    grade: "상동 1급",
    region: "경기 시흥",
    seller: "광명메탈",
    buyer: "한독동관",
    contractWeightKg: 6400,
    unitPrice: 10180,
    stage: 5,
    start: "2026-08-25",
    truckNo: "경기 08조 7726",
    driverName: "서동혁",
    driverPhone: "010-5518-2093",
    carrier: "시흥특송",
    stageEnteredAt: "2026-08-27 06:00",
  },
  {
    code: "TR-2026-0824-009",
    listingId: "LT-2026-0840",
    offerId: "OF-2026-0374",
    item: "황동 스크랩",
    grade: "황동 B급",
    region: "전북 익산",
    seller: "신흥산업",
    buyer: "유창금속",
    contractWeightKg: 11500,
    unitPrice: 5480,
    stage: 5,
    start: "2026-08-23",
    truckNo: "전북 63누 5514",
    driverName: "노현석",
    driverPhone: "010-4408-3327",
    carrier: "호남운수",
    stageEnteredAt: "2026-08-25 06:00",
  },
  {
    code: "TR-2026-0822-008",
    listingId: "LT-2026-0834",
    offerId: "OF-2026-0366",
    item: "전선 스크랩",
    grade: "상동 1급",
    region: "경기 화성",
    seller: "청우금속",
    buyer: "제일제련",
    contractWeightKg: 12000,
    unitPrice: 8900,
    stage: 6,
    start: "2026-08-22",
    truckNo: "경기 32바 9081",
    driverName: "강태우",
    driverPhone: "010-8817-2245",
    carrier: "화성운송",
    actualWeightKg: 11840,
    scaleName: "화성 제2계근소",
    stageEnteredAt: "2026-08-25 15:00",
  },
  {
    code: "TR-2026-0821-007",
    listingId: "LT-2026-0830",
    offerId: "OF-2026-0361",
    item: "알루미늄 캔",
    grade: "UBC A급",
    region: "충북 청주",
    seller: "영진자원",
    buyer: "성원신소재",
    contractWeightKg: 18000,
    unitPrice: 2280,
    stage: 6,
    start: "2026-08-20",
    truckNo: "충북 55고 1836",
    driverName: "최병길",
    driverPhone: "010-3092-6614",
    carrier: "중부로지스",
    actualWeightKg: 17620,
    scaleName: "청주 산단계근소",
    stageEnteredAt: "2026-08-23 15:00",
  },
  {
    code: "TR-2026-0819-006",
    listingId: "LT-2026-0826",
    offerId: "OF-2026-0354",
    item: "스테인리스 316",
    grade: "316 A급",
    region: "광주 광산",
    seller: "세림메탈",
    buyer: "태산제련",
    contractWeightKg: 7200,
    unitPrice: 2510,
    stage: 7,
    start: "2026-08-18",
    truckNo: "광주 41마 2208",
    driverName: "하정민",
    driverPhone: "010-6620-7791",
    carrier: "광산운수",
    actualWeightKg: 7085,
    scaleName: "광산 계근센터",
    inspGrade: "316 A급 확정",
    lossRate: 1.8,
    stageEnteredAt: "2026-08-24 00:00",
  },
  {
    code: "TR-2026-0817-005",
    listingId: "LT-2026-0821",
    offerId: "OF-2026-0348",
    item: "전선 스크랩",
    grade: "하동",
    region: "인천 서구",
    seller: "남부산업",
    buyer: "제일제련",
    contractWeightKg: 14300,
    unitPrice: 7640,
    stage: 8,
    start: "2026-08-16",
    truckNo: "인천 27주 4462",
    driverName: "배기훈",
    driverPhone: "010-9903-5528",
    carrier: "서구운송",
    actualWeightKg: 14075,
    scaleName: "서구 공영계근소",
    inspGrade: "하동 확정",
    lossRate: 4.2,
    stageEnteredAt: "2026-08-27 09:00",
  },
  {
    code: "TR-2026-0815-004",
    listingId: "LT-2026-0816",
    offerId: "OF-2026-0341",
    item: "납",
    grade: "연괴 A급",
    region: "경남 김해",
    seller: "다온금속",
    buyer: "유창금속",
    contractWeightKg: 9000,
    unitPrice: 2870,
    stage: 8,
    start: "2026-08-14",
    truckNo: "경남 19하 6673",
    driverName: "권오성",
    driverPhone: "010-2287-9940",
    carrier: "김해특송",
    actualWeightKg: 8940,
    scaleName: "김해 계근소",
    inspGrade: "연괴 A급 확정",
    lossRate: 0.9,
    stageEnteredAt: "2026-08-25 09:00",
  },
  {
    code: "TR-2026-0812-003",
    listingId: "LT-2026-0809",
    offerId: "OF-2026-0332",
    item: "황동 스크랩",
    grade: "황동 A급",
    region: "경기 화성",
    seller: "백호자원",
    buyer: "한독동관",
    contractWeightKg: 10600,
    unitPrice: 6340,
    stage: 9,
    start: "2026-08-11",
    truckNo: "경기 77머 1029",
    driverName: "문상철",
    driverPhone: "010-4471-3306",
    carrier: "화성운송",
    actualWeightKg: 10420,
    scaleName: "화성 제2계근소",
    inspGrade: "황동 A급 확정",
    lossRate: 2.1,
    stageEnteredAt: "2026-08-25 09:00",
  },
  {
    code: "TR-2026-0808-002",
    listingId: "LT-2026-0801",
    offerId: "OF-2026-0324",
    item: "아연",
    grade: "아연 A급",
    region: "충남 아산",
    seller: "정우메탈",
    buyer: "태산제련",
    contractWeightKg: 5400,
    unitPrice: 3620,
    stage: 10,
    start: "2026-08-07",
    truckNo: "충남 44도 8815",
    driverName: "황인수",
    driverPhone: "010-3376-2214",
    carrier: "아산로지스",
    actualWeightKg: 5362,
    scaleName: "아산 계근소",
    inspGrade: "아연 A급 확정",
    lossRate: 1.2,
    stageEnteredAt: "2026-08-27 03:00",
  },
  {
    code: "TR-2026-0803-001",
    listingId: "LT-2026-0792",
    offerId: "OF-2026-0315",
    item: "알루미늄 샤시",
    grade: "샤시 A급",
    region: "부산 사상",
    seller: "강산금속",
    buyer: "성원신소재",
    contractWeightKg: 19500,
    unitPrice: 2740,
    stage: 11,
    start: "2026-08-02",
    truckNo: "부산 30사 5507",
    driverName: "천영배",
    driverPhone: "010-8802-1173",
    carrier: "사상운수",
    actualWeightKg: 19180,
    scaleName: "사상 계근센터",
    inspGrade: "샤시 A급 확정",
    lossRate: 1.6,
    stageEnteredAt: "2026-08-26 12:00",
  },
];

const LISTINGS: Listing[] = [
  {
    id: "LT-2026-0884",
    code: "LT-2026-0884",
    seller: "대성금속",
    sellerPhone: "031-374-2280",
    item: "전선 스크랩",
    grade: "상동 1급",
    region: "경기 화성",
    weightKg: 15000,
    askPrice: 10600,
    shipDate: "2026-09-04",
    status: "판매중",
    photos: 5,
    memo: "피복 제거 완료, 드럼 단위 적재",
    createdAt: "2026-08-31 10:20",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0883",
    code: "LT-2026-0883",
    seller: "대성금속",
    sellerPhone: "031-374-2280",
    item: "동파이프",
    grade: "중동 2급",
    region: "경기 화성",
    weightKg: 4200,
    askPrice: 9350,
    shipDate: "2026-09-03",
    status: "판매중",
    photos: 3,
    memo: "배관 철거분, 절단 상태",
    createdAt: "2026-08-31 09:05",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0882",
    code: "LT-2026-0882",
    seller: "한신자원",
    sellerPhone: "032-582-4417",
    item: "황동 스크랩",
    grade: "황동 A급",
    region: "인천 서구",
    weightKg: 9600,
    askPrice: 6250,
    shipDate: "2026-09-05",
    status: "판매중",
    photos: 4,
    memo: "밸브·피팅류 위주",
    createdAt: "2026-08-30 16:40",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0881",
    code: "LT-2026-0881",
    seller: "우진메탈",
    sellerPhone: "041-548-7712",
    item: "알루미늄 샤시",
    grade: "샤시 A급",
    region: "충남 아산",
    weightKg: 23000,
    askPrice: 2820,
    shipDate: "2026-09-08",
    status: "판매중",
    photos: 6,
    memo: "재건축 철거분, 유리·고무 제거",
    createdAt: "2026-08-30 14:12",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0880",
    code: "LT-2026-0880",
    seller: "삼정산업",
    sellerPhone: "055-337-9024",
    item: "스테인리스 304",
    grade: "304 A급",
    region: "경남 김해",
    weightKg: 17500,
    askPrice: 2410,
    shipDate: "2026-09-06",
    status: "제안검토",
    photos: 4,
    memo: "판재 위주, 자성 없음 확인",
    createdAt: "2026-08-30 11:30",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0879",
    code: "LT-2026-0879",
    seller: "태평금속",
    sellerPhone: "051-317-6680",
    item: "전선 스크랩",
    grade: "중동 2급",
    region: "부산 사상",
    weightKg: 8300,
    askPrice: 9050,
    shipDate: "2026-09-04",
    status: "판매중",
    photos: 3,
    memo: "통신선 혼합분 일부 포함",
    createdAt: "2026-08-29 17:55",
    channel: "운영자 대행",
    member: false,
  },
  {
    id: "LT-2026-0878",
    code: "LT-2026-0878",
    seller: "동방자원",
    sellerPhone: "053-628-1145",
    item: "알루미늄 휠",
    grade: "휠 A급",
    region: "대구 달서",
    weightKg: 11800,
    askPrice: 3010,
    shipDate: "2026-09-07",
    status: "판매중",
    photos: 5,
    memo: "타이어·밸런스웨이트 제거 완료",
    createdAt: "2026-08-29 15:20",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0877",
    code: "LT-2026-0877",
    seller: "광명메탈",
    sellerPhone: "031-499-3320",
    item: "신주",
    grade: "신주 A급",
    region: "경기 시흥",
    weightKg: 5200,
    askPrice: 6480,
    shipDate: "2026-09-02",
    status: "판매중",
    photos: 2,
    memo: "선반 절삭 신주, 유분 소량",
    createdAt: "2026-08-29 10:08",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0876",
    code: "LT-2026-0876",
    seller: "신흥산업",
    sellerPhone: "063-841-5570",
    item: "황동 스크랩",
    grade: "황동 절삭분",
    region: "전북 익산",
    weightKg: 6700,
    askPrice: 5240,
    shipDate: "2026-09-09",
    status: "승인대기",
    photos: 3,
    memo: "절삭분 압축 베일",
    createdAt: "2026-08-31 18:32",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0875",
    code: "LT-2026-0875",
    seller: "청우금속",
    sellerPhone: "031-352-7708",
    item: "전선 스크랩",
    grade: "하동",
    region: "경기 화성",
    weightKg: 13400,
    askPrice: 7580,
    shipDate: "2026-09-05",
    status: "판매중",
    photos: 4,
    memo: "다심 케이블, 피복 미제거",
    createdAt: "2026-08-28 16:02",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0874",
    code: "LT-2026-0874",
    seller: "영진자원",
    sellerPhone: "043-262-8841",
    item: "알루미늄 캔",
    grade: "UBC A급",
    region: "충북 청주",
    weightKg: 20500,
    askPrice: 2310,
    shipDate: "2026-09-10",
    status: "판매중",
    photos: 4,
    memo: "베일 압축, 수분 관리됨",
    createdAt: "2026-08-28 13:44",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0873",
    code: "LT-2026-0873",
    seller: "세림메탈",
    sellerPhone: "062-951-3324",
    item: "스테인리스 316",
    grade: "316 A급",
    region: "광주 광산",
    weightKg: 6900,
    askPrice: 2560,
    shipDate: "2026-09-06",
    status: "판매중",
    photos: 3,
    memo: "화학플랜트 배관 철거분",
    createdAt: "2026-08-28 09:36",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0872",
    code: "LT-2026-0872",
    seller: "하나로산업",
    sellerPhone: "010-4471-9928",
    item: "납",
    grade: "연 스크랩",
    region: "경남 김해",
    weightKg: 3800,
    askPrice: 2640,
    shipDate: "2026-09-03",
    status: "승인대기",
    photos: 1,
    memo: "폐배터리 해체분 제외, 판납만",
    createdAt: "2026-08-31 15:14",
    channel: "운영자 대행",
    member: false,
  },
  {
    id: "LT-2026-0871",
    code: "LT-2026-0871",
    seller: "대성금속",
    sellerPhone: "031-374-2280",
    item: "전선 스크랩",
    grade: "상동 1급",
    region: "경기 화성",
    weightKg: 12000,
    askPrice: 10450,
    shipDate: "2026-09-02",
    status: "거래확정",
    photos: 5,
    memo: "나동선 드럼 6기",
    createdAt: "2026-08-27 11:22",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0870",
    code: "LT-2026-0870",
    seller: "미래자원",
    sellerPhone: "032-576-1180",
    item: "아연",
    grade: "아연 B급",
    region: "인천 서구",
    weightKg: 4600,
    askPrice: 3380,
    shipDate: "2026-09-11",
    status: "판매중",
    photos: 2,
    memo: "도금 잔재 포함, 등급 협의 가능",
    createdAt: "2026-08-27 10:45",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0869",
    code: "LT-2026-0869",
    seller: "강산금속",
    sellerPhone: "051-322-4419",
    item: "알루미늄 샤시",
    grade: "샤시 B급",
    region: "부산 사상",
    weightKg: 16200,
    askPrice: 2540,
    shipDate: "2026-09-12",
    status: "판매중",
    photos: 3,
    memo: "도장 샤시 혼합",
    createdAt: "2026-08-26 17:10",
    channel: "판매자 직접",
    member: true,
  },
  {
    id: "LT-2026-0868",
    code: "LT-2026-0868",
    seller: "한신자원",
    sellerPhone: "032-582-4417",
    item: "황동 스크랩",
    grade: "황동 A급",
    region: "인천 서구",
    weightKg: 8500,
    askPrice: 6120,
    shipDate: "2026-08-31",
    status: "거래확정",
    photos: 4,
    memo: "수도미터 해체분",
    createdAt: "2026-08-25 14:00",
    channel: "판매자 직접",
    member: true,
  },
];

const OFFERS: Offer[] = [
  {
    id: "OF-2026-0431",
    code: "OF-2026-0431",
    listingId: "LT-2026-0880",
    buyer: "제일제련",
    buyerPhone: "02-6402-1180",
    qtyKg: 17500,
    unitPrice: 2360,
    terms: "운송 포함 (도착도)",
    payTerm: "계근 후 3일 이내",
    memo: "자성 검사 결과 공유 요청",
    status: "제안중",
    createdAt: "2026-08-31 13:40",
  },
  {
    id: "OF-2026-0430",
    code: "OF-2026-0430",
    listingId: "LT-2026-0884",
    buyer: "한독동관",
    buyerPhone: "031-889-4420",
    qtyKg: 15000,
    unitPrice: 10380,
    terms: "현장 인수 (출고도)",
    payTerm: "검수 완료 후 즉시",
    memo: "당사 차량 배차 가능",
    status: "제안중",
    createdAt: "2026-08-31 12:05",
  },
  {
    id: "OF-2026-0429",
    code: "OF-2026-0429",
    listingId: "LT-2026-0884",
    buyer: "유창금속",
    buyerPhone: "055-231-7740",
    qtyKg: 10000,
    unitPrice: 10520,
    terms: "운송 포함 (도착도)",
    payTerm: "계근 후 3일 이내",
    memo: "분할 출고 협의 희망",
    status: "제안중",
    createdAt: "2026-08-31 11:18",
  },
  {
    id: "OF-2026-0428",
    code: "OF-2026-0428",
    listingId: "LT-2026-0883",
    buyer: "제일제련",
    buyerPhone: "02-6402-1180",
    qtyKg: 4200,
    unitPrice: 9210,
    terms: "현장 인수 (출고도)",
    payTerm: "계근 후 3일 이내",
    memo: "",
    status: "제안중",
    createdAt: "2026-08-31 10:52",
  },
  {
    id: "OF-2026-0427",
    code: "OF-2026-0427",
    listingId: "LT-2026-0882",
    buyer: "태산제련",
    buyerPhone: "054-473-2280",
    qtyKg: 9600,
    unitPrice: 6080,
    terms: "운송 포함 (도착도)",
    payTerm: "월말 정산",
    memo: "정기 물량 협의 희망",
    status: "제안중",
    createdAt: "2026-08-30 18:22",
  },
  {
    id: "OF-2026-0426",
    code: "OF-2026-0426",
    listingId: "LT-2026-0878",
    buyer: "성원신소재",
    buyerPhone: "041-663-9910",
    qtyKg: 11800,
    unitPrice: 2940,
    terms: "운송 포함 (도착도)",
    payTerm: "계근 후 3일 이내",
    memo: "",
    status: "제안중",
    createdAt: "2026-08-30 15:47",
  },
  {
    id: "OF-2026-0425",
    code: "OF-2026-0425",
    listingId: "LT-2026-0874",
    buyer: "성원신소재",
    buyerPhone: "041-663-9910",
    qtyKg: 20500,
    unitPrice: 2250,
    terms: "현장 인수 (출고도)",
    payTerm: "검수 완료 후 즉시",
    memo: "수분율 1% 이하 조건",
    status: "제안중",
    createdAt: "2026-08-29 16:30",
  },
  {
    id: "OF-2026-0424",
    code: "OF-2026-0424",
    listingId: "LT-2026-0875",
    buyer: "제일제련",
    buyerPhone: "02-6402-1180",
    qtyKg: 13400,
    unitPrice: 7420,
    terms: "운송 포함 (도착도)",
    payTerm: "계근 후 3일 이내",
    memo: "피복 감량 5% 반영 조건",
    status: "거절됨",
    createdAt: "2026-08-29 09:14",
  },
  {
    id: "OF-2026-0423",
    code: "OF-2026-0423",
    listingId: "LT-2026-0873",
    buyer: "태산제련",
    buyerPhone: "054-473-2280",
    qtyKg: 6900,
    unitPrice: 2490,
    terms: "운송 포함 (도착도)",
    payTerm: "월말 정산",
    memo: "",
    status: "제안중",
    createdAt: "2026-08-28 14:26",
  },
  {
    id: "OF-2026-0412",
    code: "OF-2026-0412",
    listingId: "LT-2026-0871",
    buyer: "제일제련",
    buyerPhone: "02-6402-1180",
    qtyKg: 12000,
    unitPrice: 10450,
    terms: "운송 포함 (도착도)",
    payTerm: "계근 후 3일 이내",
    memo: "드럼 반납 조건 협의 완료",
    status: "수락됨",
    createdAt: "2026-08-31 17:40",
  },
  {
    id: "OF-2026-0409",
    code: "OF-2026-0409",
    listingId: "LT-2026-0868",
    buyer: "대륙메탈",
    buyerPhone: "031-771-5528",
    qtyKg: 8500,
    unitPrice: 6120,
    terms: "현장 인수 (출고도)",
    payTerm: "계근 후 3일 이내",
    memo: "",
    status: "수락됨",
    createdAt: "2026-08-30 09:30",
  },
];

const INQUIRIES: Inquiry[] = [
  {
    id: "IQ-2026-0288",
    name: "정재훈",
    company: "삼우비철",
    phone: "010-3320-7741",
    item: "전선 스크랩",
    memo: "상동 월 20톤 정기 매도 문의",
    at: "2026-09-01 08:42",
    status: "신규",
  },
  {
    id: "IQ-2026-0287",
    name: "오세영",
    company: "대명금속",
    phone: "010-8827-1194",
    item: "알루미늄 휠",
    memo: "휠 8톤 즉시 출고 가능 여부",
    at: "2026-08-31 19:05",
    status: "신규",
  },
  {
    id: "IQ-2026-0286",
    name: "김하늘",
    company: "(미가입)",
    phone: "010-4402-6613",
    item: "황동 스크랩",
    memo: "공장 정리분 3톤, 방문 계근 요청",
    at: "2026-08-31 16:20",
    status: "신규",
  },
  {
    id: "IQ-2026-0285",
    name: "장민석",
    company: "성일자원",
    phone: "010-9917-3350",
    item: "스테인리스 304",
    memo: "304 판재 12톤 매입 희망",
    at: "2026-08-31 14:11",
    status: "처리중",
  },
  {
    id: "IQ-2026-0284",
    name: "류승현",
    company: "(미가입)",
    phone: "010-2264-8807",
    item: "동파이프",
    memo: "철거 현장 배관, 수량 확인 필요",
    at: "2026-08-30 17:48",
    status: "완료",
  },
];

export function seedState(): DemoState {
  return {
    listings: LISTINGS.map((l) => ({ ...l })),
    offers: OFFERS.map((o) => ({ ...o })),
    trades: TRADE_SPECS.map(buildTrade),
    inquiries: INQUIRIES.map((i) => ({ ...i })),
    seq: { listing: 884, offer: 431, trade: 16 },
  };
}

export const RECENT_ITEMS = [
  "전선 스크랩",
  "황동 스크랩",
  "알루미늄 샤시",
  "알루미늄 캔",
  "스테인리스 304",
  "동파이프",
];

export const RECENT_GRADES = [
  "상동 1급",
  "중동 2급",
  "하동",
  "황동 A급",
  "샤시 A급",
  "304 A급",
];

export const TERMS_OPTIONS = [
  "현장 인수 (출고도)",
  "운송 포함 (도착도)",
  "분할 출고",
];

export const PAY_TERM_OPTIONS = [
  "검수 완료 후 즉시",
  "계근 후 3일 이내",
  "월말 정산",
];
