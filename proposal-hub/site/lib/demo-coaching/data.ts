// 데모용 목데이터 — DEMO · 샘플 데이터 (실제 고객 아님)
// B2B 코칭 프로젝트 관리·성과 대시보드 (CoachHub)

export type Role = "coachee" | "coach" | "admin";

export type CompetencyClass = "대인" | "개인" | "사고" | "결과";

export type FeedbackType = "질문" | "조언" | "격려" | "수정제안";

export interface Competency {
  id: string;
  cls: CompetencyClass;
  name: string;
}

export interface Project {
  id: string;
  name: string;
  period: string; // 2024.05.01 ~ 2024.08.31
  sessions: number;
  memberCount: number;
}

export interface Coach {
  id: string;
  name: string;
  email: string;
  color: string;
}

export interface Coachee {
  id: string;
  name: string;
  email: string;
  group: string; // 영업1팀
  company: string; // 소속 기업
  coachId: string;
  projectId: string;
  color: string;
}

export interface Indicator {
  id: string;
  text: string;
  cycle: string; // 주 1회 / 매일 / 주 2회
}

export interface Goal {
  id: string;
  coacheeId: string;
  competencyIds: string[];
  title: string;
  description: string;
  reason: string;
  indicators: Indicator[];
  startScore: number;
  targetScore: number;
  progress: number; // 0~100
  createdAt: string;
}

export interface CheckIn {
  id: string;
  goalId: string;
  coacheeId: string;
  periodStart: string; // 2024.05.13
  periodEnd: string; // 2024.05.19
  weekOffset: number; // 0 = 이번 주
  progress: number; // 0~100
  done: string;
  feeling: string;
  obstacle: string;
  nextTry: string;
  question: string;
  createdAt: string;
  hasFeedback: boolean;
}

export interface Feedback {
  id: string;
  checkInId: string;
  coacheeId: string;
  coachId: string;
  type: FeedbackType;
  comment: string;
  nextTopic: string;
  visible: boolean;
  createdAt: string;
}

export interface TrendPoint {
  label: string;
  checkinRate: number;
  progressRate: number;
}

export interface DemoState {
  role: Role;
  meCoacheeId: string;
  meCoachId: string;
  competencies: Competency[];
  projects: Project[];
  coaches: Coach[];
  coachees: Coachee[];
  goals: Goal[];
  checkIns: CheckIn[];
  feedbacks: Feedback[];
  trendHistory: TrendPoint[]; // 지난 5주 (현재 주는 라이브 계산)
}

// ─────────────────────────────────────────────────────────
// 역량 마스터 (선택형)
// ─────────────────────────────────────────────────────────
export const COMPETENCIES: Competency[] = [
  { id: "cp-authenticity", cls: "개인", name: "진정성" },
  { id: "cp-selfmgmt", cls: "개인", name: "자기관리" },
  { id: "cp-initiative", cls: "개인", name: "주도성" },
  { id: "cp-sincerity", cls: "개인", name: "성실성" },
  { id: "cp-communication", cls: "대인", name: "의사소통" },
  { id: "cp-collaboration", cls: "대인", name: "협업" },
  { id: "cp-problem", cls: "사고", name: "문제해결" },
  { id: "cp-creative", cls: "사고", name: "창의적 사고" },
  { id: "cp-performance", cls: "결과", name: "성과창출" },
  { id: "cp-goal", cls: "결과", name: "목표달성" },
];

export const CLASS_ORDER: CompetencyClass[] = ["대인", "개인", "사고", "결과"];

export const CLASS_META: Record<CompetencyClass, { color: string; icon: string }> = {
  대인: { color: "#2563EB", icon: "Users" },
  개인: { color: "#0EA5E9", icon: "User" },
  사고: { color: "#10B981", icon: "Lightbulb" },
  결과: { color: "#F59E0B", icon: "BarChart3" },
};

export const FEEDBACK_META: Record<
  FeedbackType,
  { color: string; bg: string; icon: string }
> = {
  질문: { color: "#2563EB", bg: "#EFF4FF", icon: "HelpCircle" },
  조언: { color: "#0369A1", bg: "#E0F2FE", icon: "Lightbulb" },
  격려: { color: "#B45309", bg: "#FFFBEB", icon: "Heart" },
  수정제안: { color: "#B91C1C", bg: "#FEF2F2", icon: "PenLine" },
};

