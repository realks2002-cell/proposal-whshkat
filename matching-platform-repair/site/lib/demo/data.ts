export type Role = "유저" | "헬퍼" | "관리자";

export type Category = { id: string; name: string };

export type Helper = {
  id: string;
  name: string;
  categoryId: string;
  region: string;
  intro: string;
  createdAt: string;
};

export type MatchStatus = "매칭완료" | "거래완료";

export type Review = { rating: number; text: string };

export type Match = {
  id: string;
  userName: string;
  categoryId: string;
  helperId: string;
  helperName: string;
  status: MatchStatus;
  userDone: boolean;
  helperDone: boolean;
  review?: Review;
  createdAt: string;
};

export type DemoState = {
  role: Role;
  currentUserName: string;
  categories: Category[];
  helpers: Helper[];
  matches: Match[];
};

// 실서비스 카테고리 시드 + 테스트용 하드코딩 카테고리 2개(관리자에서 삭제 시연용)
export const SEED_CATEGORIES: Category[] = [
  { id: "c1", name: "청소" },
  { id: "c2", name: "이사·짐옮기기" },
  { id: "c3", name: "반려동물 돌봄" },
  { id: "c4", name: "심부름·장보기" },
  { id: "c5", name: "과외·레슨" },
  { id: "c6", name: "조립·설치" },
  // 테스트용 하드코딩 카테고리 — 관리자에서 삭제 시연용
  { id: "c_test", name: "test123" },
  // 테스트용 하드코딩 카테고리 — 관리자에서 삭제 시연용
  { id: "c_sample", name: "샘플카테고리(삭제예정)" },
];

export const SEED_HELPERS: Helper[] = [
  {
    id: "h1",
    name: "이도움",
    categoryId: "c1",
    region: "서울 강남구",
    intro: "5년 경력 홈클리닝 전문가입니다. 원룸부터 사무실까지 꼼꼼하게 정리해 드립니다.",
    createdAt: "2026-06-20",
  },
  {
    id: "h2",
    name: "박손길",
    categoryId: "c3",
    region: "서울 마포구",
    intro: "반려견 산책·펫시팅 전문. 대형견도 안전하게 돌봅니다.",
    createdAt: "2026-06-24",
  },
  {
    id: "h3",
    name: "최친절",
    categoryId: "c2",
    region: "경기 성남시",
    intro: "1톤 트럭 보유. 원룸 이사·소형 짐옮기기 당일 처리 가능합니다.",
    createdAt: "2026-06-27",
  },
];

export const SEED_MATCHES: Match[] = [
  {
    id: "m1",
    userName: "김손님",
    categoryId: "c1",
    helperId: "h1",
    helperName: "이도움",
    status: "거래완료",
    userDone: true,
    helperDone: true,
    review: { rating: 5, text: "약속 시간에 정확히 오셨고 마무리까지 깔끔했어요. 재요청할게요!" },
    createdAt: "2026-06-25",
  },
  {
    id: "m2",
    userName: "김손님",
    categoryId: "c3",
    helperId: "h2",
    helperName: "박손길",
    status: "매칭완료",
    userDone: false,
    helperDone: false,
    createdAt: "2026-06-29",
  },
];

export function seedState(): DemoState {
  return {
    role: "유저",
    currentUserName: "김손님",
    categories: SEED_CATEGORIES,
    helpers: SEED_HELPERS,
    matches: SEED_MATCHES,
  };
}

export function categoryName(categories: Category[], id: string): string {
  return categories.find((c) => c.id === id)?.name ?? "삭제된 카테고리";
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.floor(Math.random() * 1000).toString(36)}`;
}
