import {
  Check, ArrowRight, Server,
  Boxes, Users, Database,
  CreditCard, Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  Smartphone, Monitor, LayoutGrid, Search, FileText, MapPin,
  Star, PhoneOff, PhoneCall, Timer, Clock,
  Percent, Gauge, Repeat, HeartPulse, AlarmClock,
  History, Lock, FileCheck2, XCircle,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { MhScreens } from "@/components/mh-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FLOW = [
  { step: "①", k: "의사 검색·예약", v: "지역 아닌 후기·평점으로 선택", icon: Search, color: "blue" as const },
  { step: "②", k: "사전 결제", v: "초진·재진 시간 단위 결제", icon: CreditCard, color: "green" as const },
  { step: "③", k: "상담(통화)", v: "서버가 초 단위로 시간 기록", icon: PhoneCall, color: "purple" as const },
  { step: "④", k: "처방전 발급", v: "앱에서 조회·저장", icon: FileText, color: "blue" as const },
  { step: "⑤", k: "후기 · 정산", v: "완료 건만 후기, 의사별 정산", icon: Star, color: "green" as const },
];

const SCOPE_4 = [
  {
    icon: Smartphone, tag: "01 · User App", title: "사용자 앱 (iOS · Android)",
    points: [
      "의사 검색·필터 — 진료 분야·평점·후기 기준",
      "의사 상세 — 약력·가능 시간·상담료·후기 목록",
      "예약 — 초진·재진 구분, 사전결제·취소·환불",
      "앱 내 음성 상담 + 잔여 시간 표시",
      "처방전 조회·저장, 위치 기반 약국 찾기",
      "평점·후기(완료 건만), 마이페이지",
    ],
  },
  {
    icon: Monitor, tag: "02 · Doctor Web", title: "의사 전용 웹",
    points: [
      "가입·프로필 — 약력·진료분야·가능시간·상담료",
      "예약 수락·거절, 날짜별 일정 조회",
      "상담 진행 연결, 상담 시간 확인",
      "처방전 작성·발급",
      "환자별 상담 이력(초진·재진 구분)",
      "간호사 하위 계정 생성·권한 부여",
    ],
  },
  {
    icon: LayoutGrid, tag: "03 · Backoffice", title: "마스터 백오피스",
    points: [
      "의사 가입 검토·승인·반려·계정 활성/비활성",
      "전체 상담 현황·진행 상태 조회",
      "결제·취소·환불 관리, 의사별 정산 내역",
      "재진율·평점·후기 통계, 기간별 조회",
      "후기 노출·비노출 처리",
      "역할별 접근제어(이용자/의사/간호사/관리자)",
    ],
  },
  {
    icon: Server, tag: "04 · Infra", title: "서버 · DB · 인프라",
    points: [
      "API·DB 신규 구축(발주사 소유 저장소)",
      "AWS 서울 리전 — 발주사 명의로 신규 계정 생성",
      "배포 환경 세팅, 도메인 연결(발주사 명의 6종)",
      "iOS·Android 앱 스토어 등록",
      "상담 기록 등 민감정보 암호화 저장",
      "의사는 본인 진행 상담 건만 접근 가능하도록 제한",
    ],
  },
];

const STACK = [
  { icon: Smartphone, k: "사용자 앱", v: "React Native (Expo)", d: "아이폰·안드로이드 앱을 하나의 코드로 만들어 두 스토어에 동시에 출시하는 방식입니다." },
  { icon: Monitor, k: "의사웹 · 백오피스", v: "Next.js 15", d: "의사가 쓰는 웹과 관리자 화면을 빠르고 안정적으로 보여주는, 현재 가장 널리 쓰이는 웹 기술입니다." },
  { icon: Database, k: "서버 · DB", v: "Node.js(NestJS) + PostgreSQL", d: "예약·결제·상담 기록을 정해진 규칙대로 저장하고 처리하는 서버와 데이터베이스입니다." },
  { icon: Server, k: "클라우드", v: "AWS 서울 리전 (발주사 명의)", d: "국내 리전 아마존 클라우드에, 대표님 명의 계정을 새로 만들어 그 위에 직접 구축합니다." },
  { icon: PhoneCall, k: "음성 상담", v: "WebRTC (LiveKit)", d: "전화망을 거치지 않고 앱 안에서 바로 음성이 연결되는 기술로, 통화 시간이 서버에 초 단위로 정확히 남습니다." },
  { icon: CreditCard, k: "결제", v: "토스페이먼츠", d: "카드·간편결제로 상담료를 받고, 취소·환불도 자동으로 처리하는 결제 시스템입니다." },
  { icon: MapPin, k: "약국 조회", v: "카카오맵 + 공공데이터", d: "지도 위에 내 주변 약국의 위치를 보여주는 데 쓰는 지도·공공 데이터입니다." },
  { icon: Bell, k: "푸시 알림", v: "FCM", d: "예약 확정, 상담 시작, 종료 임박 등을 앱 푸시로 보내주는 구글의 알림 기술입니다." },
  { icon: Lock, k: "권한 · 보안", v: "역할별 접근제어 + 암호화", d: "이용자/의사/간호사/관리자마다 보이는 화면과 데이터를 다르게 제한하고, 민감정보는 암호화해 저장합니다." },
];