export const CHART_PRIMARY = "#2563EB";

const compId = (name: string) =>
  COMPETENCIES.find((c) => c.name === name)!.id;

// ─────────────────────────────────────────────────────────
// 시드 데이터
// ─────────────────────────────────────────────────────────
const projects: Project[] = [
  {
    id: "pj-1",
    name: "리더십 성장 프로젝트",
    period: "2024.05.01 ~ 2024.08.31",
    sessions: 8,
    memberCount: 5,
  },
  {
    id: "pj-2",
    name: "성과 향상 프로젝트",
    period: "2024.04.15 ~ 2024.07.15",
    sessions: 6,
    memberCount: 3,
  },
];

const coaches: Coach[] = [
  { id: "coach-1", name: "김서연", email: "seoyeon@coachhub.io", color: "#2563EB" },
  { id: "coach-2", name: "이준호", email: "junho@coachhub.io", color: "#0EA5E9" },
  { id: "coach-3", name: "박민재", email: "minjae@coachhub.io", color: "#0891B2" },
];

const coachees: Coachee[] = [
  { id: "co-1", name: "김지연", email: "jiyeon@how.co.kr", group: "영업1팀", company: "(주)하우컴퍼니", coachId: "coach-1", projectId: "pj-1", color: "#2563EB" },
  { id: "co-2", name: "이도윤", email: "doyun@how.co.kr", group: "마케팅팀", company: "(주)하우컴퍼니", coachId: "coach-1", projectId: "pj-1", color: "#0EA5E9" },
  { id: "co-3", name: "박서준", email: "seojun@how.co.kr", group: "HR팀", company: "(주)하우컴퍼니", coachId: "coach-2", projectId: "pj-1", color: "#0891B2" },
  { id: "co-4", name: "최유리", email: "yuri@daelim.kr", group: "경영지원팀", company: "대림파트너스", coachId: "coach-2", projectId: "pj-2", color: "#F59E0B" },
  { id: "co-5", name: "정민호", email: "minho@daelim.kr", group: "개발팀", company: "대림파트너스", coachId: "coach-3", projectId: "pj-2", color: "#10B981" },
  { id: "co-6", name: "한지우", email: "jiwoo@daelim.kr", group: "디자인팀", company: "대림파트너스", coachId: "coach-3", projectId: "pj-2", color: "#EF4444" },
  { id: "co-7", name: "오세훈", email: "sehun@how.co.kr", group: "영업2팀", company: "(주)하우컴퍼니", coachId: "coach-1", projectId: "pj-1", color: "#3B82F6" },
  { id: "co-8", name: "윤아름", email: "areum@daelim.kr", group: "재무팀", company: "대림파트너스", coachId: "coach-2", projectId: "pj-2", color: "#14B8A6" },
];

let gseq = 0;
const g = (
  coacheeId: string,
  competencyNames: string[],
  title: string,
  description: string,
  reason: string,
  indicators: [string, string][],
  startScore: number,
  targetScore: number,
  progress: number,
  createdAt: string,
): Goal => {
  gseq += 1;
  return {
    id: `goal-${gseq}`,
    coacheeId,
    competencyIds: competencyNames.map(compId),
    title,
    description,
    reason,
    indicators: indicators.map(([text, cycle], i) => ({
      id: `goal-${gseq}-ind-${i + 1}`,
      text,
      cycle,
    })),
    startScore,
    targetScore,
    progress,
    createdAt,
  };
};

