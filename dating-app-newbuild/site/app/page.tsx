import {
  Check, ArrowRight, Layers, Server,
  Boxes, Users, MessageSquare, Database,
  Bell, ShieldCheck, RefreshCw, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  BadgeCheck, HelpCircle, Camera, ImageOff, ScanEye, Zap,
  Smartphone, MonitorSmartphone, MessagesSquare, CreditCard,
  Trophy, UserCheck, Flag, RadioTower,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: UserCheck, tag: "01 · Onboarding",
    title: "가입 · 프로필 · 본인인증",
    points: [
      "휴대폰 본인인증으로 실명·연령·중복가입 확인",
      "서비스 이용약관 · 개인정보 처리방침 동의 이력 저장",
      "닉네임 · 자기소개 · 관심사 등 프로필 정보 입력",
      "프로필 사진은 인앱 카메라 촬영본만 등록, 마이페이지 · 휴면 · 탈퇴 처리",
    ],
  },
  {
    icon: Camera, tag: "02 · Feed",
    title: "사진 피드",
    points: [
      "인앱 카메라로 촬영한 사진만 게시물로 등록",
      "갤러리 업로드 버튼 자체를 두지 않아 우회 경로 차단",
      "피드 조회 · 좋아요, 팔로우 없이 시간순 · 추천순 노출",
      "촬영 즉시 리사이즈 · 압축 후 스토리지 업로드, 본인 게시물 삭제 · 관리",
    ],
  },
  {
    icon: RadioTower, tag: "03 · Match & Chat",
    title: "탐색 · 매칭 · 채팅",
    points: [
      "나이 · 지역 · 관심사 등 조건별 추천 프로필 탐색",
      "호감 보내기 · 받은 호감 확인, 상호 호감 시 매칭 성사",
      "매칭 성사 즉시 1:1 채팅방 자동 개설, 텍스트 · 이미지 실시간 메시지",
      "부적절 사용자 신고 · 차단, 새 메시지 · 매칭 푸시 알림",
    ],
  },
  {
    icon: CreditCard, tag: "04 · Payment & Admin",
    title: "결제 · 관리자 백오피스",
    points: [
      "App Store · Google Play 인앱 결제로 재화(코인) · 이용권 · 쿠폰 판매",
      "구매 · 환불 내역 조회 및 재화 지급 이력 관리",
      "회원 · 게시물 · 신고 처리, 상품 구성 · 가격 설정",
      "푸시 · 공지 발송과 가입자 · 매칭 · 결제 통계 대시보드",
    ],
  },
];

const CAMERA_POINTS = [
  { icon: ImageOff, color: "blue" as const, t: "갤러리 업로드, UI에서부터 없앤다", d: "버튼을 숨기는 수준이 아니라 애초에 갤러리에서 사진을 고르는 화면 자체를 앱에 두지 않습니다. 앱이 카메라를 직접 띄우고, 그 자리에서 찍힌 이미지만 서버로 넘어가는 구조입니다." },
  { icon: ScanEye, color: "purple" as const, t: "서버에서 한 번 더 확인한다", d: "앱 화면을 우회해 API를 직접 호출하는 경우까지 막기 위해, 서버도 이 이미지가 촬영 경로를 거쳐 올라온 것인지 다시 검증합니다. 클라이언트만 믿지 않습니다." },
  { icon: Zap, color: "green" as const, t: "촬영 즉시 리사이즈 · 압축", d: "고화질 원본을 그대로 올리면 느리고 저장 비용도 커집니다. 촬영 직후 기기에서 리사이즈 · 압축을 거쳐 업로드하므로 대용량 사진에서도 체감 속도가 빠릅니다." },
  { icon: ShieldAlert, color: "blue" as const, t: "정직하게 말씀드리는 한계", d: "다른 화면에 띄운 사진을 카메라로 다시 촬영하는 행위까지 기술로 100% 막을 수는 없습니다. 그래서 신고 기능과 관리자 조치를 함께 설계해 기술이 못 막는 부분을 운영으로 보완합니다." },
];

