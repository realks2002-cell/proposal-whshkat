import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, MessageSquare, Database,
  Plug, Bell, Truck, Scale, ClipboardCheck as InspectIcon, Wallet,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  Target, HelpCircle, History, PhoneCall, Store, HardHat,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Store, tag: "01 · Marketplace",
    title: "거래시장 · 구매 제안",
    points: [
      "품목·등급·예상중량·지역·희망가격·출고 가능일 + 사진 첨부로 판매 물량 등록",
      "품목·등급·지역·수량 조건별 필터와 검색으로 원하는 물량만 추려 보기",
      "구매수량·단가·거래조건을 담은 구매 제안 등록과 제안 상태 관리",
      "제안 수락 시 거래확정 · 거래번호 자동생성 · 물량·제안·거래처 정보 자동 연결",
    ],
  },
  {
    icon: Activity, tag: "02 · State Machine",
    title: "거래 12단계 진행 관리",
    points: [
      "거래확정부터 거래완료까지 12단계 상태를 하나의 흐름으로 관리",
      "단계 순서를 코드가 아닌 설정값으로 관리 — 단계 추가·변경을 개발 없이 처리",
      "전환 조건 검증: 실중량·계근표 없이 계근완료로, 검수 결과 없이 최종금액확정으로 넘어가지 못하게 차단",
      "변경자·시각·이전 상태·변경내용을 덮어쓰지 않고 한 줄씩 쌓는 변경이력",
    ],
  },
  {
    icon: Scale, tag: "03 · Logistics & Settlement",
    title: "물류 · 계근 · 검수 · 최종금액",
    points: [
      "배차·상차·운송·도착 정보 입력과 계근표·검수자료·증빙사진 첨부",
      "계근 실중량과 검수 결과로 최종금액 자동계산, 계산식은 관리자 설정값으로 관리",
      "계약중량 → 실중량 → 검수 공제 → 적용단가 → 최종금액 근거를 화면에 그대로 표시",
      "구매자 입금확인 · 판매자 지급완료 · 정산 상태관리와 경과일 표시",
    ],
  },
  {
    icon: LayoutDashboard, tag: "04 · Back Office",
    title: "운영자 백오피스",
    points: [
      "전화·메신저 접수를 약 1분 내 등록하는 빠른 대행 입력 — 미가입 거래처도 먼저 등록 후 연결",
      "신규문의·승인대기·판매중·구매제안·거래확정·운송중·검수대기·정산대기 전체 현황판",
      "거래별 다음 조치사항을 한 줄로 표시 — 통계 화면이 아니라 할 일 목록으로",
      "회원 승인·거래처 확인·권한 설정, 거래 건수·금액 기본 운영지표",
    ],
  },
];

const FLOW = [
  { step: "①", k: "물량 등록", v: "판매자 직접 · 운영자 대행", icon: Store, color: "blue" as const },
  { step: "②", k: "제안 · 거래확정", v: "거래번호 자동생성", icon: Boxes, color: "green" as const },
  { step: "③", k: "배차 · 운송", v: "배차대기 → 상차 → 운송중", icon: Truck, color: "purple" as const },
  { step: "④", k: "계근 · 검수", v: "실중량 · 감량 · 증빙 첨부", icon: Scale, color: "blue" as const },
  { step: "⑤", k: "최종금액 · 정산", v: "자동계산 → 입금 → 지급", icon: Wallet, color: "green" as const },
];

const STAGES = [
  "거래확정", "배차대기", "배차완료", "상차완료", "운송중", "도착",
  "계근완료", "검수완료", "최종금액확정", "구매자 입금확인", "판매자 지급완료", "거래완료",
];

