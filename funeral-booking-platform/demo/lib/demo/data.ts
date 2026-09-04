export type RoomStatus = "available" | "closing" | "occupied";

export type Room = {
  id: string;
  name: string;
  pyeong: number;
  capacity: number;
  dailyFee: number;
  parlorFee: number;
};

export type Hall = {
  id: string;
  name: string;
  sido: string;
  sigungu: string;
  address: string;
  phone: string;
  tags: string[];
  parking: number;
  crematoryMin: number;
  rooms: Room[];
  facilities: string[];
  note: string;
};

export const REGIONS: { sido: string; sigungu: string[] }[] = [
  { sido: "서울특별시", sigungu: ["강남구", "서초구", "송파구", "마포구", "노원구", "은평구"] },
  { sido: "경기도", sigungu: ["성남시 분당구", "고양시 일산동구", "수원시 영통구", "용인시 수지구", "부천시"] },
  { sido: "인천광역시", sigungu: ["연수구", "부평구", "남동구"] },
  { sido: "부산광역시", sigungu: ["해운대구", "부산진구", "동래구"] },
  { sido: "대전광역시", sigungu: ["서구", "유성구"] },
  { sido: "대구광역시", sigungu: ["수성구", "달서구"] },
];

export const HALLS: Hall[] = [
  {
    id: "h-cheongdam",
    name: "청담추모관 장례식장",
    sido: "서울특별시",
    sigungu: "강남구",
    address: "서울특별시 강남구 삼성로 512",
    phone: "02-541-0119",
    tags: ["24시간 상담", "발인버스 보유", "주차 무료"],
    parking: 180,
    crematoryMin: 22,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "수유실", "장애인 화장실"],
    note: "지하 1층 접객실 별도 운영, 조문객 100명 이상 시 사전 협의",
    rooms: [
      { id: "h-cheongdam-1", name: "특1호실", pyeong: 62, capacity: 120, dailyFee: 1_800_000, parlorFee: 450_000 },
      { id: "h-cheongdam-2", name: "1호실", pyeong: 44, capacity: 80, dailyFee: 1_200_000, parlorFee: 350_000 },
      { id: "h-cheongdam-3", name: "2호실", pyeong: 31, capacity: 55, dailyFee: 850_000, parlorFee: 280_000 },
      { id: "h-cheongdam-4", name: "3호실", pyeong: 24, capacity: 40, dailyFee: 640_000, parlorFee: 240_000 },
    ],
  },
  {
    id: "h-seocho",
    name: "서초 하늘품 장례문화원",
    sido: "서울특별시",
    sigungu: "서초구",
    address: "서울특별시 서초구 반포대로 222",
    phone: "02-590-0119",
    tags: ["빈소 6실", "지하 주차", "리무진 상시"],
    parking: 140,
    crematoryMin: 28,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "접객 도우미 상주"],
    note: "발인 당일 오전 5시부터 운구 동선 통제",
    rooms: [
      { id: "h-seocho-1", name: "특1호실", pyeong: 55, capacity: 100, dailyFee: 1_600_000, parlorFee: 420_000 },
      { id: "h-seocho-2", name: "1호실", pyeong: 38, capacity: 70, dailyFee: 1_050_000, parlorFee: 320_000 },
      { id: "h-seocho-3", name: "2호실", pyeong: 28, capacity: 48, dailyFee: 780_000, parlorFee: 260_000 },
    ],
  },
  {
    id: "h-songpa",
    name: "송파 은하수 장례식장",
    sido: "서울특별시",
    sigungu: "송파구",
    address: "서울특별시 송파구 올림픽로 300",
    phone: "02-2143-0119",
    tags: ["빈소 8실", "역세권", "무료 셔틀"],
    parking: 220,
    crematoryMin: 35,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "수유실"],
    note: "주말 발인 예약은 3일 전 마감",
    rooms: [
      { id: "h-songpa-1", name: "특1호실", pyeong: 58, capacity: 110, dailyFee: 1_500_000, parlorFee: 400_000 },
      { id: "h-songpa-2", name: "특2호실", pyeong: 50, capacity: 90, dailyFee: 1_300_000, parlorFee: 360_000 },
      { id: "h-songpa-3", name: "1호실", pyeong: 34, capacity: 60, dailyFee: 900_000, parlorFee: 300_000 },
      { id: "h-songpa-4", name: "2호실", pyeong: 26, capacity: 44, dailyFee: 700_000, parlorFee: 250_000 },
      { id: "h-songpa-5", name: "3호실", pyeong: 22, capacity: 36, dailyFee: 580_000, parlorFee: 220_000 },
    ],
  },
  {
    id: "h-mapo",
    name: "마포 온누리 장례식장",
    sido: "서울특별시",
    sigungu: "마포구",
    address: "서울특별시 마포구 월드컵로 190",
    phone: "02-333-0119",
    tags: ["소규모 가족장", "주차 무료"],
    parking: 90,
    crematoryMin: 30,
    facilities: ["엘리베이터", "유족 휴게실"],
    note: "가족장 전용 빈소 2실 운영",
    rooms: [
      { id: "h-mapo-1", name: "1호실", pyeong: 30, capacity: 52, dailyFee: 880_000, parlorFee: 290_000 },
      { id: "h-mapo-2", name: "2호실", pyeong: 21, capacity: 34, dailyFee: 560_000, parlorFee: 210_000 },
      { id: "h-mapo-3", name: "가족실", pyeong: 14, capacity: 20, dailyFee: 380_000, parlorFee: 160_000 },
    ],
  },
  {
    id: "h-nowon",
    name: "노원 참사랑 장례문화원",
    sido: "서울특별시",
    sigungu: "노원구",
    address: "서울특별시 노원구 동일로 1300",
    phone: "02-951-0119",
    tags: ["24시간 상담", "발인버스 보유"],
    parking: 110,
    crematoryMin: 40,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-nowon-1", name: "특1호실", pyeong: 46, capacity: 84, dailyFee: 1_150_000, parlorFee: 330_000 },
      { id: "h-nowon-2", name: "1호실", pyeong: 29, capacity: 50, dailyFee: 760_000, parlorFee: 260_000 },
      { id: "h-nowon-3", name: "2호실", pyeong: 20, capacity: 32, dailyFee: 520_000, parlorFee: 200_000 },
    ],
  },
  {
    id: "h-eunpyeong",
    name: "은평 소망 장례식장",
    sido: "서울특별시",
    sigungu: "은평구",
    address: "서울특별시 은평구 통일로 1050",
    phone: "02-385-0119",
    tags: ["주차 무료", "합리적 비용"],
    parking: 75,
    crematoryMin: 26,
    facilities: ["유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-eunpyeong-1", name: "1호실", pyeong: 33, capacity: 58, dailyFee: 820_000, parlorFee: 270_000 },
      { id: "h-eunpyeong-2", name: "2호실", pyeong: 23, capacity: 38, dailyFee: 590_000, parlorFee: 220_000 },
    ],
  },
  {
    id: "h-bundang",
    name: "분당 정든 장례문화원",
    sido: "경기도",
    sigungu: "성남시 분당구",
    address: "경기도 성남시 분당구 서현로 220",
    phone: "031-708-0119",
    tags: ["빈소 7실", "지하 주차", "무료 셔틀"],
    parking: 200,
    crematoryMin: 25,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "수유실", "장애인 화장실"],
    note: "접객실 좌석 최대 160석",
    rooms: [
      { id: "h-bundang-1", name: "특1호실", pyeong: 60, capacity: 115, dailyFee: 1_400_000, parlorFee: 380_000 },
      { id: "h-bundang-2", name: "1호실", pyeong: 40, capacity: 72, dailyFee: 980_000, parlorFee: 300_000 },
      { id: "h-bundang-3", name: "2호실", pyeong: 27, capacity: 46, dailyFee: 720_000, parlorFee: 240_000 },
      { id: "h-bundang-4", name: "3호실", pyeong: 19, capacity: 30, dailyFee: 490_000, parlorFee: 190_000 },
    ],
  },
  {
    id: "h-ilsan",
    name: "일산 백석 추모관",
    sido: "경기도",
    sigungu: "고양시 일산동구",
    address: "경기도 고양시 일산동구 중앙로 1200",
    phone: "031-904-0119",
    tags: ["24시간 상담", "리무진 상시"],
    parking: 160,
    crematoryMin: 32,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-ilsan-1", name: "특1호실", pyeong: 52, capacity: 95, dailyFee: 1_250_000, parlorFee: 350_000 },
      { id: "h-ilsan-2", name: "1호실", pyeong: 35, capacity: 62, dailyFee: 860_000, parlorFee: 280_000 },
      { id: "h-ilsan-3", name: "2호실", pyeong: 24, capacity: 40, dailyFee: 620_000, parlorFee: 230_000 },
    ],
  },
  {
    id: "h-yeongtong",
    name: "영통 세인트 장례식장",
    sido: "경기도",
    sigungu: "수원시 영통구",
    address: "경기도 수원시 영통구 광교로 145",
    phone: "031-273-0119",
    tags: ["신축 시설", "주차 무료"],
    parking: 130,
    crematoryMin: 34,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "수유실"],
    note: "2024년 리모델링 완료",
    rooms: [
      { id: "h-yeongtong-1", name: "특1호실", pyeong: 48, capacity: 88, dailyFee: 1_180_000, parlorFee: 330_000 },
      { id: "h-yeongtong-2", name: "1호실", pyeong: 32, capacity: 56, dailyFee: 800_000, parlorFee: 270_000 },
      { id: "h-yeongtong-3", name: "2호실", pyeong: 22, capacity: 36, dailyFee: 560_000, parlorFee: 210_000 },
    ],
  },
  {
    id: "h-suji",
    name: "수지 하늘뜰 장례식장",
    sido: "경기도",
    sigungu: "용인시 수지구",
    address: "경기도 용인시 수지구 포은대로 500",
    phone: "031-263-0119",
    tags: ["소규모 가족장", "합리적 비용"],
    parking: 85,
    crematoryMin: 38,
    facilities: ["유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-suji-1", name: "1호실", pyeong: 30, capacity: 50, dailyFee: 740_000, parlorFee: 250_000 },
      { id: "h-suji-2", name: "2호실", pyeong: 20, capacity: 32, dailyFee: 500_000, parlorFee: 200_000 },
    ],
  },
  {
    id: "h-bucheon",
    name: "부천 영락 장례문화원",
    sido: "경기도",
    sigungu: "부천시",
    address: "경기도 부천시 길주로 210",
    phone: "032-329-0119",
    tags: ["빈소 6실", "발인버스 보유"],
    parking: 120,
    crematoryMin: 29,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-bucheon-1", name: "특1호실", pyeong: 45, capacity: 82, dailyFee: 1_100_000, parlorFee: 320_000 },
      { id: "h-bucheon-2", name: "1호실", pyeong: 30, capacity: 52, dailyFee: 760_000, parlorFee: 260_000 },
      { id: "h-bucheon-3", name: "2호실", pyeong: 21, capacity: 34, dailyFee: 540_000, parlorFee: 200_000 },
    ],
  },
  {
    id: "h-yeonsu",
    name: "연수 청연 장례식장",
    sido: "인천광역시",
    sigungu: "연수구",
    address: "인천광역시 연수구 컨벤시아대로 165",
    phone: "032-833-0119",
    tags: ["신축 시설", "무료 셔틀"],
    parking: 140,
    crematoryMin: 27,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "수유실"],
    note: "",
    rooms: [
      { id: "h-yeonsu-1", name: "특1호실", pyeong: 50, capacity: 90, dailyFee: 1_120_000, parlorFee: 310_000 },
      { id: "h-yeonsu-2", name: "1호실", pyeong: 33, capacity: 58, dailyFee: 780_000, parlorFee: 260_000 },
      { id: "h-yeonsu-3", name: "2호실", pyeong: 23, capacity: 38, dailyFee: 540_000, parlorFee: 200_000 },
    ],
  },
  {
    id: "h-bupyeong",
    name: "부평 성심 장례문화원",
    sido: "인천광역시",
    sigungu: "부평구",
    address: "인천광역시 부평구 부평대로 300",
    phone: "032-505-0119",
    tags: ["24시간 상담", "주차 무료"],
    parking: 95,
    crematoryMin: 33,
    facilities: ["엘리베이터", "유족 휴게실"],
    note: "",
    rooms: [
      { id: "h-bupyeong-1", name: "1호실", pyeong: 36, capacity: 64, dailyFee: 820_000, parlorFee: 270_000 },
      { id: "h-bupyeong-2", name: "2호실", pyeong: 25, capacity: 42, dailyFee: 580_000, parlorFee: 220_000 },
    ],
  },
  {
    id: "h-namdong",
    name: "남동 예원 장례식장",
    sido: "인천광역시",
    sigungu: "남동구",
    address: "인천광역시 남동구 남동대로 780",
    phone: "032-465-0119",
    tags: ["합리적 비용", "발인버스 보유"],
    parking: 80,
    crematoryMin: 31,
    facilities: ["유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-namdong-1", name: "1호실", pyeong: 31, capacity: 54, dailyFee: 720_000, parlorFee: 250_000 },
      { id: "h-namdong-2", name: "2호실", pyeong: 20, capacity: 32, dailyFee: 480_000, parlorFee: 190_000 },
    ],
  },
  {
    id: "h-haeundae",
    name: "해운대 바다마루 장례식장",
    sido: "부산광역시",
    sigungu: "해운대구",
    address: "부산광역시 해운대구 센텀중앙로 90",
    phone: "051-742-0119",
    tags: ["빈소 7실", "지하 주차", "리무진 상시"],
    parking: 170,
    crematoryMin: 24,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "수유실"],
    note: "",
    rooms: [
      { id: "h-haeundae-1", name: "특1호실", pyeong: 54, capacity: 98, dailyFee: 1_300_000, parlorFee: 350_000 },
      { id: "h-haeundae-2", name: "1호실", pyeong: 37, capacity: 66, dailyFee: 880_000, parlorFee: 280_000 },
      { id: "h-haeundae-3", name: "2호실", pyeong: 26, capacity: 44, dailyFee: 640_000, parlorFee: 230_000 },
      { id: "h-haeundae-4", name: "3호실", pyeong: 18, capacity: 28, dailyFee: 450_000, parlorFee: 180_000 },
    ],
  },
  {
    id: "h-busanjin",
    name: "서면 한마음 장례문화원",
    sido: "부산광역시",
    sigungu: "부산진구",
    address: "부산광역시 부산진구 중앙대로 700",
    phone: "051-808-0119",
    tags: ["역세권", "24시간 상담"],
    parking: 100,
    crematoryMin: 36,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-busanjin-1", name: "특1호실", pyeong: 44, capacity: 80, dailyFee: 1_050_000, parlorFee: 310_000 },
      { id: "h-busanjin-2", name: "1호실", pyeong: 30, capacity: 52, dailyFee: 700_000, parlorFee: 250_000 },
      { id: "h-busanjin-3", name: "2호실", pyeong: 21, capacity: 34, dailyFee: 500_000, parlorFee: 200_000 },
    ],
  },
  {
    id: "h-dongnae",
    name: "동래 명륜 장례식장",
    sido: "부산광역시",
    sigungu: "동래구",
    address: "부산광역시 동래구 충렬대로 210",
    phone: "051-555-0119",
    tags: ["소규모 가족장", "주차 무료"],
    parking: 70,
    crematoryMin: 39,
    facilities: ["유족 휴게실"],
    note: "",
    rooms: [
      { id: "h-dongnae-1", name: "1호실", pyeong: 28, capacity: 48, dailyFee: 660_000, parlorFee: 240_000 },
      { id: "h-dongnae-2", name: "2호실", pyeong: 19, capacity: 30, dailyFee: 460_000, parlorFee: 185_000 },
    ],
  },
  {
    id: "h-daejeon-seo",
    name: "대전 한밭 장례문화원",
    sido: "대전광역시",
    sigungu: "서구",
    address: "대전광역시 서구 둔산로 100",
    phone: "042-483-0119",
    tags: ["빈소 6실", "무료 셔틀"],
    parking: 125,
    crematoryMin: 23,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-daejeon-seo-1", name: "특1호실", pyeong: 47, capacity: 86, dailyFee: 1_020_000, parlorFee: 300_000 },
      { id: "h-daejeon-seo-2", name: "1호실", pyeong: 32, capacity: 56, dailyFee: 700_000, parlorFee: 245_000 },
      { id: "h-daejeon-seo-3", name: "2호실", pyeong: 22, capacity: 36, dailyFee: 500_000, parlorFee: 195_000 },
    ],
  },
  {
    id: "h-yuseong",
    name: "유성 하늘길 장례식장",
    sido: "대전광역시",
    sigungu: "유성구",
    address: "대전광역시 유성구 대덕대로 480",
    phone: "042-822-0119",
    tags: ["신축 시설", "주차 무료"],
    parking: 110,
    crematoryMin: 26,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실", "수유실"],
    note: "",
    rooms: [
      { id: "h-yuseong-1", name: "1호실", pyeong: 34, capacity: 60, dailyFee: 740_000, parlorFee: 255_000 },
      { id: "h-yuseong-2", name: "2호실", pyeong: 23, capacity: 38, dailyFee: 520_000, parlorFee: 200_000 },
    ],
  },
  {
    id: "h-suseong",
    name: "수성 백년 장례문화원",
    sido: "대구광역시",
    sigungu: "수성구",
    address: "대구광역시 수성구 달구벌대로 2400",
    phone: "053-742-0119",
    tags: ["빈소 6실", "리무진 상시"],
    parking: 135,
    crematoryMin: 30,
    facilities: ["엘리베이터", "유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-suseong-1", name: "특1호실", pyeong: 46, capacity: 84, dailyFee: 1_000_000, parlorFee: 300_000 },
      { id: "h-suseong-2", name: "1호실", pyeong: 31, capacity: 54, dailyFee: 690_000, parlorFee: 240_000 },
      { id: "h-suseong-3", name: "2호실", pyeong: 21, capacity: 34, dailyFee: 480_000, parlorFee: 190_000 },
    ],
  },
  {
    id: "h-dalseo",
    name: "달서 늘품 장례식장",
    sido: "대구광역시",
    sigungu: "달서구",
    address: "대구광역시 달서구 월배로 320",
    phone: "053-632-0119",
    tags: ["합리적 비용", "주차 무료"],
    parking: 90,
    crematoryMin: 35,
    facilities: ["유족 휴게실", "샤워실"],
    note: "",
    rooms: [
      { id: "h-dalseo-1", name: "1호실", pyeong: 29, capacity: 50, dailyFee: 640_000, parlorFee: 230_000 },
      { id: "h-dalseo-2", name: "2호실", pyeong: 19, capacity: 30, dailyFee: 440_000, parlorFee: 180_000 },
    ],
  },
];

