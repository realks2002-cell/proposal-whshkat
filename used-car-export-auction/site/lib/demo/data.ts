export type Role = "consumer" | "buyer" | "sales" | "admin";

export type VehicleStatus =
  | "견적신청"
  | "1차 입찰중"
  | "현장 검수중"
  | "최종 입찰중"
  | "매입가 제시"
  | "매입 확정";

export const STATUS_ORDER: VehicleStatus[] = [
  "견적신청",
  "1차 입찰중",
  "현장 검수중",
  "최종 입찰중",
  "매입가 제시",
  "매입 확정",
];

export type Bid = {
  id: string;
  buyerId: string;
  buyerName: string;
  amount: number;
  round: 1 | 2;
  at: string;
};

export type Inspection = {
  checked: string[];
  photos: string[];
  memo: string;
  startedAt: string;
  completedAt: string | null;
};

export type Offer = {
  finalBid: number;
  deduction: number;
  marginRate: number;
  margin: number;
  fee: number;
  payout: number;
  at: string;
};

export type AccidentInfo = {
  records: number;
  myRepair: number;
  otherRepair: number;
  owners: number;
  usage: string;
  flood: boolean;
};

export type Vehicle = {
  id: string;
  plate: string;
  ownerName: string;
  ownerPhone: string;
  model: string;
  year: number;
  engineCc: number;
  firstRegistered: string;
  fuel: string;
  transmission: string;
  color: string;
  mileage: number;
  note: string;
  photos: string[];
  estimate: [number, number];
  accident: AccidentInfo;
  status: VehicleStatus;
  bids: Bid[];
  inspection: Inspection | null;
  offer: Offer | null;
  round: number;
  createdAt: string;
  history: { at: string; text: string }[];
};

export type Settings = { marginRate: number; fee: number };

export type DemoState = {
  role: Role;
  vehicles: Vehicle[];
  settings: Settings;
  seq: number;
};

export const ME_BUYER = { id: "b1", name: "대성글로벌무역" };

export const BUYERS = [
  ME_BUYER,
  { id: "b2", name: "한성모터스" },
  { id: "b3", name: "유라시아통상" },
  { id: "b4", name: "KJ오토트레이딩" },
  { id: "b5", name: "삼정수출입" },
];

export type DeductionItem = {
  key: string;
  label: string;
  category: "외관·골격" | "소모품" | "실내" | "기타";
  amount: number;
};

export const DEDUCTION_ITEMS: DeductionItem[] = [
  { key: "panel", label: "외판 교환 2매 이상", category: "외관·골격", amount: 350_000 },
  { key: "frame", label: "주요 골격(사이드멤버·필러) 수리", category: "외관·골격", amount: 900_000 },
  { key: "rust", label: "하부 부식 진행", category: "외관·골격", amount: 450_000 },
  { key: "glass", label: "전면 유리 크랙", category: "외관·골격", amount: 200_000 },
  { key: "wheel", label: "휠 손상 2개 이상", category: "소모품", amount: 180_000 },
  { key: "tire", label: "타이어 4짝 마모 한계", category: "소모품", amount: 320_000 },
  { key: "oil", label: "엔진 오일 누유", category: "소모품", amount: 400_000 },
  { key: "interior", label: "실내 오염·흡연 흔적", category: "실내", amount: 250_000 },
  { key: "option", label: "옵션 누락(내비게이션·선루프)", category: "실내", amount: 300_000 },
  { key: "record", label: "정비 이력 누락", category: "기타", amount: 150_000 },
];

export const PHOTO_ANGLES = ["전면", "후면", "측면", "실내", "계기판", "엔진룸", "휠", "트렁크"];

type PlateSpec = {
  model: string;
  year: number;
  engineCc: number;
  firstRegistered: string;
  fuel: string;
  transmission: string;
  color: string;
  base: number;
};