const TIMELINE = [
  { w: "Day 1–15", t: "기획 · 화면 설계", d: "서비스 정책 수립, 요구사항 정의서·화면 설계서 산출. 상담 시간·결제 단위 등 미확정 항목을 이 단계에서 함께 확정합니다." },
  { w: "Day 16–35", t: "UI · UX 디자인", d: "사용자 앱 · 의사 전용 웹 · 백오피스 주요 화면 시안 확정." },
  { w: "Day 36–85", t: "앱 · 웹 · 백오피스 개발", d: "사용자 앱(iOS·Android), 의사 전용 웹, 관리자 백오피스 핵심 기능 구현. API·DB 병행 구축." },
  { w: "Day 86–105", t: "결제 · 통화 연동", d: "토스페이먼츠 사전결제·취소·환불, LiveKit 기반 앱 내 음성 상담·잔여 시간·자동 종료 연동." },
  { w: "Day 106–120", t: "QA · 스토어 등록 · 배포", d: "통합 QA, 고객 UAT·검수, iOS·Android 스토어 심사 제출, AWS 배포, 운영 매뉴얼·소스코드 인계." },
];

const DELIVERABLES = ["요구사항 정의서", "화면 설계서", "전체 소스코드(발주사 소유 저장소)", "DB 스키마", "배포 · 운영 매뉴얼"];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률·일정·이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 커밋·완료 항목·체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ShieldAlert, t: "품질·리스크 가시화", d: "지연·리스크를 숨기지 않고 조기에 공유해 함께 대응합니다." },
];

const WEEK_BARS = [30, 45, 62, 74, 86, 100];
const STAGE_BARS = [
  { k: "기획·설계", v: 100 },
  { k: "디자인", v: 100 },
  { k: "개발", v: 58 },
  { k: "QA", v: 15 },
  { k: "배포", v: 0 },
];

const SCOPE_IN = [
  "서비스 정책 수립 · 요구사항 정의서 · 화면 설계서",
  "UI/UX 디자인 — 앱·의사웹·백오피스 주요 화면 시안",
  "사용자 앱(iOS·Android) — 검색·예약·결제·상담·처방전·후기",
  "의사 전용 웹 — 프로필·예약관리·상담·처방전·이력·간호사 계정",
  "마스터 백오피스 — 회원관리·상담관리·정산·통계·후기 관리",
  "앱 내 음성 상담(WebRTC) · 사전결제·취소·환불(PG 연동)",
  "위치 기반 약국 조회, 역할별 접근제어",
  "API·DB 신규 구축, AWS 서울 리전(발주사 명의) 배포, 앱 스토어 등록",
];

