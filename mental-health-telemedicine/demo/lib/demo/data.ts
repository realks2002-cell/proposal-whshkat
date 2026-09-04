export type Specialty = "우울" | "불안" | "불면" | "ADHD" | "공황" | "번아웃" | "청소년";

export type Doctor = {
  id: string;
  name: string;
  hospital: string;
  region: string;
  specialties: Specialty[];
  rating: number;
  reviewCount: number;
  firstFee: number;
  followFee: number;
  years: number;
  intro: string;
  career: string[];
  hours: string;
  initial: string;
  tone: string;
};

export const DOCTORS: Doctor[] = [
  {
    id: "d1",
    name: "김서윤",
    hospital: "마음결정신건강의학과의원",
    region: "서울 마포",
    specialties: ["우울", "번아웃", "불면"],
    rating: 4.9,
    reviewCount: 214,
    firstFee: 66000,
    followFee: 38000,
    years: 14,
    intro: "약을 늘리기 전에 생활 리듬부터 함께 정리합니다. 처음 오시는 분께는 30분을 온전히 씁니다.",
    career: [
      "연세대학교 의과대학 졸업",
      "세브란스병원 정신건강의학과 전문의",
      "대한우울조울병학회 정회원",
      "現 마음결정신건강의학과의원 원장",
    ],
    hours: "평일 10:00 - 20:00 / 토 10:00 - 14:00",
    initial: "김",
    tone: "from-[#0E7490] to-[#0F766E]",
  },
  {
    id: "d2",
    name: "박준호",
    hospital: "온기정신건강의학과의원",
    region: "경기 성남",
    specialties: ["공황", "불안", "우울"],
    rating: 4.8,
    reviewCount: 176,
    firstFee: 60000,
    followFee: 35000,
    years: 11,
    intro: "공황 발작이 반복되는 분들을 오래 봐 왔습니다. 발작 상황을 시간 단위로 함께 되짚습니다.",
    career: [
      "성균관대학교 의과대학 졸업",
      "삼성서울병원 정신건강의학과 전문의",
      "대한불안의학회 학술위원",
      "現 온기정신건강의학과의원 대표원장",
    ],
    hours: "평일 09:30 - 19:00",
    initial: "박",
    tone: "from-[#155E75] to-[#0E7490]",
  },
  {
    id: "d3",
    name: "이하람",
    hospital: "서울숲마인드클리닉",
    region: "서울 성동",
    specialties: ["ADHD", "청소년", "불안"],
    rating: 4.9,
    reviewCount: 302,
    firstFee: 72000,
    followFee: 40000,
    years: 16,
    intro: "성인 ADHD 진단과 약물 조절을 주로 봅니다. 검사 결과지는 항상 함께 읽고 설명드립니다.",
    career: [
      "서울대학교 의과대학 졸업",
      "서울대학교병원 소아청소년정신과 전임의",
      "대한소아청소년정신의학회 정회원",
      "現 서울숲마인드클리닉 원장",
    ],
    hours: "평일 11:00 - 21:00",
    initial: "이",
    tone: "from-[#0F766E] to-[#0E7490]",
  },
  {
    id: "d4",
    name: "정민아",
    hospital: "밤과낮정신건강의학과의원",
    region: "부산 해운대",
    specialties: ["불면", "우울", "번아웃"],
    rating: 4.7,
    reviewCount: 128,
    firstFee: 55000,
    followFee: 32000,
    years: 9,
    intro: "수면제를 오래 드신 분의 감량 계획을 같이 세웁니다. 수면일지를 앱으로 받아 확인합니다.",
    career: [
      "부산대학교 의과대학 졸업",
      "부산대학교병원 정신건강의학과 전문의",
      "대한수면의학회 정회원",
      "現 밤과낮정신건강의학과의원 원장",
    ],
    hours: "평일 10:00 - 19:00 / 수 야간 22:00까지",
    initial: "정",
    tone: "from-[#0E7490] to-[#155E75]",
  },
  {
    id: "d5",
    name: "최우진",
    hospital: "다시봄정신건강의학과",
    region: "대전 유성",
    specialties: ["우울", "불안", "청소년"],
    rating: 4.6,
    reviewCount: 91,
    firstFee: 52000,
    followFee: 30000,
    years: 7,
    intro: "첫 진료가 부담스러운 분을 위해 문진 내용을 미리 읽고 들어갑니다. 말을 재촉하지 않습니다.",
    career: [
      "충남대학교 의과대학 졸업",
      "충남대학교병원 정신건강의학과 전문의",
      "現 다시봄정신건강의학과 진료과장",
    ],
    hours: "평일 09:00 - 18:00",
    initial: "최",
    tone: "from-[#0F766E] to-[#155E75]",
  },
  {
    id: "d6",
    name: "한지수",
    hospital: "고요한숲정신건강의학과의원",
    region: "인천 연수",
    specialties: ["공황", "불면", "ADHD"],
    rating: 4.8,
    reviewCount: 145,
    firstFee: 58000,
    followFee: 34000,
    years: 12,
    intro: "약 부작용에 예민한 분들의 용량 조절을 촘촘히 합니다. 재진은 짧게, 자주 봅니다.",
    career: [
      "고려대학교 의과대학 졸업",
      "고려대학교 안암병원 정신건강의학과 전문의",
      "대한정신약물학회 정회원",
      "現 고요한숲정신건강의학과의원 원장",
    ],
    hours: "평일 10:00 - 20:00",
    initial: "한",
    tone: "from-[#155E75] to-[#0F766E]",
  },
];