const goals: Goal[] = [
  g(
    "co-1",
    ["의사소통"],
    "구성원과의 소통을 높이고 심리적 안전감을 만든다",
    "상대방의 의도를 정확히 이해하고, 내 의견을 명확히 전달하여 업무 커뮤니케이션의 질을 높이고자 합니다.",
    "회의나 협업 과정에서 오해가 발생하거나 의사결정이 지연되는 일이 있었으므로, 이를 개선해 팀의 생산성에 기여하고자 합니다.",
    [
      ["회의 시작 시 팀원 의견을 먼저 묻는다", "주 1회"],
      ["구성원이 말할 때 중간에 끊지 않고 끝까지 듣는다", "매일"],
      ["주 1회 팀원에게 구체적으로 칭찬한다", "주 1회"],
    ],
    5,
    8,
    60,
    "2024.05.06",
  ),
  g(
    "co-1",
    ["목표달성", "자기관리"],
    "업무 계획 수립 및 일정 관리 개선",
    "우선순위를 명확히 설정하고, 계획에 따라 실행하여 업무 효율을 높인다.",
    "마감 지연과 재작업이 반복되는 상황을 줄이고, 일정 관리 역량을 향상시키고자 합니다.",
    [
      ["매일 업무 우선순위를 정하고 일정을 계획한다", "매일"],
      ["계획 대비 진행 상황을 점검하고 필요시 우선순위를 재조정한다", "주 1회"],
      ["마감 기한을 준수하고, 이슈 발생 시 선제적으로 공유한다", "주 1회"],
    ],
    4,
    8,
    45,
    "2024.05.07",
  ),
  g(
    "co-2",
    ["의사소통"],
    "효과적인 피드백 커뮤니케이션 강화",
    "구성원에게 명확하고 건설적인 피드백을 전달해 성장을 돕는다.",
    "피드백이 모호해 개선으로 이어지지 않는 경우가 많아, 전달 방식을 구조화하고자 합니다.",
    [
      ["피드백 시 사실-영향-기대를 구분해 전달한다", "주 1회"],
      ["긍정 피드백과 개선 피드백의 균형을 맞춘다", "주 1회"],
    ],
    5,
    8,
    58,
    "2024.05.06",
  ),
  g(
    "co-3",
    ["자기관리", "성실성"],
    "시간관리 역량 강화",
    "업무 시간을 계획적으로 배분하고 몰입 환경을 만든다.",
    "잦은 업무 전환으로 집중 시간이 부족했던 문제를 개선하고자 합니다.",
    [
      ["오전에 집중 업무 블록 2시간을 확보한다", "매일"],
      ["불필요한 알림을 차단하고 회의 시간을 묶어 배치한다", "주 1회"],
    ],
    5,
    8,
    70,
    "2024.05.03",
  ),
  g(
    "co-4",
    ["협업"],
    "부서 간 협업 프로세스 개선",
    "타 부서와의 협업 흐름을 정리해 병목을 줄인다.",
    "부서 간 정보 공유가 늦어 일정이 지연되는 일이 반복되어 개선하고자 합니다.",
    [
      ["주간 협업 이슈를 공유 채널에 정리해 올린다", "주 1회"],
      ["요청 시 기대 결과와 마감을 함께 전달한다", "매일"],
    ],
    4,
    7,
    52,
    "2024.04.20",
  ),
  g(
    "co-5",
    ["문제해결"],
    "데이터 기반 의사결정 역량 강화",
    "근거 데이터를 바탕으로 문제를 구조적으로 분석한다.",
    "직관에 의존한 결정으로 재작업이 발생해, 분석 프로세스를 정착시키고자 합니다.",
    [
      ["의사결정 전 관련 데이터를 최소 2종 확인한다", "주 1회"],
      ["문제를 원인-영향으로 나누어 문서화한다", "주 1회"],
      ["회고에서 결정의 근거와 결과를 함께 기록한다", "주 2회"],
    ],
    4,
    8,
    40,
    "2024.04.22",
  ),
  g(
    "co-6",
    ["창의적 사고"],
    "아이디어 발상·구체화 역량 강화",
    "다양한 관점에서 아이디어를 발산하고 실행안으로 구체화한다.",
    "아이디어가 실행으로 연결되지 못하는 경우가 많아 구체화 습관을 만들고자 합니다.",
    [
      ["주 1회 레퍼런스 3종을 정리하고 인사이트를 기록한다", "주 1회"],
      ["발상 아이디어를 실행 단위로 쪼개 정리한다", "주 1회"],
    ],
    5,
    8,
    66,
    "2024.04.21",
  ),
  g(
    "co-7",
    ["성과창출", "목표달성"],
    "영업 목표 달성률 향상",
    "핵심 지표를 관리하며 목표 달성 확률을 높인다.",
    "월 목표 편차가 커서, 주 단위 관리로 안정적인 성과를 만들고자 합니다.",
    [
      ["주간 파이프라인을 점검하고 우선 고객을 선정한다", "주 1회"],
      ["미팅 후 후속 액션을 24시간 내 실행한다", "매일"],
    ],
    5,
    9,
    48,
    "2024.05.08",
  ),
  g(
    "co-8",
    ["의사소통", "협업"],
    "리더십 역량 강화",
    "팀원의 성장을 돕는 리더십 행동을 습관화한다.",
    "실무에 집중하느라 팀원 코칭이 부족했던 점을 개선하고자 합니다.",
    [
      ["주 1회 1:1 미팅 및 피드백을 제공한다", "주 1회"],
      ["팀원 피드백을 반영해 개선 조치를 실행한다", "주 1회"],
      ["의사결정 시 데이터 기반으로 검토한다", "주 1회"],
      ["리더십 관련 도서/강의를 학습한다", "주 2회"],
    ],
    4,
    8,
    68,
    "2024.05.02",
  ),
];