const SCOPE_OUT = [
  "약국 전용 화면 및 처방전의 약국 전송",
  "화상(영상) 상담",
  "보험 청구 연동",
  "의사 모집 · 약국 영업 등 서비스 운영 업무",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "상담 시간·결제 단위 등 미확정 범위를 이 단계에서 함께 확정합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "앱·의사웹·백오피스 주요 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "의사 검색·예약·결제 흐름이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "결제 · 통화 연동", icon: Plug, color: "blue" as const, out: "앱 내 음성 상담·결제 연동이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 시나리오로 예약→결제→상담→처방전→후기까지 직접 확인하며 항목을 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 환경 배포본, 스토어 등록, 사용 안내", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

const CALL_PROBLEMS = [
  { icon: PhoneOff, t: "통화와 결제가 따로 기록됨", d: "전화망(070·안심번호)은 통신사 통화 로그와 결제 서버 기록이 분리돼, 실제 통화 시간과 청구 금액이 어긋나는 지점이 생깁니다." },
  { icon: ShieldAlert, t: "환불 분쟁의 시작점", d: "이 어긋남이 \"몇 분 상담했는데 왜 이 금액이냐\"는 환불 분쟁으로 이어지고, 서비스 초기 평판에 직접적인 타격을 줍니다." },
  { icon: FileCheck2, t: "통신 계약이 따로 붙음", d: "070 회선·안심번호 사용 시 별도 통신사 계약과 통화료가 매달 고정 비용으로 붙습니다." },
];

const CALL_SOLUTIONS = [
  { icon: Timer, t: "서버가 초 단위로 직접 계측", d: "앱 내 통화는 시작·종료 시점을 서버가 직접 기록하므로, 통화 시간과 결제 내역이 처음부터 같은 데이터입니다." },
  { icon: AlarmClock, t: "종료 5분 전 알림 → 연장 결제", d: "타이머 종료 5분 전 양쪽에 알림을 보내고, 연장 결제를 하나의 흐름 안에서 처리한 뒤 자동 종료합니다." },
  { icon: Lock, t: "분쟁 소지 자체를 설계로 제거", d: "\"상담 세션 = 결제 블록의 합\" 구조로 잡아, 정책이 바뀌어도(예: 분 단위 과금 전환) 데이터 구조를 다시 짤 필요가 없습니다." },
];

const UNDECIDED = [
  {
    icon: Clock, color: "blue" as const, n: "① 상담 시간 초과",
    q: "재결제 vs 분 단위 자동 추가 결제",
    a: "5분 단위 연장 블록 + 이용자 사전 동의를 권장합니다. 분 단위 자동 과금은 상담에 몰입한 이용자가 인지하지 못한 채 청구되는 경우가 생기기 쉽고, 이는 곧바로 환불 분쟁과 초기 평판 타격으로 이어집니다. 종료 5분 전 양쪽에 알림을 보내고, \"5분 연장\" 탭 한 번으로 등록된 카드가 즉시 승인되며 타이머가 연장됩니다. 선택하지 않으면 자동 종료됩니다.",
    note: "핵심은 \"상담 세션 = 결제 블록의 합\" 구조로 잡아두는 것입니다. 이렇게 설계하면 나중에 분 단위 자동 과금으로 정책만 바꾸더라도 재개발 없이 반영할 수 있습니다.",
  },
  {
    icon: FileText, color: "purple" as const, n: "② 처방전 발급 범위",
    q: "발급·조회·저장까지 vs 약국 전송까지",
    a: "1차 범위는 발급 · 조회 · 저장(PDF)까지로 제안드립니다. 정신과에서 쓰이는 약 중에는 비대면 처방이 제한되는 성분이 있어, 이 확인 결과가 아직 나오지 않은 상태입니다.",
    note: "발급 로직을 코드에 고정하지 않고, 처방 가능한 성분을 관리자 화면에서 켜고 끄는 설정값으로 만들어 둡니다. 규제 확인 결과가 나오는 대로 코드 수정 없이 바로 반영할 수 있습니다.",
  },
  {
    icon: MapPin, color: "green" as const, n: "③ 약국 연동 수준",
    q: "위치 기반 조회까지 vs 약국 전용 화면 · 처방전 전송까지",
    a: "1차 범위는 위치 기반 조회까지로 제안드립니다. 약국 전용 화면과 처방전 전송은 개발 자체보다 참여 약국을 모집하는 과정이 훨씬 오래 걸리는 일이고, 참여 약국이 0곳이면 기능을 만들어도 없는 것과 같습니다.",
    note: "대신 처방전 데이터에 \"전송 이력\" 자리를 미리 비워 설계해 둡니다. 나중에 약국 연동 기능을 얹을 때 기존 데이터를 건드리지 않고 그대로 확장할 수 있습니다.",
  },
];

const KPI3 = [
  { icon: Percent, k: "예약 완결률", v: "예약 시작 대비 결제까지 완료된 비율" },
  { icon: Gauge, k: "상담 정시 연결률", v: "예약 시간에 정시로 통화가 연결된 비율" },
  { icon: Repeat, k: "재진 전환율", v: "1회 상담 후 같은 의사에게 재예약한 비율" },
];

const SATISFACTION = [
  { icon: ClipboardList, color: "blue" as const, t: "상담 전 사전 문진", d: "예약 시 받은 문진을 의사가 상담 전 미리 읽어, 상담 초반 상태 파악에 쓰는 시간을 줄여줍니다." },
  { icon: AlarmClock, color: "green" as const, t: "대기실 + 사전 푸시", d: "상담 전 대기실 화면을 제공하고, 10분 전·1분 전 두 차례 푸시로 준비 시간을 챙깁니다." },
  { icon: Timer, color: "purple" as const, t: "잔여 시간 · 종료 알림", d: "상담 중 잔여 시간을 계속 표시하고, 종료 5분 전 양쪽에 알림을 보내 갑작스러운 종료를 막습니다." },
  { icon: FileText, color: "blue" as const, t: "상담 요약 메모 재열람", d: "상담 후 의사가 남긴 요약 메모를 이용자가 앱에서 다시 확인할 수 있습니다." },
  { icon: History, color: "green" as const, t: "재진 시 이전 상담 자동 표시", d: "재진 예약 시 이전 상담 요약과 문진 변화를 의사 화면에 자동으로 띄워 맥락 파악을 돕습니다." },
  { icon: Star, color: "purple" as const, t: "완료 건 한정 후기", d: "실제로 상담이 끝난 건에 한해서만 별점·후기를 작성할 수 있어 신뢰도를 지킵니다." },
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

// 글자를 한 자씩 흩어진 상태에서 모래처럼 내려앉게 한다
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
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));
}

