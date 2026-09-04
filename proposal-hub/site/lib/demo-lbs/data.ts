// 데모용 목데이터 — DEMO · 샘플 데이터 (실제 매장 아님)

export type Category =
  | "뷰티"
  | "헬스"
  | "공방"
  | "스터디카페"
  | "반려동물"
  | "카페";

export interface Store {
  id: string;
  name: string;
  category: Category;
  addr: string;
  lat: number;
  lng: number;
  phone: string;
  hours: string; // "10:00 - 22:00"
  rating: number; // 0~5
  reviews: number;
  desc: string;
  tags: string[];
}

export type ReservationStatus = "대기" | "승인" | "거절";

export interface Reservation {
  id: string;
  storeId: string;
  storeName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  people: number;
  note: string;
  status: ReservationStatus;
  createdAtLabel: string;
}

export interface Post {
  id: string;
  title: string;
  body: string;
  author: string;
  createdAtLabel: string;
}

export interface DemoState {
  stores: Store[];
  reservations: Reservation[];
  posts: Post[];
}

// 현재 위치(모의) — 강남역
export const CURRENT_LOCATION = {
  name: "강남역",
  lat: 37.4979,
  lng: 127.0276,
};

export const CATEGORIES: Category[] = [
  "뷰티",
  "헬스",
  "공방",
  "스터디카페",
  "반려동물",
  "카페",
];

// 카테고리별 색/아이콘 메타 (placeholder 그라데이션·마커 색에 사용)
export const CATEGORY_META: Record<
  Category,
  { icon: string; from: string; to: string; solid: string }
> = {
  뷰티: { icon: "Scissors", from: "#F472B6", to: "#DB2777", solid: "#DB2777" },
  헬스: { icon: "Dumbbell", from: "#34D399", to: "#059669", solid: "#059669" },
  공방: { icon: "Hammer", from: "#FBBF24", to: "#D97706", solid: "#D97706" },
  스터디카페: { icon: "BookOpen", from: "#60A5FA", to: "#2563EB", solid: "#2563EB" },
  반려동물: { icon: "PawPrint", from: "#A78BFA", to: "#7C3AED", solid: "#7C3AED" },
  카페: { icon: "Coffee", from: "#F59E0B", to: "#B45309", solid: "#B45309" },
};

// 주소 → 좌표 매핑 (관리자 "좌표 자동 변환" 시연용)
export const ADDR_GEO: { keyword: string; lat: number; lng: number }[] = [
  { keyword: "강남역", lat: 37.4979, lng: 127.0276 },
  { keyword: "역삼", lat: 37.5006, lng: 127.0366 },
  { keyword: "선릉", lat: 37.5045, lng: 127.0489 },
  { keyword: "삼성", lat: 37.5088, lng: 127.0632 },
  { keyword: "논현", lat: 37.5110, lng: 127.0217 },
  { keyword: "신논현", lat: 37.5045, lng: 127.025 },
  { keyword: "서초", lat: 37.4837, lng: 127.0324 },
  { keyword: "교대", lat: 37.4934, lng: 127.0146 },
  { keyword: "양재", lat: 37.4846, lng: 127.0342 },
  { keyword: "테헤란로", lat: 37.5027, lng: 127.0398 },
];

// 주소 문자열에서 키워드를 찾아 좌표 반환. 없으면 강남 인근 랜덤 근처 좌표
export function geocode(addr: string): { lat: number; lng: number; matched: boolean } {
  const hit = ADDR_GEO.find((g) => addr.includes(g.keyword));
  if (hit) return { lat: hit.lat, lng: hit.lng, matched: true };
  // fallback: 강남역 인근 소폭 오프셋
  const jitter = () => (Math.random() - 0.5) * 0.01;
  return {
    lat: CURRENT_LOCATION.lat + jitter(),
    lng: CURRENT_LOCATION.lng + jitter(),
    matched: false,
  };
}