export const SPECIALTIES: Specialty[] = ["우울", "불안", "불면", "ADHD", "공황", "번아웃", "청소년"];

export type Review = {
  id: string;
  doctorId: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  visible: boolean;
  reported?: boolean;
};

export const SEED_REVIEWS: Review[] = [
  { id: "r1", doctorId: "d1", author: "이**", rating: 5, text: "5분 만에 끝나는 진료만 받다가 30분을 온전히 이야기한 건 처음이었어요. 약 이야기보다 요즘 잠을 몇 시에 자는지부터 물어보셔서 오히려 마음이 놓였습니다.", date: "2026-08-24", visible: true },
  { id: "r2", doctorId: "d1", author: "정**", rating: 5, text: "휴직 이야기를 꺼냈을 때 판단하지 않고 들어주셨습니다. 다음 상담까지 뭘 해보면 좋을지 두 가지만 정해주신 게 도움이 됐어요.", date: "2026-08-19", visible: true },
  { id: "r3", doctorId: "d1", author: "김**", rating: 4, text: "예약 시간이 정확했고 통화 품질도 좋았습니다. 다만 제가 말이 길어져서 시간이 부족했는데 연장 기능을 몰라서 못 썼네요.", date: "2026-08-11", visible: true },
  { id: "r4", doctorId: "d2", author: "박**", rating: 5, text: "지하철에서 공황이 오는 상황을 시간대별로 다 적어보게 하셨어요. 제 발작에 패턴이 있다는 걸 처음 알았습니다.", date: "2026-08-22", visible: true },
  { id: "r5", doctorId: "d2", author: "윤**", rating: 4, text: "재진 15분이 짧을까 걱정했는데 지난 상담 내용을 이미 보고 계셔서 바로 본론으로 들어갈 수 있었습니다.", date: "2026-08-15", visible: true },
  { id: "r6", doctorId: "d3", author: "서**", rating: 5, text: "성인 ADHD 검사 결과를 항목마다 짚어가며 설명해 주셨습니다. 약을 시작할지 말지도 제 선택으로 남겨주셨어요.", date: "2026-08-26", visible: true },
  { id: "r7", doctorId: "d3", author: "강**", rating: 5, text: "아이 진료로 시작했다가 제 상담까지 받게 됐습니다. 아이 말을 끊지 않고 끝까지 들어주시는 게 인상적이었어요.", date: "2026-08-08", visible: true },
  { id: "r8", doctorId: "d4", author: "오**", rating: 4, text: "수면제를 3년 먹었는데 줄이는 일정을 표로 만들어 주셨습니다. 무작정 끊으라고 안 하셔서 좋았어요.", date: "2026-08-20", visible: true },
  { id: "r9", doctorId: "d5", author: "문**", rating: 5, text: "말이 잘 안 나와서 한참 멈췄는데 기다려 주셨습니다. 사전 문진에 적었던 내용을 이미 읽고 계셔서 처음부터 설명 안 해도 됐어요.", date: "2026-08-18", visible: true },
  { id: "r10", doctorId: "d6", author: "배**", rating: 5, text: "약 부작용으로 손이 떨린다고 하니 바로 용량을 조정해 주셨어요. 재진 간격도 제 상태에 맞춰 잡아주십니다.", date: "2026-08-25", visible: true },
  { id: "r11", doctorId: "d6", author: "신**", rating: 3, text: "상담 자체는 만족스러웠지만 예약 시간보다 4분 늦게 연결됐습니다.", date: "2026-08-05", visible: false },
];