const PROGRESS_CARDS = [
  { icon: Smartphone, color: "blue" as const, t: "2주마다 실제 설치되는 앱", d: "TestFlight(iOS) · APK 파일(Android)로 2주마다 직접 설치해 보실 수 있는 빌드를 드립니다. “채팅 기능 완료했습니다”라는 말 대신, 그 화면에서 직접 메시지를 보내 보시게 하는 것이 목표입니다." },
  { icon: LayoutDashboard, color: "purple" as const, t: "진행 현황 대시보드", d: "웹 주소 하나로 언제든 열어 보실 수 있는 진행 대시보드를 드립니다. 체크된 항목 수로 진척률이 자동 계산되는 구조라, 임의로 부풀린 숫자가 나올 수 없습니다." },
  { icon: CalendarClock, color: "green" as const, t: "매주 같은 요일 · 같은 형식 보고", d: "요일과 형식을 고정해 (이번 주 완료 / 다음 주 계획 / 진행률 / 이슈) 네 항목을 정리해 보내드립니다. 형식이 매번 바뀌면 비교가 안 되고, 비교가 안 되면 진행이 보이지 않습니다." },
  { icon: MessagesSquare, color: "blue" as const, t: "저희가 먼저 묻습니다", d: "결정이 필요한 시점마다 기다리지 않고, 선택지를 2~3개로 좁혀 각각의 장단점과 권고안을 함께 여쭙습니다. 판단은 발주사가 하시고, 판단할 재료는 저희가 미리 정리해 드립니다." },
];

const SUCCESS = [
  { icon: Users, color: "blue" as const, t: "낯선 두 사람이 앱만으로 매칭 · 채팅까지 도달한다", d: "가입부터 프로필 등록, 탐색, 호감, 매칭, 채팅까지 사람이 개입하지 않고 앱 안에서 끝까지 이어져야 합니다." },
  { icon: Camera, color: "purple" as const, t: "인앱 카메라 강제가 어떤 기기에서도 뚫리지 않는다", d: "iOS · Android, 다양한 기기와 OS 버전에서 갤러리 우회 업로드가 불가능한 상태를 확인합니다." },
  { icon: RadioTower, color: "green" as const, t: "App Store · Google Play 심사를 실제로 통과해 내려받을 수 있다", d: "개발 완료와 스토어 출시는 다른 일입니다. 코드가 다 짜여 있어도 심사를 통과하지 못하면 아무도 쓸 수 없습니다." },
  { icon: CreditCard, color: "blue" as const, t: "결제가 실패 · 중복 · 환불에서도 재화가 어긋나지 않는다", d: "결제 성공 시에만 재화가 지급되고, 실패 · 중복 · 환불 처리 후에는 정확히 원상복구되는지를 기준으로 봅니다." },
  { icon: Flag, color: "purple" as const, t: "신고가 들어왔을 때 관리자가 조치까지 끝낸다", d: "신고 접수는 스토어 심사 요건이자 서비스 생존 조건입니다. 접수만 되고 조치가 없는 신고 기능은 없는 것과 같습니다." },
  { icon: BadgeCheck, color: "green" as const, t: "인수 전 실제 사용자 2명으로 한 바퀴 돌려 본다", d: "가입부터 매칭 · 채팅 · 결제까지, 문서 검토가 아니라 실제 사용자 2명이 처음부터 끝까지 사용해 보고 판단하시길 권합니다." },
];

const STACK = [
  { icon: MonitorSmartphone, k: "앱", v: "React Native (Expo)" },
  { icon: Server, k: "서버", v: "Node.js" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: MessagesSquare, k: "실시간 채팅", v: "WebSocket + 푸시 알림" },
  { icon: Layers, k: "관리자 웹", v: "Next.js" },
  { icon: ShieldCheck, k: "인프라", v: "관리형 클라우드 · 발주사 명의 계정" },
];

const STACK_WHY = [
  "React Native(Expo)는 하나의 코드로 iOS · Android 앱을 함께 만들기 때문에, 두 플랫폼을 따로 만드는 것보다 90일 일정 안에서 훨씬 안정적으로 완성도를 맞출 수 있습니다.",
  "PostgreSQL은 결제 · 매칭처럼 여러 값이 동시에 맞아떨어져야 하는 처리에서 중간에 실패해도 전부 되돌립니다. 재화가 반만 지급되는 사고를 구조적으로 막습니다.",
  "채팅은 WebSocket으로 실시간 연결을 유지하고, 앱이 꺼져 있을 때는 푸시 알림으로 이어받습니다. 둘을 분리해야 메시지 유실 없이 안정적으로 동작합니다.",
  "널리 쓰이는 표준 기술만 골랐습니다. 특정 개발사만 다룰 수 있는 기술이 없어, 인수인계 후 다른 파트너와 이어가는 데 제약이 없습니다.",
];