let cseq = 0;
const ck = (
  goalId: string,
  coacheeId: string,
  periodStart: string,
  periodEnd: string,
  weekOffset: number,
  progress: number,
  done: string,
  feeling: string,
  obstacle: string,
  nextTry: string,
  question: string,
  createdAt: string,
  hasFeedback: boolean,
): CheckIn => {
  cseq += 1;
  return {
    id: `ck-${cseq}`,
    goalId,
    coacheeId,
    periodStart,
    periodEnd,
    weekOffset,
    progress,
    done,
    feeling,
    obstacle,
    nextTry,
    question,
    createdAt,
    hasFeedback,
  };
};

const checkIns: CheckIn[] = [
  // 김지연(co-1): 지난주 체크인 완료+피드백 있음. 이번주 미작성 → 킬러 루프 시연 대상
  ck(
    "goal-1",
    "co-1",
    "2024.05.13",
    "2024.05.19",
    1,
    60,
    "회의 시작 시 팀원 의견을 먼저 물어보았습니다.",
    "팀원들이 조금씩 의견을 내기 시작했습니다.",
    "회의 시간이 짧아 깊게 듣지 못했습니다.",
    "회의 전 질문 2가지를 미리 준비하겠습니다.",
    "팀원이 침묵할 때 어떤 질문을 던지면 좋을까요?",
    "2024.05.17",
    true,
  ),
  // 이도윤(co-2): 이번주 체크인 완료, 피드백 필요
  ck(
    "goal-3",
    "co-2",
    "2024.05.20",
    "2024.05.26",
    0,
    58,
    "피드백을 사실-영향-기대 순서로 정리해 전달했습니다.",
    "상대가 방어적으로 반응하지 않고 수용했습니다.",
    "긍정 피드백을 놓치는 경우가 있었습니다.",
    "긍정 피드백을 먼저 기록해두고 전달하겠습니다.",
    "개선 피드백을 부드럽게 여는 첫 문장 예시가 있을까요?",
    "2024.05.24",
    false,
  ),
  // 박서준(co-3): 이번주 체크인 완료 + 피드백 있음
  ck(
    "goal-4",
    "co-3",
    "2024.05.20",
    "2024.05.26",
    0,
    70,
    "오전 집중 블록을 매일 확보해 핵심 업무를 처리했습니다.",
    "오후에 여유가 생겨 회의 준비가 수월했습니다.",
    "돌발 요청으로 블록이 깨진 날이 있었습니다.",
    "돌발 요청은 오후 시간대로 모아 대응하겠습니다.",
    "집중 시간을 지키기 위한 팀 합의 팁이 있을까요?",
    "2024.05.23",
    true,
  ),
  // 최유리(co-4): 지난주 체크인, 피드백 필요
  ck(
    "goal-5",
    "co-4",
    "2024.05.13",
    "2024.05.19",
    1,
    52,
    "협업 이슈를 공유 채널에 정리해 올렸습니다.",
    "요청 맥락이 명확해져 재확인이 줄었습니다.",
    "채널 정리를 매주 지키기가 쉽지 않았습니다.",
    "금요일 오전을 정리 시간으로 고정하겠습니다.",
    "협업 요청 시 우선순위를 조율하는 방법이 궁금합니다.",
    "2024.05.16",
    false,
  ),
  // 정민호(co-5): 이번주 체크인, 피드백 필요
  ck(
    "goal-6",
    "co-5",
    "2024.05.20",
    "2024.05.26",
    0,
    40,
    "의사결정 전 관련 데이터 2종을 확인해 정리했습니다.",
    "근거가 있으니 팀 설득이 수월했습니다.",
    "데이터 수집에 시간이 오래 걸렸습니다.",
    "자주 쓰는 지표는 대시보드로 상시화하겠습니다.",
    "분석 시간을 줄이는 우선순위 기준이 있을까요?",
    "2024.05.24",
    false,
  ),
  // 한지우(co-6): 이번주 체크인 + 피드백 있음
  ck(
    "goal-7",
    "co-6",
    "2024.05.20",
    "2024.05.26",
    0,
    66,
    "레퍼런스 3종을 정리하고 인사이트를 기록했습니다.",
    "아이디어를 실행 단위로 쪼개니 착수가 쉬웠습니다.",
    "정리 시간을 별도로 확보하기 어려웠습니다.",
    "레퍼런스 정리를 격일 15분 루틴으로 만들겠습니다.",
    "아이디어를 빠르게 검증하는 방법이 궁금합니다.",
    "2024.05.22",
    true,
  ),
];