export type Ingredient = { id: string; name: string; category: string; enabled: boolean; note: string };

export const SEED_INGREDIENTS: Ingredient[] = [
  { id: "i1", name: "에스시탈로프람", category: "항우울제 (SSRI)", enabled: true, note: "우울·불안 1차 선택" },
  { id: "i2", name: "설트랄린", category: "항우울제 (SSRI)", enabled: true, note: "우울·공황" },
  { id: "i3", name: "플루옥세틴", category: "항우울제 (SSRI)", enabled: true, note: "우울·강박" },
  { id: "i4", name: "부프로피온", category: "항우울제 (NDRI)", enabled: true, note: "무기력·집중저하 동반" },
  { id: "i5", name: "미르타자핀", category: "항우울제 (NaSSA)", enabled: true, note: "불면·식욕저하 동반" },
  { id: "i6", name: "부스피론", category: "항불안제", enabled: true, note: "비의존성 항불안" },
  { id: "i7", name: "프로프라놀롤", category: "베타차단제", enabled: true, note: "수행불안·수전증" },
  { id: "i8", name: "트라조돈", category: "수면유도", enabled: true, note: "비벤조계 수면 보조" },
  { id: "i9", name: "멜라토닌 서방정", category: "수면유도", enabled: true, note: "수면리듬 교정" },
  { id: "i10", name: "쿠에티아핀", category: "비정형 항정신병", enabled: true, note: "저용량 수면·기분안정" },
  { id: "i11", name: "알프라졸람", category: "벤조디아제핀", enabled: false, note: "향정신성 · 비대면 처방 제한" },
  { id: "i12", name: "클로나제팜", category: "벤조디아제핀", enabled: false, note: "향정신성 · 비대면 처방 제한" },
  { id: "i13", name: "졸피뎀", category: "수면유도 (향정)", enabled: false, note: "향정신성 · 비대면 처방 제한" },
  { id: "i14", name: "메틸페니데이트", category: "ADHD 치료제 (향정)", enabled: false, note: "향정신성 · 대면 초진 필수" },
  { id: "i15", name: "아토목세틴", category: "ADHD 치료제 (비향정)", enabled: true, note: "비향정 ADHD 치료" },
];

export type Applicant = {
  id: string;
  name: string;
  license: string;
  hospital: string;
  specialty: string;
  appliedAt: string;
  years: number;
  status: "대기" | "승인" | "반려";
};

