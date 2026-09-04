export function hashSeed(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

// 브랜드 그라데이션 — primary(#E93D82) → 흰색 고정
export function gradFor(_seed?: string, angle = 155) {
  return `linear-gradient(${angle}deg, #E93D82 0%, #F4A9C4 55%, #FFFFFF 100%)`;
}

// 인물 사진 — 로컬 파일(public/faces). 이름별로 고정 배정해 같은 사람은 항상 같은 얼굴이 나온다.
const FACE: Record<string, string> = {
  // 남성
  "민준": "m1", "지호": "m2", "도현": "m3", "준우": "m4",
  "태윤": "m1", "건우": "m2", "민재": "m3", "우성": "m4",
  // 여성
  "서연": "w1", "하윤": "w2", "예린": "w3", "채원": "w4",
  "소민": "w1", "유진": "w2", "현서": "w3", "가온": "w4",
  "다인": "w1",
};

export function faceUrl(name: string) {
  const f = FACE[name] ?? (hashSeed(name) % 2 ? "m" : "w") + ((hashSeed(name) % 4) + 1);
  return `/faces/${f}.jpg`;
}

// 장면 사진(피드에서 인물이 아닌 컷이 필요할 때만)
const KW: Record<string, string> = {
  camera: "seoul,street", coffee: "cafe,latte", mountain: "mountain,hiking",
  run: "running,track", cake: "dessert,bakery", wine: "wine,bar",
  pet: "dog,puppy", art: "gallery,exhibition", food: "korean,food",
  flower: "flowers,bouquet", sport: "tennis,court", photo: "seoul,city",
};

export function sceneUrl(seed: string, icon = "camera", w = 600, h = 750) {
  const kw = KW[icon] ?? KW.photo;
  return `https://loremflickr.com/${w}/${h}/${kw}?lock=${hashSeed(seed) % 500}`;
}

export function sceneFallbackUrl(seed: string, w = 600, h = 750) {
  return `https://picsum.photos/seed/${hashSeed(seed)}/${w}/${h}`;
}

export const ME = {
  id: "u-me",
  name: "민준",
  age: 30,
  region: "서울 성수",
  job: "프로덕트 디자이너",
  bio: "주말엔 러닝하고 평일 저녁엔 전시 보러 다녀요. 대화 편하게 나눌 수 있는 분이면 좋겠습니다.",
  interests: ["러닝", "전시회", "카페투어"],
  tone: 0,
  photo: 0,
};

export type Profile = {
  id: string;
  name: string;
  age: number;
  region: string;
  job: string;
  bio: string;
  interests: string[];
  tone: number;
  photos: number[];
  likedMe: boolean;
  joinedAt: string;
  lastSeen: string;
  status: "정상" | "정지" | "탈퇴";
};

export const REGIONS = [
  "서울 강남",
  "서울 마포",
  "서울 성수",
  "서울 용산",
  "서울 송파",
  "경기 판교",
  "경기 분당",
  "경기 일산",
];

export const INTERESTS = [
  "등산",
  "와인",
  "러닝",
  "전시회",
  "요리",
  "반려동물",
  "여행",
  "카페투어",
  "클라이밍",
  "영화",
  "베이킹",
  "테니스",
];

export const PROFILES: Profile[] = [
  {
    id: "u-01",
    name: "서연",
    age: 28,
    region: "서울 마포",
    job: "브랜드 마케터",
    bio: "연남동에서 카페 찾아다니는 게 취미예요.\n주말엔 자주 전시 보러 나갑니다.\n말 잘 통하는 분이면 좋겠어요.",
    interests: ["카페투어", "전시회", "와인"],
    tone: 1,
    photos: [1, 4, 2],
    likedMe: true,
    joinedAt: "2026-06-14",
    lastSeen: "3분 전",
    status: "정상",
  },
  {
    id: "u-02",
    name: "지호",
    age: 31,
    region: "경기 판교",
    job: "백엔드 개발자",
    bio: "판교에서 일하고 주말엔 북한산 자주 갑니다.\n요즘 클라이밍 배우는 중이에요.",
    interests: ["등산", "클라이밍", "영화"],
    tone: 2,
    photos: [2, 5],
    likedMe: false,
    joinedAt: "2026-05-02",
    lastSeen: "1시간 전",
    status: "정상",
  },
  {
    id: "u-03",
    name: "하윤",
    age: 27,
    region: "서울 강남",
    job: "치과위생사",
    bio: "달리기 3년 차, 올해 하프 완주가 목표예요.\n맛있는 거 먹으러 다니는 것도 좋아합니다.",
    interests: ["러닝", "여행", "요리"],
    tone: 3,
    photos: [3, 0, 6],
    likedMe: true,
    joinedAt: "2026-07-21",
    lastSeen: "방금",
    status: "정상",
  },
  {
    id: "u-04",
    name: "도현",
    age: 33,
    region: "서울 송파",
    job: "물리치료사",
    bio: "강아지 두 마리 키우고 있어요.\n조용한 데서 커피 마시며 이야기하는 걸 좋아합니다.",
    interests: ["반려동물", "카페투어", "영화"],
    tone: 4,
    photos: [4, 1],
    likedMe: false,
    joinedAt: "2026-03-11",
    lastSeen: "어제",
    status: "정상",
  },
  {
    id: "u-05",
    name: "예린",
    age: 26,
    region: "서울 성수",
    job: "패션 MD",
    bio: "성수 근처 팝업은 거의 다 가봤어요.\n주말엔 베이킹하면서 시간 보냅니다.",
    interests: ["베이킹", "전시회", "카페투어"],
    tone: 5,
    photos: [5, 3],
    likedMe: true,
    joinedAt: "2026-08-02",
    lastSeen: "12분 전",
    status: "정상",
  },
  {
    id: "u-06",
    name: "준우",
    age: 29,
    region: "경기 분당",
    job: "회계사",
    bio: "테니스 시작한 지 1년 됐습니다.\n여행 계획 세우는 걸 유난히 좋아해요.",
    interests: ["테니스", "여행", "와인"],
    tone: 6,
    photos: [6, 2],
    likedMe: false,
    joinedAt: "2026-04-28",
    lastSeen: "2시간 전",
    status: "정상",
  },
  {
    id: "u-07",
    name: "채원",
    age: 30,
    region: "서울 용산",
    job: "약사",
    bio: "한남동에서 근무해요.\n와인 한 잔 하면서 영화 이야기 나누는 저녁을 좋아합니다.",
    interests: ["와인", "영화", "전시회"],
    tone: 7,
    photos: [7, 5],
    likedMe: true,
    joinedAt: "2026-06-30",
    lastSeen: "5분 전",
    status: "정상",
  },
  {
    id: "u-08",
    name: "태윤",
    age: 34,
    region: "서울 강남",
    job: "인테리어 디자이너",
    bio: "요리하는 걸 좋아해서 주말엔 거의 부엌에 있어요.\n같이 장 보러 다닐 사람이 있으면 좋겠네요.",
    interests: ["요리", "와인", "반려동물"],
    tone: 0,
    photos: [0, 4],
    likedMe: false,
    joinedAt: "2026-02-17",
    lastSeen: "3일 전",
    status: "정상",
  },
  {
    id: "u-09",
    name: "소민",
    age: 25,
    region: "서울 마포",
    job: "영상 편집자",
    bio: "합정에서 작업실 운영 중입니다.\n등산 초보인데 요즘 재미 붙였어요.",
    interests: ["등산", "영화", "카페투어"],
    tone: 1,
    photos: [1, 6],
    likedMe: false,
    joinedAt: "2026-08-19",
    lastSeen: "40분 전",
    status: "정상",
  },
  {
    id: "u-10",
    name: "건우",
    age: 32,
    region: "경기 일산",
    job: "체육 교사",
    bio: "러닝 크루 운영하고 있어요.\n주말 아침 한강 달리기가 제일 좋습니다.",
    interests: ["러닝", "테니스", "여행"],
    tone: 2,
    photos: [2, 7],
    likedMe: true,
    joinedAt: "2026-05-25",
    lastSeen: "1일 전",
    status: "정상",
  },
  {
    id: "u-11",
    name: "유진",
    age: 29,
    region: "경기 판교",
    job: "데이터 분석가",
    bio: "고양이 한 마리와 삽니다.\n집에서 영화 보는 것도, 훌쩍 여행 가는 것도 좋아해요.",
    interests: ["반려동물", "영화", "여행"],
    tone: 3,
    photos: [3, 1],
    likedMe: false,
    joinedAt: "2026-07-08",
    lastSeen: "6시간 전",
    status: "정상",
  },
  {
    id: "u-12",
    name: "현서",
    age: 27,
    region: "서울 성수",
    job: "플로리스트",
    bio: "성수에서 작은 꽃집 하고 있어요.\n전시 보고 근처 카페에서 이야기하는 데이트 좋아합니다.",
    interests: ["전시회", "카페투어", "베이킹"],
    tone: 4,
    photos: [4, 0],
    likedMe: true,
    joinedAt: "2026-08-27",
    lastSeen: "방금",
    status: "정상",
  },
  {
    id: "u-13",
    name: "민재",
    age: 35,
    region: "서울 송파",
    job: "셰프",
    bio: "이탈리안 레스토랑에서 일합니다.\n쉬는 날엔 클라이밍장에 있어요.",
    interests: ["요리", "클라이밍", "와인"],
    tone: 5,
    photos: [5, 2],
    likedMe: false,
    joinedAt: "2026-01-30",
    lastSeen: "2일 전",
    status: "정지",
  },
  {
    id: "u-14",
    name: "가온",
    age: 26,
    region: "서울 용산",
    job: "대학원생",
    bio: "미술사 전공하고 있어요.\n전시 같이 보러 다닐 분 환영합니다.",
    interests: ["전시회", "영화", "등산"],
    tone: 6,
    photos: [6, 3],
    likedMe: false,
    joinedAt: "2026-08-11",
    lastSeen: "22분 전",
    status: "정상",
  },
  {
    id: "u-15",
    name: "다인",
    age: 31,
    region: "경기 분당",
    job: "간호사",
    bio: "3교대라 시간은 불규칙하지만 여행은 꼭 챙겨 다녀요.\n베이킹으로 스트레스 풉니다.",
    interests: ["여행", "베이킹", "반려동물"],
    tone: 7,
    photos: [7, 1],
    likedMe: false,
    joinedAt: "2026-06-05",
    lastSeen: "4시간 전",
    status: "정상",
  },
  {
    id: "u-16",
    name: "우성",
    age: 30,
    region: "서울 강남",
    job: "변리사",
    bio: "테니스와 등산을 번갈아 합니다.\n주말에 같이 움직일 사람 찾고 있어요.",
    interests: ["테니스", "등산", "러닝"],
    tone: 0,
    photos: [0, 5],
    likedMe: false,
    joinedAt: "2026-04-03",
    lastSeen: "8시간 전",
    status: "정상",
  },
];

export type Post = {
  id: string;
  authorId: string;
  authorName: string;
  at: string;
  ago: string;
  caption: string;
  tone: number;
  icon: string;
  likes: number;
  likedByMe: boolean;
  visible: boolean;
  deleted: boolean;
  place: string;
};

export const POSTS: Post[] = [
  {
    id: "p-01",
    authorId: "u-12",
    authorName: "현서",
    at: "2026-09-01 09:12",
    ago: "18분 전",
    caption: "아침에 들어온 작약 정리 끝. 오늘 가게 향이 좋다.",
    tone: 4,
    icon: "flower",
    likes: 42,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 성수",
  },
  {
    id: "p-02",
    authorId: "u-03",
    authorName: "하윤",
    at: "2026-09-01 08:40",
    ago: "50분 전",
    caption: "한강 10km. 다음 주부터 페이스 올려봐야지.",
    tone: 3,
    icon: "run",
    likes: 31,
    likedByMe: true,
    visible: true,
    deleted: false,
    place: "서울 잠원",
  },
  {
    id: "p-03",
    authorId: "u-01",
    authorName: "서연",
    at: "2026-09-01 07:55",
    ago: "1시간 전",
    caption: "연남동 새로 생긴 곳. 산미 강한 편이라 호불호 갈릴 듯.",
    tone: 1,
    icon: "coffee",
    likes: 58,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 마포",
  },
  {
    id: "p-04",
    authorId: "u-02",
    authorName: "지호",
    at: "2026-08-31 18:20",
    ago: "어제",
    caption: "북한산 백운대. 정상에서 먹는 김밥은 반칙이다.",
    tone: 2,
    icon: "mountain",
    likes: 76,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 은평",
  },
  {
    id: "p-05",
    authorId: "u-05",
    authorName: "예린",
    at: "2026-08-31 15:02",
    ago: "어제",
    caption: "세 번 만에 성공한 레몬 타르트. 이번엔 안 무너졌다.",
    tone: 5,
    icon: "cake",
    likes: 64,
    likedByMe: true,
    visible: true,
    deleted: false,
    place: "서울 성수",
  },
  {
    id: "p-06",
    authorId: "u-07",
    authorName: "채원",
    at: "2026-08-31 12:31",
    ago: "어제",
    caption: "한남동 와인바. 이 집 하우스 화이트가 제일 낫다.",
    tone: 7,
    icon: "wine",
    likes: 39,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 용산",
  },
  {
    id: "p-07",
    authorId: "u-11",
    authorName: "유진",
    at: "2026-08-30 21:10",
    ago: "2일 전",
    caption: "얘는 왜 항상 노트북 위에만 앉을까.",
    tone: 3,
    icon: "pet",
    likes: 112,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "경기 판교",
  },
  {
    id: "p-08",
    authorId: "u-14",
    authorName: "가온",
    at: "2026-08-30 16:44",
    ago: "2일 전",
    caption: "리움 재방문. 이번 전시는 2층이 훨씬 좋았음.",
    tone: 6,
    icon: "art",
    likes: 47,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 용산",
  },
  {
    id: "p-09",
    authorId: "u-10",
    authorName: "건우",
    at: "2026-08-30 07:22",
    ago: "2일 전",
    caption: "오늘 크루 인원 최다 기록. 다들 아침부터 대단하다.",
    tone: 2,
    icon: "run",
    likes: 85,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "경기 일산",
  },
  {
    id: "p-10",
    authorId: "u-08",
    authorName: "태윤",
    at: "2026-08-29 19:58",
    ago: "3일 전",
    caption: "라구 8시간. 주말이 이렇게 갔다.",
    tone: 0,
    icon: "food",
    likes: 53,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 강남",
  },
  {
    id: "p-11",
    authorId: "u-09",
    authorName: "소민",
    at: "2026-08-29 14:05",
    ago: "3일 전",
    caption: "작업실 정리 완료. 이제 편집만 하면 된다.",
    tone: 1,
    icon: "camera",
    likes: 28,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 마포",
  },
  {
    id: "p-12",
    authorId: "u-06",
    authorName: "준우",
    at: "2026-08-28 20:16",
    ago: "4일 전",
    caption: "1년 만에 처음으로 서브 에이스. 기록해둔다.",
    tone: 6,
    icon: "sport",
    likes: 44,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "경기 분당",
  },
  {
    id: "p-13",
    authorId: "u-15",
    authorName: "다인",
    at: "2026-08-28 11:39",
    ago: "4일 전",
    caption: "야간 끝나고 보는 아침 하늘은 좀 다르다.",
    tone: 7,
    icon: "camera",
    likes: 61,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "경기 분당",
  },
  {
    id: "p-14",
    authorId: "u-13",
    authorName: "민재",
    at: "2026-08-27 22:47",
    ago: "5일 전",
    caption: "마감하고 한 잔. 오늘 파스타 200접시 나감.",
    tone: 5,
    icon: "food",
    likes: 37,
    likedByMe: false,
    visible: true,
    deleted: false,
    place: "서울 송파",
  },
];

export type Msg = {
  id: string;
  from: "me" | "them";
  text?: string;
  photo?: number;
  at: string;
};

export type Thread = {
  id: string;
  profileId: string;
  matchedAt: string;
  messages: Msg[];
};

export const THREADS: Thread[] = [
  {
    id: "t-01",
    profileId: "u-01",
    matchedAt: "2026-08-29",
    messages: [
      { id: "m-1", from: "them", text: "안녕하세요! 프로필에 전시 얘기 보고 반가웠어요", at: "08-29 21:04" },
      { id: "m-2", from: "me", text: "안녕하세요 :) 저도 카페투어 태그 보고 눌렀어요", at: "08-29 21:11" },
      { id: "m-3", from: "them", text: "요즘 어디 다녀오셨어요?", at: "08-29 21:13" },
      { id: "m-4", from: "me", text: "지난주에 성수 사진전 다녀왔어요. 생각보다 규모가 컸어요", at: "08-29 21:20" },
      { id: "m-5", from: "them", text: "아 저도 그거 가려다 못 갔는데", at: "08-29 21:22" },
      { id: "m-6", from: "them", text: "다음 주까지 한다던데 아직 하려나요", at: "08-29 21:22" },
      { id: "m-7", from: "me", text: "9월 중순까지라고 적혀 있었어요", at: "08-31 10:02" },
      { id: "m-8", from: "them", text: "그럼 주말에 시간 어떠세요?", at: "08-31 10:15" },
    ],
  },
  {
    id: "t-02",
    profileId: "u-03",
    matchedAt: "2026-08-30",
    messages: [
      { id: "m-1", from: "them", text: "러닝하신다고 해서 반가웠어요!", at: "08-30 19:40" },
      { id: "m-2", from: "me", text: "네 주 3회 정도 뛰고 있어요. 하프 준비하신다고", at: "08-30 19:44" },
      { id: "m-3", from: "them", text: "네 11월 대회 신청해뒀어요", at: "08-30 19:45" },
      { id: "m-4", from: "them", photo: 3, at: "08-30 19:46" },
      { id: "m-5", from: "them", text: "오늘 기록이에요 ㅎㅎ", at: "08-30 19:46" },
      { id: "m-6", from: "me", text: "페이스 좋으신데요? 저보다 빠르세요", at: "08-30 20:01" },
      { id: "m-7", from: "them", text: "한강에서 같이 뛰어요 언제", at: "09-01 08:50" },
    ],
  },
  {
    id: "t-03",
    profileId: "u-07",
    matchedAt: "2026-08-26",
    messages: [
      { id: "m-1", from: "me", text: "안녕하세요! 와인 좋아하신다고 하셔서요", at: "08-26 22:10" },
      { id: "m-2", from: "them", text: "안녕하세요 ㅎㅎ 주로 화이트 마셔요", at: "08-26 22:31" },
      { id: "m-3", from: "me", text: "저는 아직 초보라 추천받는 편이에요", at: "08-26 22:35" },
      { id: "m-4", from: "them", text: "그럼 한남동에 괜찮은 데 알아요", at: "08-27 12:20" },
      { id: "m-5", from: "me", text: "좋아요, 평일 저녁도 괜찮으세요?", at: "08-27 12:44" },
      { id: "m-6", from: "them", text: "목요일이 제일 편해요", at: "08-28 09:15" },
    ],
  },
  {
    id: "t-04",
    profileId: "u-05",
    matchedAt: "2026-09-01",
    messages: [
      { id: "m-1", from: "them", text: "매칭됐네요! 성수 사시는군요", at: "09-01 09:30" },
    ],
  },
];

export type Report = {
  id: string;
  reporterName: string;
  targetId: string;
  targetName: string;
  reason: string;
  detail: string;
  source: "프로필" | "채팅" | "게시물";
  at: string;
  status: "접수" | "처리완료";
  action: string;
};

export const REPORT_REASONS = [
  "부적절한 사진",
  "욕설·비방",
  "상업적 광고·홍보",
  "사기 의심",
  "프로필 사칭",
  "기타",
];

export const REPORTS: Report[] = [
  {
    id: "r-01",
    reporterName: "다인",
    targetId: "u-13",
    targetName: "민재",
    reason: "상업적 광고·홍보",
    detail: "채팅에서 계속 외부 링크를 보냄",
    source: "채팅",
    at: "2026-08-30 14:22",
    status: "처리완료",
    action: "이용 정지 7일",
  },
  {
    id: "r-02",
    reporterName: "가온",
    targetId: "u-08",
    targetName: "태윤",
    reason: "프로필 사칭",
    detail: "다른 계정과 동일한 사진 사용 의심",
    source: "프로필",
    at: "2026-08-31 20:08",
    status: "접수",
    action: "",
  },
  {
    id: "r-03",
    reporterName: "소민",
    targetId: "u-06",
    targetName: "준우",
    reason: "욕설·비방",
    detail: "대화 중 반복적인 비하 발언",
    source: "채팅",
    at: "2026-09-01 07:41",
    status: "접수",
    action: "",
  },
];

export type Product = {
  id: string;
  name: string;
  price: number;
  hearts: number;
  days: number;
  tag: string;
  active: boolean;
};

export const PRODUCTS: Product[] = [
  { id: "pr-01", name: "하트 10개", price: 5500, hearts: 10, days: 0, tag: "", active: true },
  { id: "pr-02", name: "하트 30개", price: 14000, hearts: 30, days: 0, tag: "인기", active: true },
  { id: "pr-03", name: "하트 60개", price: 25000, hearts: 60, days: 0, tag: "최대 할인", active: true },
  { id: "pr-04", name: "이용권 7일", price: 19000, hearts: 0, days: 7, tag: "무제한 열람", active: true },
];

export type Payment = {
  id: string;
  at: string;
  buyer: string;
  productId: string;
  productName: string;
  amount: number;
  channel: "iOS 인앱" | "Android 인앱";
  status: "결제완료" | "환불";
};

export const PAYMENTS: Payment[] = [
  { id: "PM-2609-0108", at: "2026-09-01 08:12", buyer: "하윤", productId: "pr-02", productName: "하트 30개", amount: 14000, channel: "iOS 인앱", status: "결제완료" },
  { id: "PM-2608-0107", at: "2026-08-31 21:47", buyer: "지호", productId: "pr-04", productName: "이용권 7일", amount: 19000, channel: "Android 인앱", status: "결제완료" },
  { id: "PM-2608-0106", at: "2026-08-31 15:03", buyer: "채원", productId: "pr-03", productName: "하트 60개", amount: 25000, channel: "iOS 인앱", status: "결제완료" },
  { id: "PM-2608-0105", at: "2026-08-30 19:30", buyer: "예린", productId: "pr-01", productName: "하트 10개", amount: 5500, channel: "iOS 인앱", status: "환불" },
  { id: "PM-2608-0104", at: "2026-08-30 11:18", buyer: "건우", productId: "pr-02", productName: "하트 30개", amount: 14000, channel: "Android 인앱", status: "결제완료" },
  { id: "PM-2608-0103", at: "2026-08-29 22:55", buyer: "현서", productId: "pr-04", productName: "이용권 7일", amount: 19000, channel: "iOS 인앱", status: "결제완료" },
  { id: "PM-2608-0102", at: "2026-08-29 13:26", buyer: "유진", productId: "pr-01", productName: "하트 10개", amount: 5500, channel: "Android 인앱", status: "결제완료" },
  { id: "PM-2608-0101", at: "2026-08-28 20:41", buyer: "우성", productId: "pr-03", productName: "하트 60개", amount: 25000, channel: "iOS 인앱", status: "결제완료" },
];

export type Notice = {
  id: string;
  at: string;
  target: string;
  title: string;
  body: string;
  sent: number;
};

export const NOTICES: Notice[] = [
  {
    id: "n-01",
    at: "2026-08-30 18:00",
    target: "전체 회원",
    title: "9월 하트 충전 프로모션",
    body: "9월 한 달간 하트 30개 상품 구매 시 5개를 더 드립니다.",
    sent: 8412,
  },
  {
    id: "n-02",
    at: "2026-08-27 11:00",
    target: "최근 7일 미접속",
    title: "새로운 프로필이 도착했어요",
    body: "회원님 조건에 맞는 프로필 12명이 새로 등록됐습니다.",
    sent: 1934,
  },
];

export const PUSH_TARGETS = [
  "전체 회원",
  "최근 7일 미접속",
  "이용권 보유 회원",
  "신규 가입 회원",
];

export const SIGNUP_TREND = [
  { d: "8/26", v: 118 },
  { d: "8/27", v: 142 },
  { d: "8/28", v: 96 },
  { d: "8/29", v: 173 },
  { d: "8/30", v: 208 },
  { d: "8/31", v: 187 },
  { d: "9/1", v: 134 },
];

export const REVENUE_TREND = [
  { d: "8/26", v: 812000 },
  { d: "8/27", v: 954000 },
  { d: "8/28", v: 703000 },
  { d: "8/29", v: 1186000 },
  { d: "8/30", v: 1425000 },
  { d: "8/31", v: 1298000 },
  { d: "9/1", v: 641000 },
];

export type Wallet = { hearts: number; passUntil: string | null };

export type Member = {
  id: string;
  status: "정상" | "정지" | "탈퇴";
  note: string;
};

export type DemoState = {
  profiles: Profile[];
  posts: Post[];
  threads: Thread[];
  reports: Report[];
  products: Product[];
  payments: Payment[];
  notices: Notice[];
  sentLikes: string[];
  wallet: Wallet;
  myPhoto: number;
  coupons: string[];
  seq: number;
};

export function seedState(): DemoState {
  return {
    profiles: PROFILES.map((p) => ({ ...p })),
    posts: POSTS.map((p) => ({ ...p })),
    threads: THREADS.map((t) => ({ ...t, messages: t.messages.map((m) => ({ ...m })) })),
    reports: REPORTS.map((r) => ({ ...r })),
    products: PRODUCTS.map((p) => ({ ...p })),
    payments: PAYMENTS.map((p) => ({ ...p })),
    notices: NOTICES.map((n) => ({ ...n })),
    sentLikes: ["u-02", "u-09"],
    wallet: { hearts: 12, passUntil: null },
    myPhoto: 0,
    coupons: [],
    seq: 100,
  };
}

export function won(n: number) {
  return n.toLocaleString("ko-KR") + "원";
}

export function num(n: number) {
  return n.toLocaleString("ko-KR");
}

const PAD = (n: number) => String(n).padStart(2, "0");

export function stampNow() {
  const d = new Date();
  return `${d.getFullYear()}-${PAD(d.getMonth() + 1)}-${PAD(d.getDate())} ${PAD(
    d.getHours()
  )}:${PAD(d.getMinutes())}`;
}

export function clockNow() {
  const d = new Date();
  return `${PAD(d.getMonth() + 1)}-${PAD(d.getDate())} ${PAD(d.getHours())}:${PAD(
    d.getMinutes()
  )}`;
}

export function dateNow() {
  const d = new Date();
  return `${d.getFullYear()}-${PAD(d.getMonth() + 1)}-${PAD(d.getDate())}`;
}

export const AUTO_REPLIES = [
  "오 좋네요 ㅎㅎ",
  "저도 그렇게 생각했어요",
  "그럼 이번 주말은 어때요?",
  "아 진짜요? 몰랐네요",
  "좋아요, 그때 봬요!",
  "지금 막 퇴근했어요 ㅋㅋ",
];