const SUCCESS = [
  { icon: PhoneCall, color: "blue" as const, t: "전화로 받은 거래 한 건이 플랫폼 밖으로 새지 않는다", d: "운영자가 통화하면서 1분 안에 물량을 대신 등록하고, 그 건이 거래완료까지 플랫폼 안에서만 진행됩니다. 대행 입력이 불편하면 운영자는 결국 엑셀과 메신저로 돌아갑니다." },
  { icon: History, color: "purple" as const, t: "거래 하나를 열면 세 가지가 한 화면에 있다", d: "지금 어느 단계인지, 다음에 누가 무엇을 해야 하는지, 누가 언제 무엇을 바꿨는지. 사람에게 물어봐야 알 수 있던 정보가 화면에 있으면 그때부터 플랫폼이 운영의 기준이 됩니다." },
  { icon: Scale, color: "green" as const, t: "최종금액이 왜 그 숫자인지 화면이 설명한다", d: "계약중량·계근 실중량·검수 공제·적용단가가 순서대로 보입니다. 결과 숫자만 보여주면 반드시 전화가 옵니다. 근거가 화면에 있으면 분쟁이 확인 절차로 바뀝니다." },
  { icon: Users, color: "blue" as const, t: "시험운영에 들어온 실사용자가 재교육 없이 쓴다", d: "8주차 시험운영에서 이탈이 나오면 기능 결함이 아니라 흐름 설계의 문제입니다. 9~11주차는 그 문제를 고치기 위해 비워둔 기간입니다." },
  { icon: ShieldCheck, color: "purple" as const, t: "발주사가 시스템을 직접 통제한다", d: "저장소·서버계정·데이터베이스·도메인이 모두 발주사 명의이고, 다른 개발사가 이어받아도 문서만 보고 시작할 수 있습니다. 이 조건이 2단계 고도화의 선택지를 남깁니다." },
  { icon: BadgeCheck, color: "green" as const, t: "인수 전 실거래 1건을 끝까지 돌려 본다", d: "마지막 판단은 문서 검토가 아니라 실제 거래 1건으로 하시길 권합니다. 등록부터 거래완료까지 전화 한 통 없이 돌아가면 그때 인수하시면 됩니다." },
];

const UNDECIDED = [
  {
    n: "01", t: "운영자 백오피스 구현 방식", rec: "직접 개발을 권합니다",
    why: "관리자 템플릿은 목록·등록·수정 같은 표준 화면에는 유리하지만, 이번 백오피스의 핵심은 그런 화면이 아닙니다. 1분 대행 입력, 다음 조치사항이 붙은 현황판, 단계마다 입력 항목이 달라지는 진행 관리 화면은 템플릿을 뜯어고치는 시간이 새로 만드는 시간보다 깁니다.",
    how: "대행 입력·현황판·거래 진행·정산은 직접 개발하고, 회원 목록·품목 코드 관리처럼 형태가 뻔한 화면은 보유한 공통 화면 부품을 재사용해 개발량을 줄입니다.",
    later: "화면 단위로 독립적이라 나중에 특정 화면만 다시 만들어도 나머지에 영향이 없습니다.",
  },
  {
    n: "02", t: "자동화 수준", rec: "기계가 틀릴 수 없는 것만 자동으로",
    why: "8주차에 실제 거래가 들어온다는 점이 기준입니다. 자동화가 잘못 동작하면 시험운영 기간에 실제 돈과 신뢰가 걸린 사고가 됩니다.",
    how: "자동: 거래번호 생성, 전환 조건 검증, 변경이력 기록, 최종금액 계산, 알림, 운영지표. 수동 유지: 회원 승인, 검수 판정, 구매자 입금확인, 판매자 지급완료. 통장을 확인해야 하는 일을 시스템이 자동 완료 처리하면 안 됩니다.",
    later: "상태 전환이 설정값으로 관리되므로, 특정 전환을 '조건 충족 시 자동'으로 바꾸는 것은 설정 변경 수준입니다.",
  },
  {
    n: "03", t: "알림 방식", rec: "1차는 서비스 내 알림 + 이메일",
    why: "카카오 알림톡은 개발보다 행정 절차가 문제입니다. 발주사 명의 채널 개설, 발송 대행사 계약, 템플릿 등록과 승인이 필요하고 이 승인은 저희가 앞당길 수 없습니다. 12주 일정 안에 두면 통제 못 하는 절차가 일정을 흔듭니다.",
    how: "알림이 발생하는 지점과 실제로 보내는 부분을 분리해, 나중에 문자·알림톡을 붙일 때 거래 로직을 다시 손대지 않게 만들어 둡니다.",
    later: "채널 개설과 템플릿 승인이 끝나 있으면 연동 자체는 짧게 끝납니다. 원하시면 프로젝트 중반에 절차를 병행해 인수 직후 켤 수 있게 준비해 드립니다.",
  },
  {
    n: "04", t: "추가 개발 범위", rec: "여섯 중 다섯을 이번 범위에 포함",
    why: "관심 품목·조건 저장, 과거 거래가격 조회, 거래처 내부 메모·신뢰도, 간단한 거래 통계, 반복거래 생성 — 이미 쌓이는 데이터를 활용하는 기능이라 추가 비용이 작고 운영에 바로 쓰입니다.",
    how: "잠재 구매자 후보 추천은 시험운영 이후로 미루기를 권합니다. 조건 기반 추천은 지금도 만들 수 있지만, 실제 거래 데이터 없이 만든 추천 규칙은 시험운영에서 대부분 다시 짜게 됩니다.",
    later: "9~11주차 개선 기간에 실제 데이터를 보고 만들면 같은 비용으로 훨씬 쓸모 있는 결과가 나옵니다.",
  },
];