export const SEED_APPLICANTS: Applicant[] = [
  { id: "a1", name: "노은영", license: "제 118742 호", hospital: "숨결정신건강의학과의원", specialty: "우울 · 불안", appliedAt: "2026-08-29", years: 8, status: "대기" },
  { id: "a2", name: "임도현", license: "제 104533 호", hospital: "한강마인드케어", specialty: "공황 · 불면", appliedAt: "2026-08-28", years: 13, status: "대기" },
  { id: "a3", name: "송가은", license: "제 129011 호", hospital: "봄날정신건강의학과", specialty: "청소년 · ADHD", appliedAt: "2026-08-27", years: 6, status: "대기" },
  { id: "a4", name: "김서윤", license: "제 097215 호", hospital: "마음결정신건강의학과의원", specialty: "우울 · 번아웃", appliedAt: "2026-08-11", years: 14, status: "승인" },
  { id: "a5", name: "박준호", license: "제 101884 호", hospital: "온기정신건강의학과의원", specialty: "공황 · 불안", appliedAt: "2026-08-09", years: 11, status: "승인" },
  { id: "a6", name: "유상혁", license: "제 133620 호", hospital: "미기재", specialty: "미기재", appliedAt: "2026-08-06", years: 2, status: "반려" },
];

export const PHARMACIES = [
  { id: "p1", name: "연세온누리약국", distance: 180, hours: "09:00 - 21:00", phone: "02-336-4180", open: true, x: 34, y: 42 },
  { id: "p2", name: "마포365약국", distance: 320, hours: "24시간 운영", phone: "02-712-0365", open: true, x: 62, y: 28 },
  { id: "p3", name: "가온한마음약국", distance: 540, hours: "09:30 - 19:00", phone: "02-322-7714", open: true, x: 22, y: 68 },
  { id: "p4", name: "서교중앙약국", distance: 760, hours: "10:00 - 22:00", phone: "02-334-2288", open: true, x: 74, y: 62 },
  { id: "p5", name: "합정메디컬약국", distance: 1100, hours: "09:00 - 18:30", phone: "02-3143-9001", open: false, x: 48, y: 82 },
];

export const CARDS = [
  { id: "c1", brand: "신한카드", last4: "4412", label: "체크" },
  { id: "c2", brand: "현대카드", last4: "9037", label: "신용" },
  { id: "c3", brand: "카카오뱅크", last4: "2258", label: "체크" },
];

export const SYMPTOMS = [
  "잠들기 어렵거나 자주 깬다",
  "이유 없이 가슴이 답답하다",
  "집중이 잘 안 된다",
  "식욕이 줄었거나 늘었다",
  "사람 만나는 게 부담스럽다",
  "쉽게 짜증이 난다",
  "무기력해서 아무것도 하기 싫다",
  "갑자기 심장이 빨리 뛴다",
];

export const CURRENT_MEDS = ["복용 중인 약 없음", "에스시탈로프람 10mg", "설트랄린 50mg", "트라조돈 25mg", "멜라토닌 서방정 2mg", "직접 입력"];

export type Booking = {
  id: string;
  doctorId: string;
  doctorName: string;
  hospital: string;
  patientName: string;
  patientAge: number;
  type: "초진" | "재진";
  date: string;
  time: string;
  minutes: number;
  fee: number;
  status: "요청" | "확정" | "완료" | "거절";
  paid: boolean;
  intake?: { symptoms: string[]; meds: string; concern: string };
  reviewed?: boolean;
  extendedMin?: number;
  summary?: string;
};