export function hallById(id: string) {
  return HALLS.find((h) => h.id === id);
}

export function roomOf(hall: Hall, roomId: string) {
  return hall.rooms.find((r) => r.id === roomId);
}

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function roomStatus(roomId: string, dateKey: string): RoomStatus {
  const n = hash(roomId + dateKey) % 100;
  if (n < 46) return "available";
  if (n < 62) return "closing";
  return "occupied";
}

export function hallAvailability(hall: Hall, dateKey: string) {
  const open = hall.rooms.filter((r) => roomStatus(r.id, dateKey) === "available").length;
  const closing = hall.rooms.filter((r) => roomStatus(r.id, dateKey) === "closing").length;
  return { open, closing, total: hall.rooms.length };
}

export const STATUS_LABEL: Record<RoomStatus, string> = {
  available: "예약 가능",
  closing: "당일 마감 예정",
  occupied: "사용 중",
};

/* 장례용품 카탈로그 */
export type GoodsOption = {
  id: string;
  name: string;
  desc: string;
  price: number;
};

export type GoodsCategory = {
  id: string;
  name: string;
  unit: string;
  required: boolean;
  multiple?: boolean;
  qty?: { label: string; min: number; max: number; step: number };
  options: GoodsOption[];
};

export const GOODS: GoodsCategory[] = [
  {
    id: "coffin",
    name: "관",
    unit: "1구",
    required: true,
    options: [
      { id: "coffin-1", name: "오동나무 3치", desc: "국내산 오동, 기본 사양", price: 780_000 },
      { id: "coffin-2", name: "향나무 5치", desc: "무늬목 마감, 내부 융", price: 1_650_000 },
      { id: "coffin-3", name: "홍송 7치", desc: "통원목, 조각 장식", price: 2_900_000 },
      { id: "coffin-4", name: "화장용 표준관", desc: "화장 전용 경량 사양", price: 450_000 },
    ],
  },
  {
    id: "shroud",
    name: "수의",
    unit: "1벌",
    required: true,
    options: [
      { id: "shroud-1", name: "면 혼방 수의", desc: "기본 사양, 남녀 공용 구성", price: 620_000 },
      { id: "shroud-2", name: "대마 수의", desc: "국내 봉제, 12품 구성", price: 1_280_000 },
      { id: "shroud-3", name: "안동포 수의", desc: "안동 생산 확인증 동봉", price: 2_750_000 },
    ],
  },
  {
    id: "altar",
    name: "제단 장식",
    unit: "1식",
    required: true,
    options: [
      { id: "altar-1", name: "기본 제단", desc: "국화 중심 생화 장식", price: 550_000 },
      { id: "altar-2", name: "고급 제단", desc: "국화·백합 혼합, 2단 구성", price: 1_200_000 },
      { id: "altar-3", name: "프리미엄 제단", desc: "서양란 포함, 3단 구성", price: 2_400_000 },
    ],
  },
  {
    id: "urn",
    name: "유골함",
    unit: "1개",
    required: false,
    options: [
      { id: "urn-1", name: "백자 유골함", desc: "국내 도예 제작", price: 340_000 },
      { id: "urn-2", name: "대리석 유골함", desc: "밀폐 패킹 포함", price: 620_000 },
      { id: "urn-3", name: "황동 유골함", desc: "봉안당 규격 적합", price: 890_000 },
    ],
  },
  {
    id: "vehicle",
    name: "운구 차량",
    unit: "1대",
    required: true,
    qty: { label: "리무진 대수", min: 1, max: 4, step: 1 },
    options: [
      { id: "vehicle-1", name: "운구차 단독", desc: "장례식장 → 화장시설 편도", price: 280_000 },
      { id: "vehicle-2", name: "운구차 + 리무진 25인승", desc: "왕복, 기사 포함", price: 520_000 },
      { id: "vehicle-3", name: "운구차 + 리무진 45인승", desc: "왕복, 기사 포함", price: 780_000 },
    ],
  },
  {
    id: "director",
    name: "장례지도사",
    unit: "1인",
    required: true,
    qty: { label: "배정 인원", min: 1, max: 3, step: 1 },
    options: [
      { id: "director-1", name: "3일장 상주 지도사", desc: "입관·발인 전 과정 동행", price: 850_000 },
      { id: "director-2", name: "2일장 지도사", desc: "가족장 기준", price: 620_000 },
    ],
  },
  {
    id: "staff",
    name: "접객 도우미",
    unit: "1인",
    required: false,
    qty: { label: "인원", min: 1, max: 8, step: 1 },
    options: [
      { id: "staff-1", name: "접객 도우미 (3일)", desc: "조리·상차림·설거지 포함", price: 430_000 },
      { id: "staff-2", name: "접객 도우미 (2일)", desc: "조리·상차림 포함", price: 300_000 },
    ],
  },
  {
    id: "dress",
    name: "상복 대여",
    unit: "1벌",
    required: false,
    qty: { label: "벌 수", min: 1, max: 20, step: 1 },
    options: [
      { id: "dress-1", name: "남성 상복", desc: "정장·완장·넥타이 일체", price: 42_000 },
      { id: "dress-2", name: "여성 상복", desc: "한복·머리핀 일체", price: 48_000 },
    ],
  },
];