const STACK = [
  { icon: Layers, k: "화면 (사용자 웹 · 백오피스)", v: "Next.js · React · TypeScript" },
  { icon: Server, k: "서버", v: "Node.js (Next.js 서버 기능)" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: HardHat, k: "운영환경", v: "관리형 클라우드 · 발주사 명의 계정" },
  { icon: ShieldCheck, k: "권한 · 접근통제", v: "역할 기반 + 데이터 단위 통제" },
  { icon: Bell, k: "알림 · 파일", v: "서비스 내 알림 · 한시적 열람 주소" },
];

const STACK_WHY = [
  "하나의 코드로 PC·모바일을 함께 만들기 때문에 12주 안에 사용자 웹과 백오피스를 모두 완성할 수 있습니다. 화면을 두 벌 만드는 방식이었다면 이 일정은 무리입니다.",
  "PostgreSQL은 거래 확정·정산처럼 여러 값이 동시에 맞아떨어져야 하는 처리에서 중간 실패 시 전부 되돌립니다. 중량·금액에서 소수점 오차가 생기지 않는 숫자 형식도 지원합니다.",
  "널리 쓰이는 표준 기술만 골랐습니다. 특정 개발사만 다룰 수 있는 기술이 없어, 인수인계 후 다른 파트너와 이어가는 데 제약이 없습니다.",
  "거래확정·계근완료·최종금액확정·지급완료 같은 주요 사건을 기록으로 남겨, 향후 ERP·결제 연동 시 기존 화면과 로직을 다시 만들 필요가 없습니다.",
];

const TIMELINE = [
  { w: "1~3주차 · Day 1–21", t: "요구범위 · 시스템 구조 · 데이터 구조 확정", d: "요구사항 정의서, 화면설계서, 시스템 구조도, DB 스키마와 거래상태·변경이력 데이터 구조 문서. 12단계 전환 규칙과 최종금액 계산식을 이 단계에서 확정합니다." },
  { w: "3~4주차 · Day 15–28", t: "주요 화면 시제품", d: "주요 화면 디자인 시안과 눌러볼 수 있는 시제품. 큰 방향 변경은 여기까지 가능합니다 — 되돌릴 수 있는 마지막 지점입니다." },
  { w: "4~6주차 · Day 22–42", t: "핵심 기능 1차 완성", d: "회원·물량 등록·거래시장·구매 제안·거래확정·거래 진행 관리가 동작하는 테스트 주소. 이 시점부터 매주 갱신됩니다." },
  { w: "7주차 · Day 43–49", t: "전체 거래흐름 내부시험 버전", d: "물류·계근·검수·정산까지 12단계 전체 연결. 실사용자를 부르기 전에 발주사 담당자와 함께 가상 거래를 끝까지 돌려 봅니다." },
  { w: "8~11주차 · Day 50–77", t: "소규모 실사용자 시험운영 · 개선", d: "치명적 오류 당일 대응, 주요 오류 영업일 2일 내 수정. 매주 들어온 건·처리한 건·남은 건을 정리해 보고합니다." },
  { w: "12주차 · Day 78–90", t: "최종 검수 · 인수인계", d: "운영 배포본, 전체 소스코드, 서버·배포 환경 구성 문서, 운영 매뉴얼, 오픈소스·외부 서비스 라이선스 및 비용 목록. 저장소·서버계정·DB·도메인 소유권을 발주사 명의로 이전합니다." },
];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률·일정·이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 커밋·완료 항목·체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ShieldAlert, t: "오류와 신규 요청 구분", d: "시험운영 중 들어온 요청을 오류와 새 기능으로 나눠 보고합니다. 섞이면 4주 만에 범위가 두 배가 됩니다." },
];

const WEEK_BARS = [40, 58, 72, 81, 92, 100];
const STAGE_BARS = [
  { k: "기획·설계", v: 100 },
  { k: "디자인", v: 100 },
  { k: "개발", v: 64 },
  { k: "QA", v: 22 },
  { k: "배포", v: 0 },
];