export const SEED_BOOKINGS: Booking[] = [
  {
    id: "b1", doctorId: "d1", doctorName: "김서윤", hospital: "마음결정신건강의학과의원",
    patientName: "윤가영", patientAge: 31, type: "재진", date: "2026-08-31", time: "14:00",
    minutes: 15, fee: 38000, status: "확정", paid: true,
    intake: { symptoms: ["잠들기 어렵거나 자주 깬다", "집중이 잘 안 된다"], meds: "에스시탈로프람 10mg", concern: "약을 2주째 먹고 있는데 새벽에 두세 번 깹니다. 낮에는 나아졌어요." },
    summary: "2026-08-17 초진 · 업무 스트레스 기반 우울감, PHQ-9 14점. 에스시탈로프람 10mg 2주 처방. 수면 유지 곤란 호소, 다음 진료에서 트라조돈 추가 검토하기로 함.",
  },
  {
    id: "b2", doctorId: "d1", doctorName: "김서윤", hospital: "마음결정신건강의학과의원",
    patientName: "조민석", patientAge: 27, type: "초진", date: "2026-08-31", time: "15:30",
    minutes: 30, fee: 66000, status: "확정", paid: true,
    intake: { symptoms: ["무기력해서 아무것도 하기 싫다", "사람 만나는 게 부담스럽다"], meds: "복용 중인 약 없음", concern: "3개월 전 퇴사 후로 아침에 일어나기가 어렵습니다. 병원은 처음이라 뭘 말해야 할지 모르겠어요." },
  },
  {
    id: "b3", doctorId: "d1", doctorName: "김서윤", hospital: "마음결정신건강의학과의원",
    patientName: "한도윤", patientAge: 44, type: "재진", date: "2026-08-31", time: "17:00",
    minutes: 15, fee: 38000, status: "요청", paid: true,
    intake: { symptoms: ["쉽게 짜증이 난다", "잠들기 어렵거나 자주 깬다"], meds: "트라조돈 25mg", concern: "수면제 용량을 줄이고 싶습니다." },
    summary: "2026-08-10 재진 · 트라조돈 25mg 유지. 입면 시간 40분대로 단축. 감량 일정 논의 예정.",
  },
  {
    id: "b4", doctorId: "d1", doctorName: "김서윤", hospital: "마음결정신건강의학과의원",
    patientName: "서예린", patientAge: 22, type: "초진", date: "2026-09-01", time: "11:00",
    minutes: 30, fee: 66000, status: "요청", paid: true,
    intake: { symptoms: ["갑자기 심장이 빨리 뛴다", "이유 없이 가슴이 답답하다"], meds: "복용 중인 약 없음", concern: "지하철에서 숨이 안 쉬어지는 일이 두 번 있었습니다." },
  },
  {
    id: "b5", doctorId: "d1", doctorName: "김서윤", hospital: "마음결정신건강의학과의원",
    patientName: "윤가영", patientAge: 31, type: "초진", date: "2026-08-17", time: "16:00",
    minutes: 30, fee: 66000, status: "완료", paid: true, reviewed: true,
    intake: { symptoms: ["무기력해서 아무것도 하기 싫다", "집중이 잘 안 된다"], meds: "복용 중인 약 없음", concern: "6개월째 일이 손에 안 잡힙니다." },
    summary: "업무 스트레스 기반 우울감, PHQ-9 14점. 에스시탈로프람 10mg 2주 처방.",
  },
  {
    id: "b6", doctorId: "d2", doctorName: "박준호", hospital: "온기정신건강의학과의원",
    patientName: "윤가영", patientAge: 31, type: "초진", date: "2026-07-28", time: "10:30",
    minutes: 30, fee: 60000, status: "완료", paid: true, reviewed: false,
    intake: { symptoms: ["갑자기 심장이 빨리 뛴다"], meds: "복용 중인 약 없음", concern: "출근길에 답답함이 반복됩니다." },
    summary: "상황성 불안. 호흡 훈련 안내, 약물 없이 2주 경과 관찰.",
  },
];

export type PrescriptionItem = { ingredient: string; product: string; dose: string; freq: string; days: number };

export type Prescription = {
  id: string;
  bookingId: string;
  doctorName: string;
  hospital: string;
  patientName: string;
  issuedAt: string;
  items: PrescriptionItem[];
  note: string;
};