const TIMELINE = [
  { w: "1~14일차", t: "요구사항 정의 · 화면설계 · 서비스 정책 · DB 구조", d: "눌러볼 수 있는 화면 시안으로 확정합니다. 회원 · 프로필 · 매칭 · 채팅 · 결제 데이터 구조와 신고 · 차단 정책을 이 단계에서 못박습니다." },
  { w: "15~28일차", t: "UI · UX 디자인 확정 · 개발 착수", d: "화면 디자인을 확정하고 개발에 들어갑니다. 되돌릴 수 있는 마지막 지점 — 이후 방향 변경은 일정에 영향을 줍니다." },
  { w: "29~50일차", t: "1차 핵심 — 가입 · 본인인증 · 프로필 · 인앱 카메라 · 피드", d: "회원가입부터 인앱 카메라 촬영 · 피드 등록까지 동작하는 테스트 빌드를 드립니다." },
  { w: "51~68일차", t: "2차 — 탐색 · 호감 · 매칭 · 실시간 채팅 · 푸시 · 신고 · 차단", d: "탐색부터 매칭 성사, 1:1 채팅, 신고 · 차단까지 핵심 플로우를 완성합니다." },
  { w: "69~80일차", t: "인앱 결제 · 관리자 백오피스 · 통계", d: "App Store · Google Play 인앱 결제 연동, 관리자 백오피스와 통계 대시보드를 완성합니다." },
  { w: "81~90일차", t: "통합 QA · 스토어 등록 및 심사 대응 · 인수인계", d: "전체 통합 QA와 함께 스토어 등록 · 심사 제출을 진행합니다. 심사 반려 시 즉시 보완해 재제출합니다." },
];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률 · 일정 · 이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 완료 항목 · 체크 결과 · 설치 가능한 빌드로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료 / 계획 / 진행률 / 이슈)를 정리해 보내드립니다." },
  { icon: ShieldAlert, t: "심사 리스크 조기 공유", d: "스토어 심사에서 반려될 수 있는 요소를 개발 중간에 미리 짚어 마지막에 몰리지 않게 합니다." },
];

const WEEK_BARS = [22, 38, 55, 70, 84, 100];
const STAGE_BARS = [
  { k: "기획·설계", v: 100 },
  { k: "디자인", v: 100 },
  { k: "개발", v: 58 },
  { k: "QA", v: 15 },
  { k: "배포", v: 0 },
];

const SCOPE_IN = [
  "상세 기획 — 요구사항 정의서 · 화면설계서 · 서비스 정책 · DB 구조",
  "UI/UX 디자인 및 퍼블리싱 — iOS · Android 반응형",
  "가입 · 프로필 · 본인인증 — 휴대폰 인증, 약관 동의 이력, 마이페이지 · 휴면 · 탈퇴",
  "사진 피드 — 인앱 카메라 촬영 전용 게시, 조회 · 좋아요, 이미지 리사이즈 · 압축",
  "탐색 · 매칭 · 채팅 — 조건별 추천, 호감, 매칭 성사, 1:1 실시간 채팅, 신고 · 차단, 푸시",
  "결제 · 관리자 백오피스 — 인앱 결제, 재화 · 이용권 · 쿠폰, 회원 · 게시물 · 신고 관리, 통계",
  "인프라 구축 · 배포 — App Store · Google Play 등록 (발주사 명의 계정)",
  "테스트 · 스토어 심사 대응 — 통합 QA, 심사 반려 대응 및 재제출",
  "운영 안정성 — 자동 백업, 오류기록, 서비스 상태확인",
  "인수인계 — 소스코드 · 서버계정 · 데이터베이스 · 스토어 계정 · 운영 매뉴얼",
];

const SCOPE_OUT = [
  "AI 자동 매칭 · 추천 알고리즘 고도화",
  "영상통화",
  "실시간 위치 기반 탐색",
  "사용자용 웹 버전",
  "다국어",
];

const ESTIMATE = [
  { k: "요구사항 정의 · 화면설계 · 서비스 정책 · DB 구조", v: "3,000,000", n: "1~14일차 · 눌러볼 수 있는 화면 시안으로 확정" },
  { k: "UI/UX 디자인 확정", v: "3,000,000", n: "15~28일차 · iOS · Android 반응형 디자인" },
  { k: "1차 핵심 — 가입 · 본인인증 · 프로필 · 인앱 카메라 · 피드", v: "7,000,000", n: "29~50일차" },
  { k: "2차 — 탐색 · 매칭 · 채팅 · 푸시 · 신고 · 차단", v: "8,000,000", n: "51~68일차" },
  { k: "결제 · 관리자 백오피스 · 통계 · 통합 QA · 스토어 심사 대응 · 인수인계", v: "7,000,000", n: "69~90일차" },
];