const SCOPE_IN = [
  "상세 기획 — 요구사항 정의서 · 화면설계서 · 데이터 스키마",
  "UI/UX 디자인 및 퍼블리싱 — PC·모바일 반응형",
  "사용자 웹 — 회원·물량 등록·거래시장·구매 제안·거래확정·진행 조회·마이페이지",
  "운영자 백오피스 — 현황판·회원 승인·대행 입력·거래 진행·물류·계근·검수·정산·운영지표",
  "공통 기반 — 권한·접근통제, 변경이력, 파일 저장, 서비스 내 알림, 확장 구조",
  "추가 범위 — 관심 조건 저장 · 과거 거래가격 조회 · 거래처 메모·신뢰도 · 거래 통계 · 반복거래 생성",
  "인프라 구축·배포 — 서버·DB·도메인 신규 구성 (발주사 명의 계정)",
  "테스트·시험운영 지원 — 내부시험, 실사용자 시험운영, 치명적·주요 오류 수정",
  "운영 안정성 — 자동 백업, 오류기록, 서비스 상태확인",
  "인수인계 — 소스코드 · 서버계정 · 데이터베이스 · 도메인 · 운영 매뉴얼",
];

const SCOPE_OUT = [
  "AI 자동 매칭 및 가격 예측",
  "ERP 전면 연동",
  "플랫폼 자체 결제 · 에스크로",
  "자동 배차",
  "별도 모바일 앱 (반응형 웹으로 제공)",
  "환경·탄소 데이터 관리, 거래금융·조기정산",
];

const ESTIMATE = [
  { k: "상세 기획 · 화면설계 · 데이터 구조 설계", v: "7,000,000", n: "요구사항 정의서 · 화면설계서 · DB 스키마 · 12단계 전환 규칙 · 최종금액 계산식 확정" },
  { k: "UI/UX 디자인 · 반응형 퍼블리싱", v: "6,000,000", n: "주요 화면 시안 · 시제품 · PC/모바일 반응형" },
  { k: "사용자 웹 — 거래시장 · 제안 · 거래확정", v: "10,000,000", n: "회원·권한 · 물량 등록 · 검색/필터 · 구매 제안 · 거래확정 · 진행 조회" },
  { k: "운영자 백오피스 — 현황판 · 대행입력 · 진행관리", v: "12,000,000", n: "현황판 · 회원 승인 · 1분 대행 입력 · 12단계 진행 · 물류·계근·검수 · 정산" },
  { k: "공통 기반 · 인프라 · 시험운영 지원 · 인수인계", v: "10,000,000", n: "변경이력 · 파일 저장 · 알림 · 백업·모니터링 · 보안 점검 · 시험운영 4주 지원 · 인수인계" },
];