/* 파트너오피스 목데이터 */
export type PartnerRequest = {
  id: string;
  applicant: string;
  relation: string;
  phone: string;
  roomId: string;
  roomName: string;
  days: number;
  startAt: string;
  deposit: number;
  total: number;
  status: "pending" | "approved" | "rejected";
  requestedAt: string;
};

export const PARTNER_REQUESTS: PartnerRequest[] = [
  {
    id: "R-20260814-031",
    applicant: "김성호",
    relation: "장남",
    phone: "010-2841-77**",
    roomId: "h-cheongdam-2",
    roomName: "1호실",
    days: 3,
    startAt: "08월 14일 21:30",
    deposit: 500_000,
    total: 3_600_000,
    status: "pending",
    requestedAt: "08월 14일 20:12",
  },
  {
    id: "R-20260814-029",
    applicant: "이명자",
    relation: "배우자",
    phone: "010-3355-21**",
    roomId: "h-cheongdam-3",
    roomName: "2호실",
    days: 3,
    startAt: "08월 15일 06:00",
    deposit: 400_000,
    total: 2_550_000,
    status: "pending",
    requestedAt: "08월 14일 18:47",
  },
  {
    id: "R-20260814-026",
    applicant: "박준영",
    relation: "차남",
    phone: "010-9012-44**",
    roomId: "h-cheongdam-1",
    roomName: "특1호실",
    days: 3,
    startAt: "08월 14일 14:00",
    deposit: 900_000,
    total: 5_400_000,
    status: "approved",
    requestedAt: "08월 14일 11:05",
  },
  {
    id: "R-20260813-018",
    applicant: "정하윤",
    relation: "장녀",
    phone: "010-7788-90**",
    roomId: "h-cheongdam-4",
    roomName: "3호실",
    days: 2,
    startAt: "08월 13일 22:10",
    deposit: 320_000,
    total: 1_280_000,
    status: "rejected",
    requestedAt: "08월 13일 21:33",
  },
];
