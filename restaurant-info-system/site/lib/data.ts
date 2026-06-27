export type Importance = "긴급" | "중요" | "일반";
export type Status = "확인전" | "확인중" | "완료" | "보류";
export type Verify = "검증완료" | "확인필요" | "미확인";
export type SourceType = "공식자료" | "언론보도" | "커뮤니티" | "블로그" | "직접등록";

export type InfoItem = {
  id: number;
  title: string;
  store: string;
  region: string;
  category: string;
  person?: string;
  phone?: string;
  keywords: string[];
  source: SourceType;
  sourceUrl?: string;
  importance: Importance;
  status: Status;
  verify: Verify;
  owner: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  files: number;
  comments: number;
  favorite: boolean;
  summary: string;
};

export const INFO: InfoItem[] = [
  {
    id: 1042,
    title: "성수동 신규 오마카세 '하루' — 디저트 협업 가능성 검토",
    store: "스시 하루",
    region: "서울 성동구 성수동",
    category: "협업 후보",
    person: "김도윤 대표",
    phone: "02-466-2200",
    keywords: ["오마카세", "성수동", "디저트협업", "프리미엄"],
    source: "블로그",
    sourceUrl: "https://blog.naver.com/example/haru-omakase",
    importance: "중요",
    status: "확인중",
    verify: "확인필요",
    owner: "이서연",
    author: "박지훈",
    createdAt: "2026-06-17 14:22",
    updatedAt: "2026-06-18 09:10",
    files: 3,
    comments: 4,
    favorite: true,
    summary:
      "오픈 6주 차, 예약 대기 2주. 자체 디저트 라인이 없어 협업 여지 큼. 대표가 SNS 마케팅에 적극적.",
  },
  {
    id: 1041,
    title: "망원동 '리코타 가든' 위생 행정처분 이력 확인 요망",
    store: "리코타 가든",
    region: "서울 마포구 망원동",
    category: "리스크 모니터링",
    person: "—",
    phone: "02-333-1188",
    keywords: ["파스타", "망원동", "위생점검", "행정처분"],
    source: "공식자료",
    sourceUrl: "https://www.foodsafetykorea.go.kr/example",
    importance: "긴급",
    status: "확인전",
    verify: "미확인",
    owner: "이서연",
    author: "이서연",
    createdAt: "2026-06-18 08:40",
    updatedAt: "2026-06-18 08:40",
    files: 1,
    comments: 0,
    favorite: false,
    summary:
      "식약처 공개자료에서 행정처분 키워드 감지. 처분 시점·사유 교차확인 필요. 제휴 진행 보류 권고.",
  },
  {
    id: 1040,
    title: "연남동 베이커리 '밀과효모' — 인스타 팔로워 12만, 제휴 제안",
    store: "밀과효모",
    region: "서울 마포구 연남동",
    category: "협업 후보",
    person: "정하늘 실장",
    phone: "010-2841-7765",
    keywords: ["베이커리", "연남동", "인스타", "팝업"],
    source: "커뮤니티",
    sourceUrl: "https://www.instagram.com/example",
    importance: "중요",
    status: "완료",
    verify: "검증완료",
    owner: "박지훈",
    author: "최민재",
    createdAt: "2026-06-15 11:05",
    updatedAt: "2026-06-17 16:48",
    files: 5,
    comments: 7,
    favorite: true,
    summary:
      "팝업 협업 1차 미팅 완료. 8월 성수 팝업 입점 긍정 검토. 정산 조건 협의 단계.",
  },
  {
    id: 1039,
    title: "제주 '바다양식장 직영 횟집' 신선도 컨셉 — 지역 확장 후보",
    store: "해녀의 부엌",
    region: "제주 서귀포시",
    category: "지역 확장",
    person: "고은비 점주",
    phone: "064-738-9900",
    keywords: ["횟집", "제주", "산지직송", "로컬"],
    source: "언론보도",
    sourceUrl: "https://news.example.com/jeju-haenyeo",
    importance: "일반",
    status: "확인중",
    verify: "확인필요",
    owner: "최민재",
    author: "박지훈",
    createdAt: "2026-06-14 17:30",
    updatedAt: "2026-06-16 10:12",
    files: 2,
    comments: 2,
    favorite: false,
    summary:
      "지역 미디어 3건 노출. 직영 양식 스토리 강점. 물류·배송 단가 확인 후 재검토.",
  },
  {
    id: 1038,
    title: "강남 '미슐랭 빕구르망' 한식당 폐업설 — 출처 교차확인",
    store: "한상차림 본점",
    region: "서울 강남구 신사동",
    category: "리스크 모니터링",
    person: "—",
    phone: "—",
    keywords: ["한식", "강남", "빕구르망", "폐업설"],
    source: "커뮤니티",
    sourceUrl: "https://cafe.example.com/thread/55021",
    importance: "중요",
    status: "보류",
    verify: "미확인",
    owner: "이서연",
    author: "최민재",
    createdAt: "2026-06-13 09:55",
    updatedAt: "2026-06-13 13:20",
    files: 0,
    comments: 1,
    favorite: false,
    summary:
      "커뮤니티 단일 출처 루머. 공식 채널·전화 확인 모두 미응답. 신뢰도 낮아 보류 처리.",
  },
  {
    id: 1037,
    title: "부산 광안리 '루프탑 비스트로' — 여름 시즌 콘텐츠 협업",
    store: "오션뷰 비스트로",
    region: "부산 수영구 광안동",
    category: "콘텐츠 협업",
    person: "장우진 대표",
    phone: "051-757-3030",
    keywords: ["루프탑", "광안리", "야경", "여름시즌"],
    source: "블로그",
    sourceUrl: "https://blog.example.com/gwangan-rooftop",
    importance: "일반",
    status: "완료",
    verify: "검증완료",
    owner: "박지훈",
    author: "이서연",
    createdAt: "2026-06-12 15:40",
    updatedAt: "2026-06-15 09:02",
    files: 4,
    comments: 5,
    favorite: false,
    summary:
      "여름 야경 콘텐츠 촬영 협의 완료. 7월 셋째 주 촬영 확정. 정산·송출 일정 공유됨.",
  },
  {
    id: 1036,
    title: "대구 '수제버거 골목' 3개 점포 묶음 — 거리 단위 기획",
    store: "삼덕동 버거골목",
    region: "대구 중구 삼덕동",
    category: "기획 발굴",
    person: "—",
    phone: "—",
    keywords: ["수제버거", "대구", "골목상권", "묶음기획"],
    source: "직접등록",
    importance: "일반",
    status: "확인전",
    verify: "미확인",
    owner: "최민재",
    author: "최민재",
    createdAt: "2026-06-11 10:18",
    updatedAt: "2026-06-11 10:18",
    files: 1,
    comments: 0,
    favorite: false,
    summary:
      "현장 답사 메모 기반 직접 등록. 3개 점포 공동 프로모션 가능성. 점주 컨택 전 단계.",
  },
  {
    id: 1035,
    title: "광주 '백년가게 국밥집' — 노포 스토리 콘텐츠 후보",
    store: "할매국밥",
    region: "광주 동구 충장로",
    category: "콘텐츠 협업",
    person: "오정심 사장",
    phone: "062-228-4567",
    keywords: ["국밥", "광주", "노포", "백년가게"],
    source: "언론보도",
    sourceUrl: "https://news.example.com/baek-store",
    importance: "일반",
    status: "확인중",
    verify: "검증완료",
    owner: "이서연",
    author: "박지훈",
    createdAt: "2026-06-10 13:25",
    updatedAt: "2026-06-12 11:40",
    files: 2,
    comments: 3,
    favorite: true,
    summary:
      "중소벤처기업부 백년가게 인증 확인. 노포 스토리텔링 강점. 촬영 일정 조율 중.",
  },
];

