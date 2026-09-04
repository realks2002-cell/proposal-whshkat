export type Stage = "신청" | "확인" | "배정" | "계약";
export type Pay = "미결제" | "결제완료" | "결제실패";

export type Lead = {
  id: string;
  code: string;
  guardian: string;
  phone: string;
  senior: string;
  age: number;
  region: string;
  disease: string;
  goal: string;
  mobility: string;
  stage: Stage;
  pay: Pay;
  source: string;
  createdAt: string;
  therapistId: string | null;
  memo: string;
  history: { at: string; text: string; by: string }[];
};

export type Therapist = {
  id: string;
  name: string;
  license: "물리치료사" | "운동처방사";
  regions: string[];
  slots: string[];
  load: number;
  capacity: number;
  years: number;
};

export const PRICE = 1_680_000;
export const DEPOSIT = 168_000;

export const REGIONS = ["강남구", "서초구", "송파구", "마포구", "성동구", "노원구"];
export const DISEASES = ["뇌졸중 후 재활", "무릎 관절염", "고관절 수술 후", "파킨슨병", "낙상 후 근력저하", "기타"];
export const GOALS = ["보행 능력 회복", "근력 유지·강화", "통증 완화", "낙상 예방", "일상생활 동작 훈련"];
export const MOBILITY = ["혼자 걸을 수 있음", "지팡이·보행기 사용", "부축 필요", "거의 누워 지냄"];

export const THERAPISTS: Therapist[] = [
  { id: "t1", name: "김도현", license: "물리치료사", regions: ["강남구", "서초구"], slots: ["오전", "오후"], load: 3, capacity: 6, years: 9 },
  { id: "t2", name: "박서연", license: "운동처방사", regions: ["송파구", "강남구"], slots: ["오후"], load: 5, capacity: 6, years: 6 },
  { id: "t3", name: "이준호", license: "물리치료사", regions: ["마포구", "성동구"], slots: ["오전"], load: 2, capacity: 5, years: 12 },
  { id: "t4", name: "최유진", license: "물리치료사", regions: ["노원구", "성동구"], slots: ["오전", "오후"], load: 6, capacity: 6, years: 4 },
  { id: "t5", name: "정민서", license: "운동처방사", regions: ["서초구", "송파구"], slots: ["오전", "오후"], load: 1, capacity: 5, years: 7 },
];

export const SEED_LEADS: Lead[] = [
  {
    id: "l1", code: "R-260901-014", guardian: "김수현", phone: "010-3244-8871",
    senior: "김영자", age: 78, region: "강남구", disease: "뇌졸중 후 재활",
    goal: "보행 능력 회복", mobility: "지팡이·보행기 사용",
    stage: "배정", pay: "결제완료", source: "meta_carousel_a", createdAt: "09-01 09:12",
    therapistId: "t1", memo: "주 2회 오전 희망. 자택 3층 엘리베이터 없음.",
    history: [
      { at: "09-01 09:12", text: "신청 접수", by: "고객" },
      { at: "09-01 09:13", text: "계약금 결제 완료 (168,000원)", by: "고객" },
      { at: "09-01 10:40", text: "상태 확인 → 확인", by: "관리자" },
      { at: "09-01 14:20", text: "김도현 배정", by: "관리자" },
    ],
  },
  {
    id: "l2", code: "R-260901-013", guardian: "이정민", phone: "010-7781-2043",
    senior: "이순복", age: 82, region: "송파구", disease: "무릎 관절염",
    goal: "통증 완화", mobility: "부축 필요",
    stage: "확인", pay: "결제완료", source: "google_search_b", createdAt: "09-01 08:47",
    therapistId: null, memo: "며느리가 결제. 본인 통화는 어려움.",
    history: [
      { at: "09-01 08:47", text: "신청 접수", by: "고객" },
      { at: "09-01 08:49", text: "계약금 결제 완료 (168,000원)", by: "고객" },
      { at: "09-01 11:05", text: "상태 확인 → 확인", by: "관리자" },
    ],
  },
  {
    id: "l3", code: "R-260831-011", guardian: "박지훈", phone: "010-2255-6690",
    senior: "박말순", age: 75, region: "마포구", disease: "낙상 후 근력저하",
    goal: "낙상 예방", mobility: "혼자 걸을 수 있음",
    stage: "신청", pay: "미결제", source: "meta_video_c", createdAt: "08-31 21:33",
    therapistId: null, memo: "",
    history: [{ at: "08-31 21:33", text: "신청 접수", by: "고객" }],
  },
  {
    id: "l4", code: "R-260831-009", guardian: "최은영", phone: "010-9012-4471",
    senior: "최복동", age: 80, region: "서초구", disease: "고관절 수술 후",
    goal: "일상생활 동작 훈련", mobility: "부축 필요",
    stage: "계약", pay: "결제완료", source: "meta_carousel_a", createdAt: "08-31 15:02",
    therapistId: "t5", memo: "9/8 첫 방문 확정.",
    history: [
      { at: "08-31 15:02", text: "신청 접수", by: "고객" },
      { at: "08-31 15:04", text: "계약금 결제 완료 (168,000원)", by: "고객" },
      { at: "08-31 16:10", text: "상태 확인 → 확인", by: "관리자" },
      { at: "08-31 17:35", text: "정민서 배정", by: "관리자" },
      { at: "09-01 09:50", text: "계약 확정", by: "관리자" },
    ],
  },
  {
    id: "l5", code: "R-260830-006", guardian: "장미란", phone: "010-4408-3312",
    senior: "장기수", age: 86, region: "노원구", disease: "파킨슨병",
    goal: "근력 유지·강화", mobility: "거의 누워 지냄",
    stage: "신청", pay: "결제실패", source: "google_search_b", createdAt: "08-30 19:21",
    therapistId: null, memo: "카드 한도 초과로 결제 실패. 재시도 안내 문자 발송함.",
    history: [
      { at: "08-30 19:21", text: "신청 접수", by: "고객" },
      { at: "08-30 19:22", text: "결제 실패 — 한도 초과", by: "시스템" },
      { at: "08-30 19:25", text: "재시도 안내 문자 발송", by: "시스템" },
    ],
  },
];

export const FUNNEL = [
  { k: "랜딩 방문", v: 1240 },
  { k: "상태확인 시작", v: 386 },
  { k: "상태확인 완료", v: 214 },
  { k: "결제 시도", v: 62 },
  { k: "결제 완료", v: 41 },
];

export const SOURCES = [
  { k: "meta_carousel_a", visit: 610, pay: 24 },
  { k: "google_search_b", visit: 402, pay: 12 },
  { k: "meta_video_c", visit: 228, pay: 5 },
];

export const won = (n: number) => n.toLocaleString("ko-KR");
export const now = () => {
  const d = new Date();
  const p = (x: number) => String(x).padStart(2, "0");
  return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
};
