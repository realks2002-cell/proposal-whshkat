export type Role = "customer" | "teacher" | "admin";

export type BookingStatus = "입금대기" | "예약확정" | "수업완료";

export const STATUS_ORDER: BookingStatus[] = ["입금대기", "예약확정", "수업완료"];

export type Teacher = {
  id: string;
  name: string;
  title: string; // 물리치료사 / 운동처방사 / 재활트레이너
  program: string; // 종목
  price: number; // 회당 단가
  rating: number;
  reviewCount: number;
  career: string;
  bio: string;
};

export type Journal = {
  summary: string; // 오늘 진행 내용
  exercises: string; // 수행 운동
  homework: string; // 자가운동 처방
};

export type Evaluation = {
  pain: number; // 통증 NRS 0-10
  rom: number; // 관절가동범위 개선도 %
  posture: string; // 체형 평가
  overall: string; // 종합 소견
  photos: string[]; // 첨부 사진(placeholder 라벨)
};

export type Review = {
  rating: number;
  comment: string;
  at: string;
};

export type ChatMessage = {
  id: string;
  from: "customer" | "teacher";
  text: string;
  at: string;
};

export type Booking = {
  id: string;
  teacherId: string;
  customerName: string;
  program: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  price: number; // 예약 시점 단가(입금 안내용)
  status: BookingStatus;
  createdAt: string;
  paymentConfirmedAt: string | null;
  completedAt: string | null;
  journal: Journal | null;
  evaluation: Evaluation | null;
  review: Review | null;
  messages: ChatMessage[];
  history: { at: string; text: string }[];
};

export type DemoState = {
  role: Role;
  teachers: Teacher[];
  bookings: Booking[];
  commissionRate: number; // 플랫폼 수수료율(%)
  seq: number;
};

export const ME_CUSTOMER = "정민아";

export const BANK = { name: "국민은행", account: "123456-01-789012", holder: "재활센터" };

export const EVAL_PHOTO_TAGS = ["자세 정면", "자세 측면", "동작 수행", "관절 가동"];

export const TIME_SLOTS = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

export const TEACHERS: Teacher[] = [
  {
    id: "t1",
    name: "김서연",
    title: "물리치료사",
    program: "도수치료",
    price: 60_000,
    rating: 4.9,
    reviewCount: 128,
    career: "정형외과 물리치료 9년",
    bio: "허리·목 통증과 어깨 재활 도수치료 전문. 통증 원인을 관절·근막에서 찾아 단계별로 접근합니다.",
  },
  {
    id: "t2",
    name: "박준호",
    title: "운동처방사",
    program: "재활 필라테스",
    price: 55_000,
    rating: 4.7,
    reviewCount: 86,
    career: "스포츠재활 운동처방 7년",
    bio: "수술·부상 후 복귀를 위한 재활 필라테스. 코어 안정화와 정상 움직임 패턴 회복에 중점을 둡니다.",
  },
  {
    id: "t3",
    name: "이하늘",
    title: "재활트레이너",
    program: "체형교정 운동",
    price: 45_000,
    rating: 4.8,
    reviewCount: 64,
    career: "체형교정·교정운동 5년",
    bio: "거북목·골반 불균형 등 생활 자세에서 오는 체형 문제를 운동으로 교정합니다.",
  },
  {
    id: "t4",
    name: "한지민",
    title: "물리치료사",
    program: "도수치료",
    price: 70_000,
    rating: 4.6,
    reviewCount: 52,
    career: "도수치료 전문 11년",
    bio: "만성 통증과 스포츠 손상 도수치료. 검사 기반으로 회복 목표를 함께 설정합니다.",
  },
];

export function teacherById(state: DemoState, id: string): Teacher | undefined {
  return state.teachers.find((t) => t.id === id);
}

export function won(n: number): string {
  return `${n.toLocaleString("ko-KR")}원`;
}

const WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];

export function slotDates(count = 7): { date: string; label: string; weekday: string }[] {
  const out: { date: string; label: string; weekday: string }[] = [];
  const base = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const p = (n: number) => String(n).padStart(2, "0");
    const date = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    out.push({ date, label: `${d.getMonth() + 1}/${d.getDate()}`, weekday: WEEKDAY[d.getDay()] });
  }
  return out;
}

export function dateLabel(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const wd = WEEKDAY[new Date(y, m - 1, d).getDay()];
  return `${m}월 ${d}일 (${wd})`;
}