let fseq = 0;
const fb = (
  checkInId: string,
  coacheeId: string,
  coachId: string,
  type: FeedbackType,
  comment: string,
  nextTopic: string,
  createdAt: string,
): Feedback => {
  fseq += 1;
  return {
    id: `fb-${fseq}`,
    checkInId,
    coacheeId,
    coachId,
    type,
    comment,
    nextTopic,
    visible: true,
    createdAt,
  };
};

const feedbacks: Feedback[] = [
  fb(
    "ck-1",
    "co-1",
    "coach-1",
    "질문",
    "팀원들이 의견을 말하지 않았을 때, 어떤 질문을 던져볼 수 있을까요? 다음 회의에서는 '다른 관점이 있을까요?'라는 질문을 먼저 사용해보세요.",
    "의견을 이끌어내는 질문 방법",
    "2024.05.18",
  ),
  fb(
    "ck-3",
    "co-3",
    "coach-2",
    "격려",
    "집중 블록을 꾸준히 지켜낸 점이 인상적입니다. 이 리듬이 습관으로 자리 잡으면 업무 안정감이 크게 올라갈 거예요.",
    "집중 환경을 팀 단위로 확장하기",
    "2024.05.24",
  ),
  fb(
    "ck-6",
    "co-6",
    "coach-3",
    "조언",
    "아이디어 검증은 완성도보다 속도가 중요합니다. 가장 불확실한 가정 하나만 골라 작게 실험해보세요.",
    "빠른 아이디어 검증 프레임",
    "2024.05.23",
  ),
];

export const SEED_STATE: DemoState = {
  role: "coachee",
  meCoacheeId: "co-1",
  meCoachId: "coach-1",
  competencies: COMPETENCIES,
  projects,
  coaches,
  coachees,
  goals,
  checkIns,
  feedbacks,
  trendHistory: [
    { label: "4/21~4/27", checkinRate: 45, progressRate: 42 },
    { label: "4/28~5/4", checkinRate: 52, progressRate: 45 },
    { label: "5/5~5/11", checkinRate: 58, progressRate: 48 },
    { label: "5/12~5/18", checkinRate: 64, progressRate: 53 },
    { label: "5/19~5/25", checkinRate: 68, progressRate: 57 },
  ],
};

// ─────────────────────────────────────────────────────────
// 셀렉터 (파생 계산 · 컴포넌트 전반 재사용)
// ─────────────────────────────────────────────────────────
export function competencyById(state: DemoState, id: string) {
  return state.competencies.find((c) => c.id === id);
}

export function goalsOf(state: DemoState, coacheeId: string) {
  return state.goals.filter((g) => g.coacheeId === coacheeId);
}