const PAYMENT = [
  { k: "착수", p: "20%", v: "9,000,000" },
  { k: "주요 화면 시제품 확인", p: "20%", v: "9,000,000" },
  { k: "핵심 기능 완성", p: "30%", v: "13,500,000" },
  { k: "실사용자 시험운영 착수", p: "20%", v: "9,000,000" },
  { k: "최종 검수 · 인수인계", p: "10%", v: "4,500,000" },
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "서울 주요 단계 대면 참석" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "만들 범위와 일정을 함께 검토하고 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "주요 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "1차 핵심 기능이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 기능 · 연동 개발", icon: Plug, color: "blue" as const, out: "2차 기능 · 외부 연동이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 환경 배포본, 사용 안내", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

function ReportCircle({ label, sub, children }: { label: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="rounded-full p-[3px]" style={{ background: "linear-gradient(135deg,#1D4ED8,#0F766E)" }}>
        <div className="grid h-36 w-36 place-items-center rounded-full bg-surface overflow-hidden">{children}</div>
      </div>
      <p className="mt-3 text-sm font-bold text-ink">{label}</p>
      <p className="text-xs text-muted">{sub}</p>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

const LINE1 = "정밀한 기획이 없어도, 개발관련 지식이 없어도...";
const LINE2 = "저희와 함께라면 가능합니다!!!";

function mixHex(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [r1, g1, b1] = p(a), [r2, g2, b2] = p(b);
  const c = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, "0");
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
}

function sand(text: string, offset: number, grad?: [string, string]) {
  const chars = [...text];
  return chars.map((ch, i) => (
    <span
      key={i}
      className="sand"
      style={{
        animationDelay: `${offset + i * 34}ms`,
        color: grad ? mixHex(grad[0], grad[1], chars.length > 1 ? i / (chars.length - 1) : 0) : undefined,
        ["--dx" as string]: `${((i * 37) % 15) - 7}px`,
        ["--dy" as string]: `${((i * 53) % 13) - 4}px`,
      } as React.CSSProperties}
    >
      {ch === " " ? " " : ch}
    </span>
  ));
}

export default function Home() {
  return (
    <main className="min-h-screen lg:pl-60">
      <ProposalSidebar />

      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">비철금속 거래 플랫폼</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 비철금속 B2B 거래 플랫폼 1차 버전</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            전화와 메신저로 흩어진 거래를,<br /><span className="gradient-text">등록부터 정산까지 한 흐름으로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">&ldquo;거래 한 건이 물량 등록부터 구매 제안·거래확정·배차·계근·검수·최종금액 확정·정산까지 끊기지 않고 흐르게 만드는 것&rdquo;</b>으로 이해했습니다.
            진짜 관건은 화면의 개수가 아니라, <b className="text-ink font-semibold">12단계 상태와 변경이력의 데이터 구조를 3주차에 못 박는 것</b>입니다. 8주차에 실사용자가 들어오고, 그 구조가 곧 2·3단계 고도화가 올라탈 바닥이기 때문입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "90일 (12주)" },
              { k: "견적", v: "45,000,000원" },
              { k: "스택", v: "Next.js · PostgreSQL" },
              { k: "핵심", v: "12단계 거래 상태관리" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 max-w-3xl">
            <style>{`
              @keyframes sandIn {
                0%   { opacity: 0; filter: blur(7px); transform: translate3d(var(--dx), var(--dy), 0) scale(0.92); }
                60%  { opacity: 1; }
                100% { opacity: 1; filter: blur(0); transform: translate3d(0, 0, 0) scale(1); }
              }
              .sand { display: inline-block; animation: sandIn 900ms cubic-bezier(0.22, 1, 0.36, 1) both; }
              @media (prefers-reduced-motion: reduce) {
                .sand { animation: none; }
              }
            `}</style>
            <p className="text-xl sm:text-[25px] font-black tracking-tight leading-[1.45]">
              <span className="block text-accent">{sand(LINE1, 0)}</span>
              <span className="block">{sand(LINE2, LINE1.length * 34 + 260, ["#1D4ED8", "#0F766E"])}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">필수 개발 범위를 <b className="text-ink">4개 모듈</b>로 나누어, 거래 한 건이 끊기지 않는 하나의 데이터 흐름으로 연결합니다. <span className="text-accent">거래시장 → 12단계 진행 → 계근·검수·정산 → 운영자 백오피스.</span></p>
        <div className="grid md:grid-cols-2 gap-5">
          {FEATURES.map((f) => (
            <GlowCard key={f.title} customSize glowColor="purple" className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><f.icon className="h-6 w-6" /></span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>
                    <h3 className="text-lg font-bold tracking-tight">{f.title}</h3>
                  </div>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-base text-muted leading-relaxed">
                      <Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 흐름 + 12단계 */}
      <Section id="flow" eyebrow="End-to-End Flow" title="거래 12단계, 순서를 설정으로 관리합니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">거래는 <b className="text-ink">등록 → 제안·확정 → 배차·운송 → 계근·검수 → 최종금액·정산</b> 다섯 국면으로 흐르고, 그 안에서 12단계 상태가 관리됩니다. <span className="text-accent">제안요청서에 &ldquo;단계 순서가 변경될 수 있다&rdquo;고 하셨기에, 순서를 프로그램이 아닌 설정값으로 만듭니다.</span></p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {FLOW.map((f) => (
            <GlowCard key={f.k} customSize glowColor={f.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                  <span className="text-2xl font-extrabold text-primary/30">{f.step}</span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{f.k}</h3>
                <p className="mt-2 rounded-[5px] bg-soft px-3 py-2 text-sm font-semibold text-ink">{f.v}</p>
              </div>
            </GlowCard>
          ))}
        </div>

        <div className="mt-10 rounded-[5px] border border-line bg-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">12 Stages</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {STAGES.map((s, i) => (
              <span key={s} className="inline-flex items-center gap-1.5 rounded-[5px] border border-line bg-bg px-3 py-1.5 text-sm">
                <span className="text-[11px] font-bold tabular-nums text-primary/50">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium text-ink">{s}</span>
              </span>
            ))}
          </div>
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            {[
              { icon: ShieldCheck, t: "전환 조건 검증", d: "계근완료는 실중량과 계근표 첨부가, 최종금액확정은 검수 결과가 있어야 넘어갑니다. 데이터가 빈 채 다음 단계로 가는 것을 막습니다." },
              { icon: History, t: "덮어쓰지 않는 변경이력", d: "변경자·시각·이전값·이후값을 한 줄씩 추가만 합니다. 거래 상세를 열면 시간순으로 그대로 보입니다." },
              { icon: Scale, t: "근거가 보이는 최종금액", d: "계약중량 → 실중량 → 검수 공제 → 적용단가 → 최종금액 순서를 화면에 표시합니다. 계산식은 관리자 설정값입니다." },
            ].map((x) => (
              <div key={x.t} className="rounded-[5px] bg-soft p-4">
                <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><x.icon className="h-5 w-5" /></span>
                <h4 className="mt-3 text-base font-bold">{x.t}</h4>
                <p className="mt-1 text-sm text-muted leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 성공 기준 */}
      <Section id="success" eyebrow="Definition of Done" title="이 프로젝트가 성공했다고 보는 기준" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 4], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">전문가 의견을 요청하셨기에 말씀드립니다. <b className="text-ink">기능 목록을 다 만들었는지가 아니라, 아래 여섯 가지가 되는지로 판단하시길 권합니다.</b></p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUCCESS.map((s, i) => (
            <GlowCard key={s.t} customSize glowColor={s.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><s.icon className="h-5 w-5" /></span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-accent">기준 {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-4 text-[17px] font-bold leading-snug">{s.t}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{s.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 미정 범위 의견 */}
      <Section id="undecided" eyebrow="Open Questions" title="아직 정하지 않은 범위에 대한 의견" effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">네 항목에 대해 <b className="text-ink">권고 · 이유 · 지금 빼더라도 나중에 붙이는 방법</b>을 함께 적었습니다. 판단 기준은 하나입니다 — 나중에 붙여도 비용이 같은 것은 지금 빼고, 나중에 붙이면 데이터를 다시 만들어야 하는 것은 지금 넣습니다.</p>
        <div className="space-y-5">
          {UNDECIDED.map((u) => (
            <div key={u.n} className="rounded-[5px] border border-line bg-surface p-6">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-sm font-bold tabular-nums text-primary/40">{u.n}</span>
                <h3 className="text-[19px] font-bold tracking-tight">{u.t}</h3>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-[12px] font-semibold text-accent">{u.rec}</span>
              </div>
              <p className="mt-4 text-base text-muted leading-relaxed">{u.why}</p>
              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                <div className="rounded-[5px] bg-soft p-4">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">권고 방식</p>
                  <p className="mt-1.5 text-sm text-ink leading-relaxed">{u.how}</p>
                </div>
                <div className="rounded-[5px] bg-soft p-4">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">나중에 붙이는 방법</p>
                  <p className="mt-1.5 text-sm text-ink leading-relaxed">{u.later}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 기술 스택 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 화면 예시" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">개발자가 아닌 분이 보셔도 판단하실 수 있도록, <b className="text-ink">무엇을 왜 골랐는지</b> 함께 적었습니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {STACK.map((s) => (
            <div key={s.k} className="flex items-center gap-3 rounded-[5px] border border-line bg-bg p-4">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><s.icon className="h-5 w-5" /></span>
              <div>
                <p className="text-[12px] text-muted">{s.k}</p>
                <p className="text-base font-semibold">{s.v}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[5px] border border-line bg-bg p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">왜 이 조합인가</p>
          <ul className="mt-4 space-y-3">
            {STACK_WHY.map((w) => (
              <li key={w} className="flex gap-2.5 text-base text-muted leading-relaxed">
                <Check className="h-4 w-4 shrink-0 mt-1 text-accent" /> {w}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {[
            { icon: Database, t: "백업 · 복구", d: "매일 자동 백업과 문제 시점 복구. 시험운영 전에 켜 둡니다." },
            { icon: ShieldAlert, t: "오류기록 · 상태확인", d: "오류는 발생 즉시 수집되고, 외부 감시 도구가 서비스 중단을 알립니다." },
            { icon: ShieldCheck, t: "기본 보안", d: "전 구간 HTTPS, 비밀번호 복호화 불가 저장, 접근·변경 기록, 취약점 점검 1회." },
          ].map((x) => (
            <div key={x.t} className="rounded-[5px] border border-line bg-bg p-4">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><x.icon className="h-5 w-5" /></span>
              <h4 className="mt-3 text-base font-bold">{x.t}</h4>
              <p className="mt-1 text-sm text-muted leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <AppScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="12주 개발 일정 & 마일스톤" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">제안요청서의 7단계 일정에 맞춰 구성했습니다. <b className="text-ink">이 일정의 실제 마감은 12주차가 아니라 실사용자가 들어오는 8주차</b>이고, 그래서 데이터 구조 확정을 3주차 안에 끝냅니다.</p>
        <div className="relative border-l border-line ml-3">
          {TIMELINE.map((m, i) => (
            <div key={i} className="relative pl-8 pb-8 last:pb-0">
              <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full bg-primary ring-4 ring-bg" />
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-sm font-bold text-accent tabular-nums">{m.w}</span>
                <span className="text-[18px] font-bold">{m.t}</span>
              </div>
              <p className="mt-1 text-base text-muted">{m.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 되돌릴 수 있는 마지막 지점은 2단계(주요 화면 시제품 확인)입니다. 이후의 방향 변경은 일정에 영향을 줍니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" muted border effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">계약 후가 더 중요합니다. 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드리고, 매주 정기 보고로 <b className="text-ink font-semibold">&ldquo;지금 어디까지 됐는지&rdquo;</b>를 항상 확인하실 수 있게 합니다.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {REPORT_POINTS.map((p) => { const Icon = p.icon; return (
                <div key={p.t} className="rounded-[5px] border border-line bg-surface p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-3 text-base font-bold">{p.t}</h3>
                  <p className="mt-1 text-sm text-muted leading-relaxed">{p.d}</p>
                </div>
              );})}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 justify-items-center">
            <ReportCircle label="전체 진척률" sub="68% 완료">
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 68%, #E8E5F3 68% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">68%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 55 · 진행 25 · 대기 20">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 55%, #0F766E 55% 80%, #d43e76 80% 100%)" }} />
            </ReportCircle>

            <ReportCircle label="주별 진행" sub="W1 → W12 누적">
              <div className="flex items-end gap-1.5 h-20">
                {WEEK_BARS.map((v, i) => (
                  <div key={i} style={{ height: `${v}%` }} className="w-2.5 rounded-t-sm bg-primary/80" />
                ))}
              </div>
            </ReportCircle>

            <ReportCircle label="단계별 완료율" sub="기획 → 배포">
              <div className="w-full px-6 space-y-1.5">
                {STAGE_BARS.map((s) => (
                  <div key={s.k} className="flex items-center gap-2">
                    <span className="w-9 shrink-0 text-[9px] text-muted text-right leading-none">{s.k}</span>
                    <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden"><div style={{ width: `${s.v}%` }} className="h-full rounded-full bg-accent" /></div>
                  </div>
                ))}
              </div>
            </ReportCircle>
          </div>
        </div>
        <p className="mt-8 text-sm text-muted">* 위 수치는 실제 제공되는 진행 리포트의 예시 화면이며, 특정 고객 데이터가 아닙니다.</p>
      </Section>

      {/* 범위 */}
      <Section id="scope" eyebrow="Scope" title="작업 범위 & 산출물" effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 포함 범위</p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-[15px] text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
            </ul>
          </div>
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><HelpCircle className="h-4 w-4 text-muted" /> 1차 제외 (제안요청서 8항)</p>
            <ul className="space-y-2.5">
              {SCOPE_OUT.map((s) => <li key={s} className="text-[15px] text-muted leading-relaxed">· {s}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-4xl">
          산출물: <b className="text-ink">요구사항 정의서 · 화면설계서 · 주요 화면 시제품 · 전체 소스코드 · DB 스키마와 거래상태·변경이력 데이터 구조 문서 · 서버·배포 환경 구성 문서 · 운영 매뉴얼 · 오픈소스/외부 서비스 라이선스 및 비용 목록</b>. 저장소·서버계정·데이터베이스·도메인은 모두 발주사 명의로 이전합니다.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적 & 지급 조건" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 rounded-[5px] border border-line bg-bg overflow-hidden">
            {ESTIMATE.map((e) => (
              <div key={e.k} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
                <div>
                  <p className="text-base text-ink">{e.k}</p>
                  <p className="text-sm text-muted mt-0.5">{e.n}</p>
                </div>
                <span className="text-base font-bold tabular-nums text-primary shrink-0">{e.v}원</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-6 py-5 bg-soft">
              <span className="text-base font-bold">총 금액</span>
              <span className="text-[18px] font-semibold gradient-text tabular-nums">45,000,000원</span>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-[5px] border border-line bg-bg p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">단계별 지급 조건</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">제안요청서 16항에 제시하신 방식을 그대로 따릅니다.</p>
            <div className="mt-5 space-y-2.5">
              {PAYMENT.map((p) => (
                <div key={p.k} className="flex items-center justify-between gap-3 rounded-[5px] bg-soft px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-[5px] bg-primary/15 px-2 py-0.5 text-[12px] font-bold text-primary tabular-nums">{p.p}</span>
                    <span className="text-sm text-ink">{p.k}</span>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-muted shrink-0">{p.v}원</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-muted leading-relaxed">* 클라우드 이용료와 도메인 비용은 발주사 명의 계정으로 직접 결제되는 항목이라 견적에 포함되지 않습니다. 예상 월 비용은 킥오프 시 목록으로 제출드립니다.</p>
          </div>
        </div>
      </Section>

      {/* 협업 · 소통 */}
      <Section id="collaboration" eyebrow="Collaboration" title="이렇게 소통하고, 단계마다 확인합니다" effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">프로젝트 책임자 한 분이 단일 창구가 되시므로, <b className="text-ink">결정 요청이 한 사람에게 몰리지 않도록</b> 각 단계 시작 전에 &ldquo;이번 주에 결정해 주셔야 할 것&rdquo;만 따로 정리해 미리 보내드립니다. 회신을 기다리는 동안에도 다른 작업이 멈추지 않도록 순서를 짭니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
          {CHANNELS.map((c) => (
            <div key={c.k} className="flex items-center gap-3 rounded-[5px] border border-line bg-surface p-4">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><c.icon className="h-5 w-5" /></span>
              <div>
                <p className="text-[12px] text-muted">{c.k}</p>
                <p className="text-base font-semibold">{c.v}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold tracking-tight">단계별 고객 확인 프로세스</h3>
          <p className="mt-2 text-base text-muted max-w-3xl leading-relaxed">매 단계마다 동작하는 결과물을 직접 보여드리고, 고객의 확인을 받은 뒤 다음 단계로 넘어갑니다.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STEP_CONFIRM.map((s) => { const Icon = s.icon; return (
            <GlowCard key={s.n} customSize glowColor={s.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><Icon className="h-5 w-5" /></span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-accent">{s.n}</span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{s.t}</h3>
                <div className="mt-2 space-y-1.5">
                  <p className="flex gap-2.5 text-sm text-muted"><span className="shrink-0 font-medium text-ink">산출물</span><span>{s.out}</span></p>
                  <p className="flex gap-2.5 text-sm text-muted"><span className="shrink-0 font-medium text-ink">고객 확인</span><span>{s.chk}</span></p>
                </div>
              </div>
            </GlowCard>
          );})}
        </div>
        <p className="mt-6 text-sm text-muted">* 진행 중에는 매주 정해진 요일에 (이번 주 완료 / 다음 주 계획 / 진행률 / 이슈)를 정리해 보내드리고, Notion 진행 보드를 상시 열어 드립니다.</p>
      </Section>

      {/* 유지보수 약속 */}
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가 요청은 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 1년 무료", t: "서버 호스팅 비용 1년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 1년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 1년 무료", t: "유지관리 비용 1년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 1년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "green" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "purple" as const, s: "고도화 30% 할인", t: "향후 2·3단계 고도화 시 30% 낮은 비용", d: "다음 단계 고도화가 필요할 때 시장 가격 대비 30% 낮은 비용으로 개발합니다." },
          ].map((f) => (
            <GlowCard key={f.t} customSize glowColor={f.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.s}</p>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{f.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{f.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>비철금속 B2B 거래 플랫폼 · 1차 버전 구축 제안서</p>
          <p>본 문서는 제안용이며, 세부 사항은 협의 후 확정됩니다.</p>
        </div>
      </footer>
    </main>
  );
}

function Section({ id, eyebrow, title, children, muted, border, effect }: {
  id: string; eyebrow: string; title: string; children: React.ReactNode; muted?: boolean; border?: boolean; effect?: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative overflow-hidden scroll-mt-16 lg:scroll-mt-8 ${muted ? "bg-white/55 backdrop-blur-sm" : ""} ${border ? "border-y border-line" : ""}`}>
      {effect}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