export const SEED_PRESCRIPTIONS: Prescription[] = [
  {
    id: "rx1", bookingId: "b5", doctorName: "김서윤", hospital: "마음결정신건강의학과의원",
    patientName: "윤가영", issuedAt: "2026-08-17",
    items: [
      { ingredient: "에스시탈로프람", product: "렉사프로정 10mg", dose: "1정", freq: "1일 1회 아침 식후", days: 14 },
    ],
    note: "복용 첫 주에 메스꺼움이 있을 수 있습니다. 2주 뒤 재진에서 용량을 다시 봅니다.",
  },
];

export type Payment = {
  id: string;
  at: string;
  patientName: string;
  doctorName: string;
  kind: "결제" | "연장 결제" | "취소" | "환불";
  amount: number;
  method: string;
  bookingId: string;
};

export const SEED_PAYMENTS: Payment[] = [
  { id: "pay1", at: "2026-08-30 09:12", patientName: "윤가영", doctorName: "김서윤", kind: "결제", amount: 38000, method: "신한카드 4412", bookingId: "b1" },
  { id: "pay2", at: "2026-08-29 21:40", patientName: "조민석", doctorName: "김서윤", kind: "결제", amount: 66000, method: "현대카드 9037", bookingId: "b2" },
  { id: "pay3", at: "2026-08-29 18:05", patientName: "한도윤", doctorName: "김서윤", kind: "결제", amount: 38000, method: "카카오뱅크 2258", bookingId: "b3" },
  { id: "pay4", at: "2026-08-28 13:22", patientName: "서예린", doctorName: "김서윤", kind: "결제", amount: 66000, method: "신한카드 4412", bookingId: "b4" },
  { id: "pay5", at: "2026-08-27 11:48", patientName: "임채원", doctorName: "이하람", kind: "결제", amount: 72000, method: "국민카드 7761", bookingId: "b90" },
  { id: "pay6", at: "2026-08-27 12:31", patientName: "임채원", doctorName: "이하람", kind: "연장 결제", amount: 12000, method: "국민카드 7761", bookingId: "b90" },
  { id: "pay7", at: "2026-08-26 16:02", patientName: "고은수", doctorName: "정민아", kind: "결제", amount: 32000, method: "하나카드 3390", bookingId: "b91" },
  { id: "pay8", at: "2026-08-26 09:14", patientName: "백지훈", doctorName: "박준호", kind: "취소", amount: -35000, method: "신한카드 1120", bookingId: "b92" },
  { id: "pay9", at: "2026-08-25 20:55", patientName: "노아린", doctorName: "한지수", kind: "결제", amount: 58000, method: "우리카드 5507", bookingId: "b93" },
  { id: "pay10", at: "2026-08-25 14:30", patientName: "심우재", doctorName: "최우진", kind: "환불", amount: -52000, method: "카카오뱅크 8842", bookingId: "b94" },
  { id: "pay11", at: "2026-08-24 19:11", patientName: "장하늘", doctorName: "김서윤", kind: "결제", amount: 66000, method: "현대카드 2214", bookingId: "b95" },
  { id: "pay12", at: "2026-08-24 10:03", patientName: "권민서", doctorName: "이하람", kind: "결제", amount: 40000, method: "신한카드 6621", bookingId: "b96" },
];

export const SETTLEMENT = [
  { doctorName: "김서윤", hospital: "마음결정신건강의학과의원", count: 62, gross: 3164000, rate: 0.15 },
  { doctorName: "이하람", hospital: "서울숲마인드클리닉", count: 58, gross: 3128000, rate: 0.15 },
  { doctorName: "박준호", hospital: "온기정신건강의학과의원", count: 47, gross: 2245000, rate: 0.15 },
  { doctorName: "한지수", hospital: "고요한숲정신건강의학과의원", count: 39, gross: 1846000, rate: 0.12 },
  { doctorName: "정민아", hospital: "밤과낮정신건강의학과의원", count: 31, gross: 1382000, rate: 0.12 },
  { doctorName: "최우진", hospital: "다시봄정신건강의학과", count: 24, gross: 1008000, rate: 0.12 },
];