export const SEED_STORES: Store[] = [
  {
    id: "s1",
    name: "글로우 뷰티라운지",
    category: "뷰티",
    addr: "서울 강남구 강남대로 396",
    lat: 37.4985,
    lng: 127.0281,
    phone: "02-538-1201",
    hours: "10:00 - 21:00",
    rating: 4.8,
    reviews: 214,
    desc: "1:1 맞춤 스킨케어와 두피 관리를 제공하는 프리미엄 뷰티 라운지입니다. 첫 방문 시 피부 진단이 무료로 제공됩니다.",
    tags: ["피부관리", "두피케어", "주차가능"],
  },
  {
    id: "s2",
    name: "코어핏 스튜디오",
    category: "헬스",
    addr: "서울 강남구 테헤란로 152",
    lat: 37.5011,
    lng: 127.0371,
    phone: "02-501-8823",
    hours: "06:00 - 23:00",
    rating: 4.6,
    reviews: 331,
    desc: "소수 정예 그룹 PT와 개인 맞춤 프로그램을 운영합니다. 인바디 측정 후 목표 기반 루틴을 설계해 드립니다.",
    tags: ["PT", "그룹수업", "샤워시설"],
  },
  {
    id: "s3",
    name: "손끝공방",
    category: "공방",
    addr: "서울 강남구 논현로 132길",
    lat: 37.5116,
    lng: 127.0223,
    phone: "02-546-7740",
    hours: "11:00 - 20:00",
    rating: 4.9,
    reviews: 98,
    desc: "가죽·도자기 원데이 클래스를 운영하는 소규모 공방입니다. 재료비 포함, 초보자도 완성품을 가져갈 수 있습니다.",
    tags: ["원데이클래스", "가죽공예", "예약제"],
  },
  {
    id: "s4",
    name: "포커스 스터디카페",
    category: "스터디카페",
    addr: "서울 강남구 서초대로 77길",
    lat: 37.4849,
    lng: 127.0331,
    phone: "02-599-2010",
    hours: "00:00 - 24:00",
    rating: 4.4,
    reviews: 452,
    desc: "24시간 무인 운영 프리미엄 스터디카페. 1인 집중석·스터디룸·프린터 완비, 시간권/기간권 선택 가능합니다.",
    tags: ["24시간", "스터디룸", "무인운영"],
  },
  {
    id: "s5",
    name: "멍냥살롱",
    category: "반려동물",
    addr: "서울 강남구 선릉로 221",
    lat: 37.504,
    lng: 127.0482,
    phone: "02-565-3388",
    hours: "10:00 - 19:00",
    rating: 4.7,
    reviews: 176,
    desc: "반려견·반려묘 미용과 스파를 전문으로 하는 살롱입니다. 저자극 제품만 사용하며 예약 시 픽업 서비스도 가능합니다.",
    tags: ["애견미용", "스파", "픽업서비스"],
  },
  {
    id: "s6",
    name: "데일리 로스터리",
    category: "카페",
    addr: "서울 강남구 강남대로 342",
    lat: 37.4971,
    lng: 127.0269,
    phone: "02-533-9021",
    hours: "08:00 - 22:00",
    rating: 4.5,
    reviews: 389,
    desc: "매일 직접 로스팅하는 스페셜티 커피 전문점. 원두 구독과 핸드드립 클래스도 운영합니다.",
    tags: ["스페셜티", "로스팅", "노트북가능"],
  },
  {
    id: "s7",
    name: "리프트짐 역삼점",
    category: "헬스",
    addr: "서울 강남구 역삼로 180",
    lat: 37.5001,
    lng: 127.0352,
    phone: "02-568-4412",
    hours: "05:30 - 24:00",
    rating: 4.3,
    reviews: 287,
    desc: "프리웨이트 특화 헬스장. 넓은 파워랙 존과 유산소 존을 갖췄으며 1일 이용권도 제공합니다.",
    tags: ["프리웨이트", "1일권", "주차2시간"],
  },
  {
    id: "s8",
    name: "무드 네일바",
    category: "뷰티",
    addr: "서울 강남구 봉은사로 108",
    lat: 37.5069,
    lng: 127.0421,
    phone: "02-514-6677",
    hours: "11:00 - 21:00",
    rating: 4.8,
    reviews: 143,
    desc: "트렌디한 아트와 케어를 함께 제공하는 네일 전문 스튜디오입니다. 젤 제거는 타사 시술도 가능합니다.",
    tags: ["네일아트", "페디", "1인전용"],
  },
  {
    id: "s9",
    name: "밤샘 스터디라운지",
    category: "스터디카페",
    addr: "서울 강남구 테헤란로 210",
    lat: 37.5029,
    lng: 127.0405,
    phone: "02-2051-3366",
    hours: "07:00 - 23:00",
    rating: 4.2,
    reviews: 121,
    desc: "카공족을 위한 카페형 스터디 공간. 콘센트 전 좌석 구비, 음료 1잔 무제한 리필이 포함됩니다.",
    tags: ["카페형", "콘센트", "음료포함"],
  },
];

export const SEED_RESERVATIONS: Reservation[] = [
  {
    id: "r1",
    storeId: "s2",
    storeName: "코어핏 스튜디오",
    date: "2026-07-14",
    time: "19:00",
    people: 1,
    note: "PT 상담 먼저 받고 싶어요.",
    status: "대기",
    createdAtLabel: "방금 전",
  },
  {
    id: "r2",
    storeId: "s3",
    storeName: "손끝공방",
    date: "2026-07-15",
    time: "14:00",
    people: 2,
    note: "가죽 카드지갑 클래스 희망합니다.",
    status: "승인",
    createdAtLabel: "1시간 전",
  },
  {
    id: "r3",
    storeId: "s5",
    storeName: "멍냥살롱",
    date: "2026-07-13",
    time: "11:00",
    people: 1,
    note: "소형견 부분미용이요.",
    status: "대기",
    createdAtLabel: "3시간 전",
  },
];

export const SEED_POSTS: Post[] = [
  {
    id: "p1",
    title: "역삼동 근처 조용한 스터디카페 추천받아요",
    body: "이번 주부터 시험공부 시작하는데 24시간 되는 곳 있을까요? 포커스 스터디카페 다녀오신 분 후기도 궁금합니다.",
    author: "동네주민A",
    createdAtLabel: "2시간 전",
  },
  {
    id: "p2",
    title: "글로우 뷰티라운지 첫방문 진단 받아봤어요",
    body: "무료 피부진단 꼼꼼하게 해주시고 강매도 없어서 좋았습니다. 주차도 편해요. 근처 계신 분들 참고하세요!",
    author: "선릉러버",
    createdAtLabel: "어제",
  },
  {
    id: "p3",
    title: "강남 원데이클래스 같이 들으실 분?",
    body: "손끝공방 도자기 클래스 2명 이상이면 할인된다고 해서요. 이번 주말에 같이 가실 분 댓글 주세요~",
    author: "만들기좋아",
    createdAtLabel: "어제",
  },
];

export const SEED_STATE: DemoState = {
  stores: SEED_STORES,
  reservations: SEED_RESERVATIONS,
  posts: SEED_POSTS,
};