export const COMMENTS = [
  { id: 1, author: "이서연", role: "팀장", time: "2026-06-18 09:10", body: "대표님 통화함. 디저트 라인 협업에 긍정적. 다음 주 샘플 미팅 잡자.", kind: "comment" as const },
  { id: 2, author: "박지훈", role: "에디터", time: "2026-06-17 18:02", body: "예약 대기 2주 확인. 수요는 충분해 보임. 단가표 첨부함.", kind: "comment" as const },
  { id: 3, author: "시스템", role: "이력", time: "2026-06-17 16:30", body: "처리상태가 '확인전' → '확인중'으로 변경됨 (변경자: 박지훈)", kind: "history" as const },
  { id: 4, author: "최민재", role: "리서처", time: "2026-06-17 14:25", body: "블로그 원문 출처 검증함. 광고성 글 아님. 실방문 후기로 판단.", kind: "comment" as const },
];

export const USERS = [
  { id: 1, name: "이서연", account: "seoyeon.lee", role: "관리자", perm: "조회·등록·수정·삭제", dept: "콘텐츠기획팀", status: "활성", last: "2026-06-18 09:32" },
  { id: 2, name: "박지훈", account: "jihoon.park", role: "에디터", perm: "조회·등록·수정", dept: "콘텐츠기획팀", status: "활성", last: "2026-06-18 08:51" },
  { id: 3, name: "최민재", account: "minjae.choi", role: "리서처", perm: "조회·등록", dept: "리서치팀", status: "활성", last: "2026-06-17 19:14" },
  { id: 4, name: "한지우", account: "jiwoo.han", role: "뷰어", perm: "조회", dept: "마케팅팀", status: "활성", last: "2026-06-16 13:40" },
  { id: 5, name: "송태현", account: "taehyun.song", role: "리서처", perm: "조회·등록", dept: "리서치팀", status: "비활성", last: "2026-05-29 11:02" },
];

export const importanceTone: Record<Importance, string> = {
  긴급: "bg-red-50 text-red-700 ring-red-600/20",
  중요: "bg-amber-50 text-amber-800 ring-amber-600/20",
  일반: "bg-[#f5f5f5] text-[#6b7280] ring-[#d7d7d7]",
};

export const statusTone: Record<Status, string> = {
  확인전: "bg-[#f5f5f5] text-[#6b7280] ring-[#d7d7d7]",
  확인중: "bg-[#447d9b]/10 text-[#366379] ring-[#447d9b]/25",
  완료: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  보류: "bg-amber-50 text-amber-800 ring-amber-600/20",
};

export const verifyTone: Record<Verify, string> = {
  검증완료: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  확인필요: "bg-amber-50 text-amber-800 ring-amber-600/20",
  미확인: "bg-[#f5f5f5] text-[#6b7280] ring-[#d7d7d7]",
};