export function coacheeProgress(state: DemoState, coacheeId: string) {
  const gs = goalsOf(state, coacheeId);
  if (gs.length === 0) return 0;
  return Math.round(gs.reduce((s, g) => s + g.progress, 0) / gs.length);
}

export function indicatorCount(state: DemoState, coacheeId: string) {
  return goalsOf(state, coacheeId).reduce(
    (s, g) => s + g.indicators.length,
    0,
  );
}

export function checkInsOf(state: DemoState, coacheeId: string) {
  return state.checkIns
    .filter((c) => c.coacheeId === coacheeId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function latestCheckIn(state: DemoState, coacheeId: string) {
  return checkInsOf(state, coacheeId)[0] ?? null;
}

export function checkedInThisWeek(state: DemoState, coacheeId: string) {
  return state.checkIns.some(
    (c) => c.coacheeId === coacheeId && c.weekOffset === 0,
  );
}

export function needsFeedback(state: DemoState, coacheeId: string) {
  const latest = latestCheckIn(state, coacheeId);
  return !!latest && !latest.hasFeedback;
}

export function feedbacksFor(state: DemoState, coacheeId: string) {
  return state.feedbacks
    .filter((f) => f.coacheeId === coacheeId && f.visible)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function coacheesOfCoach(state: DemoState, coachId: string) {
  return state.coachees.filter((c) => c.coachId === coachId);
}

// 관리자 집계
export function competencyClassBreakdown(state: DemoState) {
  const counts: Record<CompetencyClass, number> = {
    대인: 0,
    개인: 0,
    사고: 0,
    결과: 0,
  };
  for (const g of state.goals) {
    for (const cid of g.competencyIds) {
      const c = competencyById(state, cid);
      if (c) counts[c.cls] += 1;
    }
  }
  return counts;
}

// 코칭목표 Top: 역량 이름별 목표 수
export function goalTopByCompetency(state: DemoState) {
  const map = new Map<string, number>();
  for (const g of state.goals) {
    const first = g.competencyIds[0]
      ? competencyById(state, g.competencyIds[0])
      : null;
    const key = first ? first.name : "기타";
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

// 행동지표 Top: 역량 이름별 행동지표 수
export function indicatorTopByCompetency(state: DemoState) {
  const map = new Map<string, number>();
  for (const g of state.goals) {
    const first = g.competencyIds[0]
      ? competencyById(state, g.competencyIds[0])
      : null;
    const key = first ? first.name : "기타";
    map.set(key, (map.get(key) ?? 0) + g.indicators.length);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function liveTrend(state: DemoState): TrendPoint[] {
  const total = state.coachees.length || 1;
  const checkedIn = state.coachees.filter((c) =>
    checkedInThisWeek(state, c.id),
  ).length;
  const checkinRate = Math.round((checkedIn / total) * 100);
  const progressRate = Math.round(
    state.goals.reduce((s, g) => s + g.progress, 0) /
      (state.goals.length || 1),
  );
  return [
    ...state.trendHistory,
    { label: "5/20~5/26", checkinRate, progressRate },
  ];
}

export function adminKpis(state: DemoState) {
  const total = state.coachees.length;
  const goalCount = state.goals.length;
  const indCount = state.goals.reduce((s, g) => s + g.indicators.length, 0);
  const avgProgress = Math.round(
    state.goals.reduce((s, g) => s + g.progress, 0) / (goalCount || 1),
  );
  const checkedIn = state.coachees.filter((c) =>
    checkedInThisWeek(state, c.id),
  ).length;
  const checkinRate = Math.round((checkedIn / (total || 1)) * 100);
  const withLatest = state.coachees.filter(
    (c) => latestCheckIn(state, c.id) !== null,
  );
  const feedbackDone = withLatest.filter(
    (c) => latestCheckIn(state, c.id)!.hasFeedback,
  ).length;
  const feedbackRate = Math.round(
    (feedbackDone / (withLatest.length || 1)) * 100,
  );
  return {
    total,
    goalCount,
    indCount,
    avgProgress,
    checkinRate,
    feedbackRate,
    checkedIn,
  };
}