export const PLATE_DB: Record<string, PlateSpec> = {
  "23허 4590": {
    model: "카니발 KA4 2.2 디젤 9인승",
    year: 2020,
    engineCc: 2199,
    firstRegistered: "2020-04-17",
    fuel: "디젤",
    transmission: "자동 8단",
    color: "그라비티 그레이",
    base: 24_800_000,
  },
  "45두 1102": {
    model: "티볼리 아머 1.6 가솔린",
    year: 2019,
    engineCc: 1597,
    firstRegistered: "2019-08-02",
    fuel: "가솔린",
    transmission: "자동 6단",
    color: "그랜드 화이트",
    base: 9_600_000,
  },
  "67조 8821": {
    model: "팰리세이드 LX2 2.2 디젤 AWD",
    year: 2020,
    engineCc: 2199,
    firstRegistered: "2020-11-25",
    fuel: "디젤",
    transmission: "자동 8단",
    color: "문라이트 클라우드",
    base: 28_400_000,
  },
  "81보 2277": {
    model: "쏘나타 DN8 2.0 가솔린",
    year: 2021,
    engineCc: 1998,
    firstRegistered: "2021-03-09",
    fuel: "가솔린",
    transmission: "자동 6단",
    color: "옥스포드 블루",
    base: 16_900_000,
  },
  "09수 3318": {
    model: "레이 1.0 가솔린",
    year: 2018,
    engineCc: 998,
    firstRegistered: "2018-06-14",
    fuel: "가솔린",
    transmission: "자동 4단",
    color: "밀키 베이지",
    base: 6_700_000,
  },
};

const FALLBACK_PLATES = Object.keys(PLATE_DB);

export function lookupPlate(plate: string): PlateSpec {
  const key = plate.trim();
  if (PLATE_DB[key]) return PLATE_DB[key];
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return PLATE_DB[FALLBACK_PLATES[sum % FALLBACK_PLATES.length]];
}

export function estimateRange(base: number, mileage: number): [number, number] {
  const penalty = Math.max(0, mileage - 60_000) * 22;
  const mid = Math.max(2_500_000, base - penalty);
  const low = Math.round((mid * 0.93) / 100_000) * 100_000;
  const high = Math.round((mid * 1.07) / 100_000) * 100_000;
  return [low, high];
}

export function deductionTotal(checked: string[]): number {
  return DEDUCTION_ITEMS.filter((i) => checked.includes(i.key)).reduce((s, i) => s + i.amount, 0);
}

export function topBid(v: Vehicle, round: 1 | 2): Bid | null {
  const list = v.bids.filter((b) => b.round === round);
  if (!list.length) return null;
  return list.reduce((a, b) => (b.amount > a.amount ? b : a));
}

export function computePayout(finalBid: number, deduction: number, marginRate: number, fee: number) {
  const margin = Math.round((finalBid * marginRate) / 100);
  const payout = finalBid - deduction - margin - fee;
  return { margin, payout };
}

export function won(n: number): string {
  return `${n.toLocaleString("ko-KR")}원`;
}

export function km(n: number): string {
  return `${n.toLocaleString("ko-KR")}km`;
}

const OWNER = { name: "김도현", phone: "010-4821-7734" };

function bid(id: string, buyerId: string, amount: number, round: 1 | 2, at: string): Bid {
  const b = BUYERS.find((x) => x.id === buyerId)!;
  return { id, buyerId, buyerName: b.name, amount, round, at };
}