export const KPI_TREND = [
  { label: "3월", complete: 88, ontime: 91, revisit: 34, rating: 4.5 },
  { label: "4월", complete: 90, ontime: 92, revisit: 38, rating: 4.6 },
  { label: "5월", complete: 91, ontime: 94, revisit: 41, rating: 4.6 },
  { label: "6월", complete: 93, ontime: 95, revisit: 46, rating: 4.7 },
  { label: "7월", complete: 94, ontime: 96, revisit: 51, rating: 4.8 },
  { label: "8월", complete: 96, ontime: 97, revisit: 57, rating: 4.8 },
];

export const ALL_CONSULTS = [
  { id: "cs1", at: "2026-08-31 14:00", patient: "윤가영", doctor: "김서윤", type: "재진", minutes: 15, state: "예정" },
  { id: "cs2", at: "2026-08-31 15:30", patient: "조민석", doctor: "김서윤", type: "초진", minutes: 30, state: "예정" },
  { id: "cs3", at: "2026-08-30 19:00", patient: "임채원", doctor: "이하람", type: "초진", minutes: 35, state: "완료" },
  { id: "cs4", at: "2026-08-30 16:20", patient: "고은수", doctor: "정민아", type: "재진", minutes: 15, state: "완료" },
  { id: "cs5", at: "2026-08-30 11:00", patient: "백지훈", doctor: "박준호", type: "초진", minutes: 0, state: "취소" },
  { id: "cs6", at: "2026-08-29 20:00", patient: "노아린", doctor: "한지수", type: "초진", minutes: 30, state: "완료" },
  { id: "cs7", at: "2026-08-29 14:40", patient: "심우재", doctor: "최우진", type: "초진", minutes: 0, state: "미연결" },
  { id: "cs8", at: "2026-08-28 18:10", patient: "장하늘", doctor: "김서윤", type: "초진", minutes: 30, state: "완료" },
  { id: "cs9", at: "2026-08-28 10:30", patient: "권민서", doctor: "이하람", type: "재진", minutes: 15, state: "완료" },
  { id: "cs10", at: "2026-08-27 21:00", patient: "배소윤", doctor: "한지수", type: "재진", minutes: 15, state: "완료" },
];

export const DRUG_CATALOG = [
  { ingredient: "에스시탈로프람", product: "렉사프로정 10mg" },
  { ingredient: "에스시탈로프람", product: "렉사프로정 5mg" },
  { ingredient: "설트랄린", product: "졸로푸트정 50mg" },
  { ingredient: "플루옥세틴", product: "푸로작캡슐 20mg" },
  { ingredient: "부프로피온", product: "웰부트린서방정 150mg" },
  { ingredient: "미르타자핀", product: "레메론정 15mg" },
  { ingredient: "부스피론", product: "부스파정 5mg" },
  { ingredient: "프로프라놀롤", product: "인데놀정 10mg" },
  { ingredient: "트라조돈", product: "트리티코정 25mg" },
  { ingredient: "멜라토닌 서방정", product: "서카딘서방정 2mg" },
  { ingredient: "쿠에티아핀", product: "쎄로켈정 25mg" },
  { ingredient: "아토목세틴", product: "스트라테라캡슐 25mg" },
  { ingredient: "알프라졸람", product: "자낙스정 0.25mg" },
  { ingredient: "클로나제팜", product: "리보트릴정 0.5mg" },
  { ingredient: "졸피뎀", product: "스틸녹스정 10mg" },
  { ingredient: "메틸페니데이트", product: "콘서타OROS서방정 18mg" },
];

export const FREQ_OPTIONS = ["1일 1회 아침 식후", "1일 1회 저녁 식후", "1일 1회 취침 전", "1일 2회 아침·저녁 식후", "1일 3회 매 식후", "필요 시 복용"];