export function takenSlots(bookings: Booking[], teacherId: string, date: string): Set<string> {
  return new Set(
    bookings
      .filter((b) => b.teacherId === teacherId && b.date === date && b.status !== "수업완료")
      .map((b) => b.time),
  );
}

export type PeriodKey = "2026-07" | "2026-06" | "all";

export const PERIODS: { key: PeriodKey; label: string }[] = [
  { key: "2026-07", label: "2026년 7월" },
  { key: "2026-06", label: "2026년 6월" },
  { key: "all", label: "전체 기간" },
];

export function periodMatch(completedAt: string, period: PeriodKey): boolean {
  if (period === "all") return true;
  return completedAt.slice(0, 7) === period;
}

export type SettlementRow = {
  teacherId: string;
  name: string;
  title: string;
  program: string;
  count: number;
  rate: number;
  gross: number;
  commission: number;
  payout: number;
};

export function settlementRows(state: DemoState, period: PeriodKey): SettlementRow[] {
  return state.teachers.map((t) => {
    const count = state.bookings.filter(
      (b) =>
        b.teacherId === t.id &&
        b.status === "수업완료" &&
        b.completedAt &&
        periodMatch(b.completedAt, period),
    ).length;
    const gross = count * t.price;
    const commission = Math.round((gross * state.commissionRate) / 100);
    const payout = gross - commission;
    return {
      teacherId: t.id,
      name: t.name,
      title: t.title,
      program: t.program,
      count,
      rate: t.price,
      gross,
      commission,
      payout,
    };
  });
}

// ── 시드 데이터 ──────────────────────────────────────────────

function jrnl(summary: string, exercises: string, homework: string): Journal {
  return { summary, exercises, homework };
}
function evl(pain: number, rom: number, posture: string, overall: string, photos: string[]): Evaluation {
  return { pain, rom, posture, overall, photos };
}

let n = 0;
function mk(b: Partial<Booking> & Pick<Booking, "teacherId" | "customerName" | "date" | "time" | "status">): Booking {
  n += 1;
  const t = TEACHERS.find((x) => x.id === b.teacherId)!;
  return {
    id: `bk${n}`,
    teacherId: b.teacherId,
    customerName: b.customerName,
    program: b.program ?? t.program,
    date: b.date,
    time: b.time,
    price: b.price ?? t.price,
    status: b.status,
    createdAt: b.createdAt ?? `${b.date} 09:00`,
    paymentConfirmedAt: b.paymentConfirmedAt ?? null,
    completedAt: b.completedAt ?? null,
    journal: b.journal ?? null,
    evaluation: b.evaluation ?? null,
    review: b.review ?? null,
    messages: b.messages ?? [],
    history: b.history ?? [],
  };
}