export const SEED_VEHICLES: Vehicle[] = [
  {
    id: "v1",
    plate: "12가 3456",
    ownerName: OWNER.name,
    ownerPhone: OWNER.phone,
    model: "그랜저 IG 3.0 가솔린",
    year: 2019,
    engineCc: 2999,
    firstRegistered: "2019-05-21",
    fuel: "가솔린",
    transmission: "자동 8단",
    color: "블랙 다이아몬드",
    mileage: 68_000,
    note: "무사고이며 앞유리 우측 하단에 작은 흠집이 있습니다. 정기점검은 공식 서비스센터에서만 받았습니다.",
    photos: ["전면", "후면", "실내", "계기판"],
    estimate: [17_600_000, 20_400_000],
    accident: { records: 0, myRepair: 0, otherRepair: 0, owners: 1, usage: "자가용", flood: false },
    status: "1차 입찰중",
    bids: [
      bid("v1b1", "b2", 18_200_000, 1, "2026-07-18 10:24"),
      bid("v1b2", "b3", 18_700_000, 1, "2026-07-18 14:02"),
      bid("v1b3", "b4", 17_900_000, 1, "2026-07-19 09:11"),
    ],
    inspection: null,
    offer: null,
    round: 1,
    createdAt: "2026-07-18 09:40",
    history: [
      { at: "2026-07-18 09:40", text: "견적 신청 접수" },
      { at: "2026-07-18 10:05", text: "1차 경매 오픈 · 바이어 공개" },
      { at: "2026-07-19 09:11", text: "1차 입찰 3건 접수" },
    ],
  },
  {
    id: "v2",
    plate: "34나 5678",
    ownerName: OWNER.name,
    ownerPhone: OWNER.phone,
    model: "쏘렌토 MQ4 2.2 디젤 4WD",
    year: 2020,
    engineCc: 2151,
    firstRegistered: "2020-09-03",
    fuel: "디젤",
    transmission: "자동 8단",
    color: "실키 실버",
    mileage: 82_400,
    note: "가족용으로 사용했고 장거리 주행이 많았습니다. 타이어는 작년에 2짝 교체했습니다.",
    photos: ["전면", "측면", "실내", "트렁크", "휠"],
    estimate: [20_600_000, 23_700_000],
    accident: { records: 1, myRepair: 1_240_000, otherRepair: 0, owners: 2, usage: "자가용", flood: false },
    status: "현장 검수중",
    bids: [
      bid("v2b1", "b2", 21_300_000, 1, "2026-07-15 11:30"),
      bid("v2b2", "b3", 22_100_000, 1, "2026-07-15 16:48"),
      bid("v2b3", "b4", 21_800_000, 1, "2026-07-16 09:20"),
      bid("v2b4", "b5", 20_900_000, 1, "2026-07-16 13:55"),
    ],
    inspection: {
      checked: ["panel", "tire"],
      photos: ["전면", "후면"],
      memo: "우측 앞도어 교환 확인. 타이어 4짝 모두 마모 한계 근접.",
      startedAt: "2026-07-17 10:00",
      completedAt: null,
    },
    offer: null,
    round: 1,
    createdAt: "2026-07-15 09:12",
    history: [
      { at: "2026-07-15 09:12", text: "견적 신청 접수" },
      { at: "2026-07-15 09:40", text: "1차 경매 오픈 · 바이어 공개" },
      { at: "2026-07-16 13:55", text: "1차 입찰 4건 접수" },
      { at: "2026-07-17 10:00", text: "현장 검수 배정 · 영업팀 방문" },
    ],
  },
  {
    id: "v3",
    plate: "56다 7890",
    ownerName: OWNER.name,
    ownerPhone: OWNER.phone,
    model: "아반떼 AD 1.6 가솔린",
    year: 2017,
    engineCc: 1591,
    firstRegistered: "2017-02-28",
    fuel: "가솔린",
    transmission: "자동 6단",
    color: "폴라 화이트",
    mileage: 141_200,
    note: "출퇴근용으로 사용했습니다. 실내 흡연 이력이 있습니다.",
    photos: ["전면", "후면", "실내"],
    estimate: [7_900_000, 9_100_000],
    accident: { records: 2, myRepair: 2_180_000, otherRepair: 640_000, owners: 3, usage: "자가용", flood: false },
    status: "최종 입찰중",
    bids: [
      bid("v3b1", "b2", 8_300_000, 1, "2026-07-11 10:02"),
      bid("v3b2", "b3", 8_900_000, 1, "2026-07-11 15:26"),
      bid("v3b3", "b5", 8_600_000, 1, "2026-07-12 09:44"),
      bid("v3b4", "b3", 9_400_000, 2, "2026-07-14 11:18"),
      bid("v3b5", "b2", 9_100_000, 2, "2026-07-14 16:03"),
    ],
    inspection: {
      checked: ["panel", "tire", "interior"],
      photos: ["전면", "후면", "실내", "계기판"],
      memo: "좌측 펜더·뒷도어 교환. 타이어 전량 교체 필요. 흡연 냄새 강함.",
      startedAt: "2026-07-13 09:30",
      completedAt: "2026-07-13 11:40",
    },
    offer: null,
    round: 1,
    createdAt: "2026-07-11 08:55",
    history: [
      { at: "2026-07-11 08:55", text: "견적 신청 접수" },
      { at: "2026-07-12 09:44", text: "1차 입찰 3건 접수" },
      { at: "2026-07-13 11:40", text: "현장 검수 완료 · 감가 920,000원" },
      { at: "2026-07-13 12:00", text: "검수 결과 바이어 재송부 · 최종 경매 오픈" },
      { at: "2026-07-14 16:03", text: "최종 입찰 2건 접수" },
    ],
  },
  {
    id: "v4",
    plate: "78라 1234",
    ownerName: OWNER.name,
    ownerPhone: OWNER.phone,
    model: "스포티지 QL 2.0 디젤",
    year: 2018,
    engineCc: 1995,
    firstRegistered: "2018-07-30",
    fuel: "디젤",
    transmission: "자동 6단",
    color: "미드나잇 블랙",
    mileage: 118_900,
    note: "지방 출장이 잦아 고속 주행 위주였습니다. 하부 부식이 조금 있습니다.",
    photos: ["전면", "측면", "실내", "휠"],
    estimate: [11_400_000, 13_100_000],
    accident: { records: 1, myRepair: 870_000, otherRepair: 0, owners: 2, usage: "자가용", flood: false },
    status: "매입가 제시",
    bids: [
      bid("v4b1", "b3", 11_900_000, 1, "2026-07-08 10:40"),
      bid("v4b2", "b4", 12_200_000, 1, "2026-07-08 14:15"),
      bid("v4b3", "b2", 11_600_000, 1, "2026-07-09 09:02"),
      bid("v4b4", "b4", 12_600_000, 2, "2026-07-12 10:22"),
      bid("v4b5", "b3", 12_350_000, 2, "2026-07-12 15:47"),
    ],
    inspection: {
      checked: ["wheel", "record", "rust"],
      photos: ["전면", "후면", "휠", "엔진룸"],
      memo: "휠 2개 기스, 하부 부식 진행. 정비 이력 일부 확인 불가.",
      startedAt: "2026-07-10 13:00",
      completedAt: "2026-07-10 15:20",
    },
    offer: {
      finalBid: 12_600_000,
      deduction: 780_000,
      marginRate: 6,
      margin: 756_000,
      fee: 200_000,
      payout: 10_864_000,
      at: "2026-07-13 09:30",
    },
    round: 1,
    createdAt: "2026-07-08 09:20",
    history: [
      { at: "2026-07-08 09:20", text: "견적 신청 접수" },
      { at: "2026-07-09 09:02", text: "1차 입찰 3건 접수" },
      { at: "2026-07-10 15:20", text: "현장 검수 완료 · 감가 780,000원" },
      { at: "2026-07-12 15:47", text: "최종 입찰 2건 접수" },
      { at: "2026-07-13 09:30", text: "매입가 제시 10,864,000원" },
    ],
  },
  {
    id: "v5",
    plate: "90마 5678",
    ownerName: OWNER.name,
    ownerPhone: OWNER.phone,
    model: "K5 DL3 2.0 가솔린",
    year: 2021,
    engineCc: 1999,
    firstRegistered: "2021-01-19",
    fuel: "가솔린",
    transmission: "자동 6단",
    color: "스노우 화이트 펄",
    mileage: 45_300,
    note: "무사고 1인 신조 차량입니다. 실내 흡연 이력 없습니다.",
    photos: ["전면", "후면", "측면", "실내", "계기판"],
    estimate: [18_700_000, 21_500_000],
    accident: { records: 0, myRepair: 0, otherRepair: 0, owners: 1, usage: "자가용", flood: false },
    status: "매입 확정",
    bids: [
      bid("v5b1", "b2", 18_900_000, 1, "2026-07-01 10:14"),
      bid("v5b2", "b5", 19_200_000, 1, "2026-07-01 16:30"),
      bid("v5b3", "b1", 19_050_000, 1, "2026-07-02 09:48"),
      bid("v5b4", "b5", 19_800_000, 2, "2026-07-05 11:05"),
      bid("v5b5", "b1", 19_600_000, 2, "2026-07-05 14:21"),
    ],
    inspection: {
      checked: ["interior", "glass"],
      photos: ["전면", "후면", "실내", "계기판", "엔진룸"],
      memo: "전면 유리 우측 크랙. 실내 경미한 오염 외 양호.",
      startedAt: "2026-07-03 10:00",
      completedAt: "2026-07-03 11:35",
    },
    offer: {
      finalBid: 19_800_000,
      deduction: 450_000,
      marginRate: 6,
      margin: 1_188_000,
      fee: 200_000,
      payout: 17_962_000,
      at: "2026-07-06 09:10",
    },
    round: 1,
    createdAt: "2026-07-01 09:05",
    history: [
      { at: "2026-07-01 09:05", text: "견적 신청 접수" },
      { at: "2026-07-02 09:48", text: "1차 입찰 3건 접수" },
      { at: "2026-07-03 11:35", text: "현장 검수 완료 · 감가 450,000원" },
      { at: "2026-07-05 14:21", text: "최종 입찰 2건 접수" },
      { at: "2026-07-06 09:10", text: "매입가 제시 17,962,000원" },
      { at: "2026-07-06 18:22", text: "고객 매입 동의 · 거래 확정" },
    ],
  },
];

export const SEED: DemoState = {
  role: "consumer",
  vehicles: SEED_VEHICLES,
  settings: { marginRate: 6, fee: 200_000 },
  seq: 100,
};