const PAYMENT = [
  { k: "착수", p: "20%", v: "5,600,000" },
  { k: "1차 핵심 기능 완료", p: "30%", v: "8,400,000" },
  { k: "2차 기능 완료", p: "30%", v: "8,400,000" },
  { k: "최종 검수 · 인수인계", p: "20%", v: "5,600,000" },
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "서울 서초 사전 미팅 · 주요 단계 대면" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "만들 범위와 일정을 함께 검토하고 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "주요 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "1차 핵심 기능이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 기능 · 연동 개발", icon: Boxes, color: "blue" as const, out: "2차 기능 · 외부 연동이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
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
            <span className="text-base font-bold tracking-tight">소개팅 앱</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 소개팅 앱 신규 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            찍은 그 순간의 사진만 올라오는<br /><span className="gradient-text">소개팅 앱</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">갤러리에서 고른 사진이 아니라, 인앱 카메라로 찍은 그 순간의 사진만 프로필과 피드에 올라오는 소개팅 앱을 만드는 것</b>으로 이해했습니다.
            진짜 관건은 화면의 개수가 아니라, <b className="text-ink font-semibold">요구사항이 문서로 없는 상태에서 방향이 어긋나기 전에 잡아내는 것</b>과, <b className="text-ink font-semibold">개발 완료가 아니라 스토어 심사를 통과해 실제로 내려받을 수 있게 되는 것</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "90일" },
              { k: "견적", v: "28,000,000원" },
              { k: "스택", v: "React Native · PostgreSQL" },
              { k: "핵심", v: "인앱 카메라 전용 · 스토어 출시" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">필수 개발 범위를 <b className="text-ink">4개 모듈</b>로 나누어, 가입부터 매칭 · 채팅 · 결제까지 끊기지 않는 하나의 흐름으로 연결합니다.</p>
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

      {/* 인앱 카메라 */}
      <Section id="camera" eyebrow="In-App Camera Only" title="인앱 카메라 전용 — 이 앱의 콘셉트가 걸린 부분" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">갤러리 버튼을 UI에서 숨기는 수준이 아니라, <b className="text-ink">앱이 카메라를 직접 띄우고 그 자리에서 찍힌 이미지만 서버로 올라가는 구조</b>로 만듭니다. 이 구조가 무너지면 앱의 콘셉트 자체가 무너집니다.</p>
        <div className="grid sm:grid-cols-2 gap-5">
          {CAMERA_POINTS.map((c) => (
            <GlowCard key={c.t} customSize glowColor={c.color} className="w-full">
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><c.icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-[17px] font-bold leading-snug">{c.t}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{c.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 진행 확인 */}
      <Section id="progress" eyebrow="Verifiable Progress" title="개발 상황을 어떻게 확인하시게 되는가" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 4], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">필수 요청으로 가장 중요하게 보신 항목이라, <b className="text-ink">말이 아니라 직접 만져 보고 확인하실 수 있는 방식</b>으로 답합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROGRESS_CARDS.map((p) => (
            <GlowCard key={p.t} customSize glowColor={p.color} className="w-full">
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><p.icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-[17px] font-bold leading-snug">{p.t}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{p.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 성공 기준 */}
      <Section id="success" eyebrow="Definition of Done" title="이 프로젝트가 성공했다고 보는 기준" effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
            { icon: ShieldCheck, t: "기본 보안", d: "전 구간 HTTPS, 비밀번호 복호화 불가 저장, 접근 · 변경 기록, 취약점 점검 1회." },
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
      <Section id="timeline" eyebrow="Timeline" title="90일 개발 일정 & 마일스톤" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">이 일정의 실제 관문은 개발 완료가 아니라 <b className="text-ink">스토어 심사</b>이므로, 심사 제출을 마지막 주로 미루지 않고 앞당깁니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 되돌릴 수 있는 마지막 지점은 15~28일차(디자인 확정)입니다. 이후의 방향 변경은 일정에 영향을 줍니다.</p>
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
            <ReportCircle label="전체 진척률" sub="58% 완료">
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 58%, #E8E5F3 58% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">58%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 48 · 진행 30 · 대기 22">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 48%, #0F766E 48% 78%, #d43e76 78% 100%)" }} />
            </ReportCircle>

            <ReportCircle label="주별 진행" sub="1일차 → 90일차 누적">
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
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><HelpCircle className="h-4 w-4 text-muted" /> 1차 제외</p>
            <ul className="space-y-2.5">
              {SCOPE_OUT.map((s) => <li key={s} className="text-[15px] text-muted leading-relaxed">· {s}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-4xl">
          산출물: <b className="text-ink">요구사항 정의서 · 화면설계서 · 전체 소스코드(발주사 소유 저장소) · DB 스키마 · 배포 · 운영 매뉴얼 · 스토어 등록 완료 상태의 앱</b>.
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
              <span className="text-[18px] font-semibold gradient-text tabular-nums">28,000,000원</span>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-[5px] border border-line bg-bg p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">단계별 지급 조건</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">마일스톤 지급을 제안드리며, 협의 가능합니다.</p>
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
            <p className="mt-5 text-sm text-muted leading-relaxed">* 앱스토어 · 구글플레이 개발자 계정 비용, 본인인증 서비스 이용료, 클라우드 비용은 발주사 명의 계정으로 직접 결제되는 항목이라 견적에 포함되지 않습니다.</p>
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
          <p>소개팅 앱 · 신규 구축 제안서</p>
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