export const SEED_BOOKINGS: Booking[] = [
  // 입금 대기 — 관리자 입금 확인 대상
  mk({
    teacherId: "t1",
    customerName: ME_CUSTOMER,
    date: "2026-07-24",
    time: "14:00",
    status: "입금대기",
    createdAt: "2026-07-23 09:12",
    history: [{ at: "2026-07-23 09:12", text: "예약 신청 · 무통장 입금 안내 발송" }],
  }),
  mk({
    teacherId: "t2",
    customerName: "최상현",
    date: "2026-07-25",
    time: "11:00",
    status: "입금대기",
    createdAt: "2026-07-23 10:40",
    history: [{ at: "2026-07-23 10:40", text: "예약 신청 · 무통장 입금 안내 발송" }],
  }),

  // 예약 확정 — 선생님 수업 완료 대상 (채팅 활성)
  mk({
    teacherId: "t1",
    customerName: ME_CUSTOMER,
    date: "2026-07-22",
    time: "15:00",
    status: "예약확정",
    createdAt: "2026-07-21 13:20",
    paymentConfirmedAt: "2026-07-21 15:02",
    messages: [
      { id: "m1", from: "customer", text: "선생님 안녕하세요, 이번엔 왼쪽 어깨가 특히 뻐근해요.", at: "2026-07-21 16:10" },
      { id: "m2", from: "teacher", text: "네 정민아님, 수업 전 10분 일찍 오셔서 가동범위부터 체크할게요.", at: "2026-07-21 17:24" },
      { id: "m3", from: "customer", text: "감사합니다! 편한 복장으로 갈게요.", at: "2026-07-21 18:02" },
    ],
    history: [
      { at: "2026-07-21 13:20", text: "예약 신청 · 무통장 입금 안내 발송" },
      { at: "2026-07-21 15:02", text: "입금 확인 · 예약 확정" },
    ],
  }),
  mk({
    teacherId: "t3",
    customerName: "오지훈",
    date: "2026-07-23",
    time: "10:00",
    status: "예약확정",
    createdAt: "2026-07-22 11:05",
    paymentConfirmedAt: "2026-07-22 14:30",
    messages: [
      { id: "m4", from: "customer", text: "거북목 교정 위주로 봐주실 수 있을까요?", at: "2026-07-22 15:40" },
    ],
    history: [
      { at: "2026-07-22 11:05", text: "예약 신청 · 무통장 입금 안내 발송" },
      { at: "2026-07-22 14:30", text: "입금 확인 · 예약 확정" },
    ],
  }),

  // 수업 완료 — 후기 미작성 (고객 후기 작성 대상)
  mk({
    teacherId: "t1",
    customerName: ME_CUSTOMER,
    date: "2026-07-18",
    time: "15:00",
    status: "수업완료",
    createdAt: "2026-07-16 10:00",
    paymentConfirmedAt: "2026-07-16 12:10",
    completedAt: "2026-07-18 16:05",
    journal: jrnl(
      "우측 어깨 관절 가동범위 회복 세션. 능동 가동범위가 지난 회차 대비 개선되어 저항 운동 단계로 진행.",
      "견갑 안정화 3세트 · 밴드 외회전 3세트 · 흉추 가동성 운동 2세트",
      "벽 슬라이드 하루 2회 10개, 도어 스트레칭 좌우 30초씩",
    ),
    evaluation: evl(
      3,
      65,
      "라운드 숄더 경미, 흉추 후만 개선 중",
      "통증은 초기 6에서 3으로 감소. 외회전 가동범위 양호하며 다음 회차 근력 강화 권장.",
      ["자세 정면", "자세 측면"],
    ),
    history: [
      { at: "2026-07-16 12:10", text: "입금 확인 · 예약 확정" },
      { at: "2026-07-18 16:05", text: "수업 완료 · 재활일지 · 평가지 작성" },
    ],
  }),

  // 수업 완료 — 후기 작성됨 (열람 + 정산 집계)
  mk({
    teacherId: "t2",
    customerName: ME_CUSTOMER,
    date: "2026-07-15",
    time: "13:00",
    status: "수업완료",
    createdAt: "2026-07-13 09:30",
    paymentConfirmedAt: "2026-07-13 11:00",
    completedAt: "2026-07-15 14:10",
    journal: jrnl(
      "코어 안정화 중심 재활 필라테스. 골반 중립 유지 능력 향상.",
      "브릿지 3세트 · 데드버그 3세트 · 사이드플랭크 2세트",
      "데드버그 하루 10회 2세트, 호흡 운동 취침 전 5분",
    ),
    evaluation: evl(
      2,
      70,
      "골반 전방경사 개선, 좌우 균형 양호",
      "코어 활성도가 좋아졌고 일상 동작 시 허리 부담 감소. 강도 상향 가능.",
      ["자세 측면", "동작 수행"],
    ),
    review: { rating: 5, comment: "동작 하나하나 이유를 설명해주셔서 집에서도 따라 하기 쉬웠어요. 허리가 훨씬 편해졌습니다.", at: "2026-07-16 20:12" },
    history: [
      { at: "2026-07-13 11:00", text: "입금 확인 · 예약 확정" },
      { at: "2026-07-15 14:10", text: "수업 완료 · 재활일지 · 평가지 작성" },
      { at: "2026-07-16 20:12", text: "고객 후기 · 별점 등록" },
    ],
  }),
  mk({
    teacherId: "t1",
    customerName: "최상현",
    date: "2026-07-12",
    time: "11:00",
    status: "수업완료",
    completedAt: "2026-07-12 12:05",
    journal: jrnl("요추 도수치료 및 신경가동술.", "골반 교정 · 요추 견인 · 하지 신경가동", "맥켄지 신전 운동 하루 3회"),
    evaluation: evl(4, 55, "요추 전만 감소", "좌골 신경 증상 완화. 지속적 신전 운동 필요.", ["자세 측면"]),
    review: { rating: 5, comment: "다리 저림이 확실히 줄었어요. 꼼꼼하게 봐주십니다.", at: "2026-07-13 09:40" },
    history: [{ at: "2026-07-12 12:05", text: "수업 완료 · 재활일지 · 평가지 작성" }],
  }),
  mk({
    teacherId: "t3",
    customerName: "윤세라",
    date: "2026-07-10",
    time: "16:00",
    status: "수업완료",
    completedAt: "2026-07-10 17:02",
    journal: jrnl("거북목 교정 운동.", "턱 당기기 · 흉추 신전 · 견갑 후인", "폼롤러 흉추 이완 하루 5분"),
    evaluation: evl(2, 60, "전방머리자세(FHP) 개선", "경추 정렬 호전. 근지구력 강화 단계 진입.", ["자세 정면", "자세 측면", "동작 수행"]),
    review: { rating: 4, comment: "자세 사진으로 변화를 보여주셔서 동기부여가 됐어요.", at: "2026-07-11 10:20" },
    history: [{ at: "2026-07-10 17:02", text: "수업 완료 · 재활일지 · 평가지 작성" }],
  }),
  mk({
    teacherId: "t1",
    customerName: "배성민",
    date: "2026-07-08",
    time: "17:00",
    status: "수업완료",
    completedAt: "2026-07-08 18:00",
    journal: jrnl("목·어깨 도수치료.", "상부승모근 이완 · 견갑 가동 · 경추 정렬", "온열 후 스트레칭 하루 2회"),
    evaluation: evl(3, 62, "라운드 숄더 개선", "긴장성 두통 빈도 감소. 자세 습관 교정 병행 권장.", ["자세 측면"]),
    review: { rating: 5, comment: "두통이 줄었어요. 설명이 친절합니다.", at: "2026-07-09 08:50" },
    history: [{ at: "2026-07-08 18:00", text: "수업 완료 · 재활일지 · 평가지 작성" }],
  }),

  // 지난달(6월) 완료분 — 기간 필터 검증용
  mk({
    teacherId: "t2",
    customerName: "오지훈",
    date: "2026-06-28",
    time: "14:00",
    status: "수업완료",
    completedAt: "2026-06-28 15:00",
    journal: jrnl("무릎 수술 후 재활.", "대퇴사두근 세팅 · 균형 운동", "실내 자전거 하루 15분"),
    evaluation: evl(3, 58, "슬관절 굴곡 회복 중", "관절 안정성 향상. 근력 운동 강도 상향.", ["동작 수행"]),
    review: { rating: 5, comment: "수술 후 회복이 순조로워요.", at: "2026-06-29 11:00" },
    history: [{ at: "2026-06-28 15:00", text: "수업 완료 · 재활일지 · 평가지 작성" }],
  }),
  mk({
    teacherId: "t4",
    customerName: "최상현",
    date: "2026-06-20",
    time: "13:00",
    status: "수업완료",
    completedAt: "2026-06-20 14:05",
    journal: jrnl("만성 요통 도수치료.", "요추 관절가동 · 근막 이완", "고양이 자세 스트레칭 하루 2회"),
    evaluation: evl(4, 52, "요추 가동성 제한", "만성 긴장 완화. 지속 관리 필요.", ["자세 측면"]),
    review: { rating: 4, comment: "오래된 허리 통증이 조금씩 나아집니다.", at: "2026-06-21 09:30" },
    history: [{ at: "2026-06-20 14:05", text: "수업 완료 · 재활일지 · 평가지 작성" }],
  }),
  mk({
    teacherId: "t1",
    customerName: "윤세라",
    date: "2026-06-15",
    time: "10:00",
    status: "수업완료",
    completedAt: "2026-06-15 11:00",
    journal: jrnl("어깨 충돌증후군 도수치료.", "회전근개 강화 · 견갑 안정화", "밴드 운동 하루 2세트"),
    evaluation: evl(3, 60, "견갑 리듬 개선", "통증 감소, 근력 강화 단계.", ["자세 정면"]),
    review: { rating: 5, comment: "팔 올리기가 훨씬 수월해졌어요.", at: "2026-06-16 19:00" },
    history: [{ at: "2026-06-15 11:00", text: "수업 완료 · 재활일지 · 평가지 작성" }],
  }),
];

export const SEED: DemoState = {
  role: "customer",
  teachers: TEACHERS.map((t) => ({ ...t })),
  bookings: SEED_BOOKINGS,
  commissionRate: 15,
  seq: 100,
};