export default function Home() {
  return (
    <main className="min-h-screen lg:pl-60">
      <ProposalSidebar />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><HeartPulse className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">정신과 비대면 진료</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 정신과 상담 특화 비대면 진료 서비스 1차 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            5분 진료를 ·<br /><span className="gradient-text">30분 상담으로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            지역이 아니라 <b className="text-ink font-semibold">의사를 고르고</b>, 시간에 쫓기지 않는 정신과 상담을 받을 수 있게 합니다.
            예약부터 결제·상담·처방까지, <b className="text-ink font-semibold">한 건의 상담이 끊기지 않는 하나의 데이터로 이어지는 구조</b>를 만드는 것이 이 프로젝트의 본질입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "120일" },
              { k: "견적", v: "4,200만원" },
              { k: "스택", v: "RN · Next.js · NestJS" },
              { k: "핵심", v: "통화시간 = 결제 단위" },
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

      {/* 과업 이해 */}
      <Section id="understanding" eyebrow="Our Understanding" title="이 프로젝트를 이렇게 이해했습니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          이 서비스는 기능을 하나씩 늘어놓는 목록이 아니라, <b className="text-ink font-semibold">한 건의 상담이 예약 → 결제 → 통화 시간 → 처방 → 후기 → 정산으로 하나의 데이터로 이어지는 구조</b>라고 이해했습니다.
          이 구조가 가장 자주 깨지는 지점은 <b className="text-ink font-semibold">통화 시간과 결제 금액이 따로 노는 곳</b>입니다. 여기서 어긋나면 환불 분쟁이 생기고, 서비스에 대한 첫인상이 무너집니다.
          그래서 이 제안은 화면의 개수보다 <span className="text-accent font-semibold">이 흐름이 끊기지 않는 설계</span>에 무게를 둡니다.
        </p>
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
      </Section>

      {/* 구축 범위 4축 */}
      <Section id="features" eyebrow="Build Scope" title="구축 범위 — 4개 영역" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">사용자 앱, 의사 전용 웹, 마스터 백오피스, 서버·DB·인프라 <b className="text-ink">4개 영역을 신규로 구축</b>합니다. 도메인은 발주사 명의 6종을 그대로 연결하고, 클라우드 계정도 발주사 명의로 새로 생성합니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {SCOPE_4.map((f) => (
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

      {/* 왜 앱 안에서 통화하는가 */}
      <Section id="voicecall" eyebrow="Core Technical Decision" title="왜 전화망이 아니라 앱 안에서 통화하는가" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-10 max-w-3xl leading-relaxed">
          070·안심번호 같은 <b className="text-ink">전화망 방식</b>을 쓰면 통화 시간과 결제 기록이 서로 다른 곳에 남습니다.
          이 프로젝트에서 <b className="text-ink">앱 내 통화를 핵심 기술 판단</b>으로 잡은 이유입니다.
        </p>
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><PhoneOff className="h-4 w-4 text-muted" /> 전화망 방식의 문제</p>
            <div className="space-y-3">
              {CALL_PROBLEMS.map((c) => (
                <div key={c.t} className="rounded-[5px] border border-line bg-surface p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-[5px] bg-soft text-muted"><c.icon className="h-4 w-4" /></span>
                    <h3 className="text-[15px] font-bold">{c.t}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><PhoneCall className="h-4 w-4 text-accent" /> 앱 내 통화로 통제하는 방법</p>
            <div className="space-y-3">
              {CALL_SOLUTIONS.map((c) => (
                <div key={c.t} className="rounded-[5px] border border-line bg-bg p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-[5px] bg-primary/15 text-primary"><c.icon className="h-4 w-4" /></span>
                    <h3 className="text-[15px] font-bold">{c.t}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 기술 스택 + 화면 예시 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 화면 예시" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-3xl">사내에 개발 담당이 없으신 점을 고려해, 각 기술을 <b className="text-ink">비개발자가 이해할 수 있는 한 줄 설명</b>과 함께 정리했습니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {STACK.map((s) => (
            <div key={s.k} className="rounded-[5px] border border-line bg-bg p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent shrink-0"><s.icon className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="text-[12px] text-muted">{s.k}</p>
                  <p className="text-base font-semibold truncate">{s.v}</p>
                </div>
              </div>
              <p className="mt-2.5 text-sm text-muted leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <MhScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 미확정 범위 의견 */}
      <Section id="undecided" eyebrow="Open Decisions" title="아직 정하지 않은 3가지, 이렇게 보고 있습니다" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-10 max-w-3xl leading-relaxed">공고에서 직접 의견을 요청하신 세 가지 항목입니다. <b className="text-ink">1차는 좁게 시작하고, 나중에 데이터 구조를 다시 짜지 않고 확장할 수 있도록</b> 설계 여지를 남겨두는 방향을 제안드립니다.</p>
        <div className="space-y-5">
          {UNDECIDED.map((u) => (
            <GlowCard key={u.n} customSize glowColor={u.color} className="w-full">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><u.icon className="h-5 w-5" /></span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-accent">{u.n}</span>
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">{u.q}</span>
                </div>
                <p className="mt-4 text-base text-ink leading-relaxed">{u.a}</p>
                <p className="mt-3 rounded-[5px] bg-soft px-4 py-3 text-sm text-muted leading-relaxed">{u.note}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 1차 검증 성공 기준 */}
      <Section id="success" eyebrow="Definition of Done" title="1차 검증, 무엇이 되면 성공인가" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          전문가로서의 의견은 이렇습니다 — <b className="text-ink font-semibold">한 이용자가 예약 → 결제 → 상담 → 처방전 확인 → 후기까지 끊김 없이 통과하는 것</b>이 1차 검증의 완료 기준입니다.
          기능이 각각 동작하는 것과, 한 사람의 여정이 처음부터 끝까지 끊기지 않는 것은 다른 문제입니다.
        </p>
        <p className="mb-5 text-base font-bold text-ink">백오피스에서 처음부터 보는 숫자 지표 3개</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {KPI3.map((k) => (
            <div key={k.k} className="rounded-[5px] border border-line bg-bg p-5">
              <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-primary/15 text-primary"><k.icon className="h-5 w-5" /></span>
              <h3 className="mt-3 text-[17px] font-bold">{k.k}</h3>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">{k.v}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 상담 만족도 */}
      <Section id="satisfaction" eyebrow="Consultation Quality" title="상담 만족도를 높이는 기능" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">예약부터 상담 종료까지의 흐름에서, 시스템이 <b className="text-ink">의사의 준비 시간과 이용자의 몰입을 지켜주는</b> 6가지 장치입니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SATISFACTION.map((f) => (
            <GlowCard key={f.t} customSize glowColor={f.color} className="w-full">
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-[17px] font-bold">{f.t}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{f.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤 (120일)" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">기획·화면설계 → 디자인 → 앱/웹/백오피스 개발 → 결제·통화 연동 → QA·스토어 등록·배포, 5단계로 진행합니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <div className="mt-8 rounded-[5px] border border-line bg-surface p-5">
          <p className="mb-3 text-sm font-bold text-ink">최종 산출물 5종</p>
          <div className="flex flex-wrap gap-2">
            {DELIVERABLES.map((d) => (
              <span key={d} className="flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-sm text-muted"><Check className="h-3.5 w-3.5 text-accent" />{d}</span>
            ))}
          </div>
        </div>
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 앱 스토어 심사 일정은 애플·구글 측 심사 기간에 따라 며칠씩 변동될 수 있어, 마지막 단계에 여유를 두고 있습니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">계약 후가 더 중요합니다. 별도 결재 절차 없이 대표님이 직접 확정·검수하시는 구조인 만큼, 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드리고, 매주 정기 보고로 <b className="text-ink font-semibold">“지금 어디까지 됐는지”</b>를 항상 확인하실 수 있게 합니다.</p>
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
            <ReportCircle label="전체 진척률" sub="예시 화면">
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 58%, #E8E5F3 58% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">58%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 · 진행 · 대기">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 48%, #0F766E 48% 78%, #d43e76 78% 100%)" }} />
            </ReportCircle>

            <ReportCircle label="일자별 진행" sub="Day 1 → Day 120 누적">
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
        <div className="rounded-[5px] border border-line bg-surface p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 포함 범위</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>
        <div className="mt-5 rounded-[5px] border border-line bg-bg p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><XCircle className="h-4 w-4 text-muted" /> 1차 범위 제외</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_OUT.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><XCircle className="h-4 w-4 shrink-0 mt-0.5 text-muted" /> {s}</li>)}
          </ul>
          <p className="mt-4 text-sm text-muted leading-relaxed">약국 전용 화면·처방전 전송, 화상 상담, 보험 청구 연동은 <b className="text-ink">아직 정하지 않은 범위 항목에서 설명드린 이유로</b> 1차에서는 제외하고, 이후 단계에서 데이터 구조를 다시 짜지 않고 확장할 수 있도록 설계해 둡니다. 의사 모집·약국 영업 등 서비스 운영 업무는 개발 범위 밖입니다.</p>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">요구사항 정의서 · 화면 설계서 · 전체 소스코드(발주사 소유 저장소) · DB 스키마 · 배포/운영 매뉴얼</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 화면 설계 · UI/UX 디자인", v: "6,500,000", n: "요구사항 정의서 · 화면 설계서 · 앱/웹/백오피스 시안" },
            { k: "사용자 앱 개발 (iOS · Android)", v: "12,500,000", n: "검색·예약·마이페이지·처방전·약국 찾기 등 전 기능" },
            { k: "의사 전용 웹 + 마스터 백오피스 개발", v: "11,000,000", n: "프로필·예약관리·상담이력, 회원·정산·통계·후기 관리" },
            { k: "결제 · 앱 내 통화(WebRTC) 연동", v: "7,000,000", n: "토스페이먼츠 사전결제/환불, LiveKit 음성 상담·타이머" },
            { k: "서버·인프라 구축 · 통합 QA · 스토어 등록 · 배포", v: "5,000,000", n: "API·DB·AWS 신규 구축, 통합 QA, 앱 스토어 등록, 배포" },
          ].map((e) => (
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">42,000,000원</span>
          </div>
        </div>
      </Section>

      {/* 협업 · 소통 */}
      <Section id="collaboration" eyebrow="Collaboration" title="이렇게 소통하고, 단계마다 확인합니다" effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">프로젝트 진행 중 아래 방식으로 소통하며, 막연한 진행이 아니라 단계마다 결과물을 직접 보여드리고 확인받은 뒤 다음으로 넘어갑니다.</p>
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
        <p className="text-base text-muted mb-8 max-w-3xl">공고에서 가장 우려하신 부분이 하자보수 무상 기간과 이후 유지보수 조건이 계약 시점에 정해져 있는지였습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가 요청은 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 무료", t: "서버 호스팅 비용 1년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 1년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 무료", t: "유지관리 비용 1년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 1년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "green" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "purple" as const, s: "고도화 30% 할인", t: "향후 고도화 필요시 가격대비 30% 낮은 비용으로 개발", d: "기능 고도화가 필요할 때 시장 가격 대비 30% 낮은 비용으로 개발합니다." },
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
          <p>정신과 상담 특화 비대면 진료 서비스 · 1차 신규 구축 제안서</p>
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
