import {
  Check, ArrowRight, Layers, Server,
  Boxes, Users, MessageSquare, Database,
  Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  Target, BarChart3, Repeat, PlayCircle, Sparkles, Clock,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { CoachingScreens } from "@/components/screens/coaching-pms";
import { ProposalSidebar } from "@/components/proposal-sidebar";

export const metadata = { title: "B2B 코칭 프로젝트 관리·성과 대시보드 구축 제안서", description: "코칭 프로젝트를 목표·실행·성과로 관리하고 대시보드로 고객사와 공유하는 B2B 플랫폼. 5역할 RBAC(RLS) + 코칭목표·행동지표 4단계 위저드 + 주간 자기점검·코치 피드백 루프 + 성과 대시보드. Next.js+Supabase 신규 MVP 구축 제안서." };

// 바이올렛 스코프 토큰 오버라이드 (이 페이지에서만 강조색을 인디고/바이올렛으로)
const VIOLET_VARS = {
  ["--primary" as string]: "#6D5AE0",
  ["--primary-hover" as string]: "#5B49C9",
  ["--accent" as string]: "#8B5CF6",
} as React.CSSProperties;
const VIOLET_GRAD = "linear-gradient(100deg,#6D5AE0 0%,#8B5CF6 100%)";
const GRAD_TEXT: React.CSSProperties = { background: VIOLET_GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" };

const FEATURES = [
  {
    icon: Users, tag: "01 · Members & Roles",
    title: "회원 · 5역할 권한 (RLS)",
    points: [
      "관리자(하우) · 담당 PM · 파트너 코치 · 고객사 HR · 코칭대상자(피코치) 5역할",
      "역할별 접근 범위를 Supabase RLS로 행 단위 격리 — 남의 자료는 원천 차단",
      "개인정보·기업정보 보호를 위한 회사메일 가입 · 본인인증",
      "코치는 담당 대상자 자료만, 고객사 HR은 자사 프로젝트 전체만",
    ],
  },
  {
    icon: Target, tag: "02 · Goal Wizard",
    title: "코칭목표 · 행동지표 4단계 위저드",
    points: [
      "① 역량 선택(개인·대인·사고·결과) → ② 코칭목표 작성 → ③ 행동지표 작성 → ④ 요약",
      "핵심 구조: 역량=선택형 · 코칭목표=직접작성 · 행동지표=직접작성",
      "정량(수치 지표) · 정성(서술 자료)을 DB 스키마부터 분리 저장",
      "임시저장 · 목표 다중 추가 · 실천 예시 메모 지원",
    ],
  },
  {
    icon: Repeat, tag: "03 · Feedback Loop",
    title: "자기점검 · 코치 피드백 루프",
    points: [
      "피코치 주간 체크인 — 진척도 · 실행한 것 · 느낀점 · 장애물 · 다음 시도 · 코치 질문",
      "코치 피드백 — 질문 / 조언 / 격려 / 수정제안 유형 선택 + 코멘트",
      "피드백 공개 여부 · 다음 세션 주제까지 한 화면에서 처리",
      "이메일 알림으로 체크인·피드백 타이밍을 놓치지 않게 연결",
    ],
  },
  {
    icon: LayoutDashboard, tag: "04 · Performance Dashboard",
    title: "성과 대시보드",
    points: [
      "KPI 5카드(참여자·목표·행동지표·평균 진행률·이번주 체크인율) 지난주 대비",
      "코칭목표 Top10 · 행동지표 Top10(가로 바) · 역량 분류별 비중(도넛)",
      "주간 체크인·실행 추이(라인) · 목표–행동지표 연결(히트맵)",
      "참여자별 목표 입력 현황 테이블 + 필터(프로젝트·그룹·기간·직급·역량) + 엑셀 다운로드",
    ],
  },
  {
    icon: Boxes, tag: "05 · Extensible Architecture",
    title: "확장 아키텍처 (후순위 대비 설계)",
    points: [
      "세션 관리 · 그룹 코칭(피드형)이 붙을 자리를 프로젝트·권한 스키마에 미리 반영",
      "리포트/PDF · 카카오 알림톡 · 결제/과금을 어댑터 모듈로 뒤에 끼우도록 경계 분리",
      "AI 코칭 추천 · 역량진단은 데이터 축적 위에 올리도록 지표 저장 구조 표준화",
      "1차 MVP를 흔들지 않고 2·3차를 얹는 확장 지점을 문서로 명시",
    ],
  },
];

const FLOW = [
  { step: "①", k: "목표 설정", v: "역량 선택 후 코칭목표 직접 작성", icon: Target, color: "purple" as const },
  { step: "②", k: "행동지표 설정", v: "목표별 실천 행동지표 등록", icon: ClipboardList, color: "blue" as const },
  { step: "③", k: "주간 체크인", v: "피코치가 진척·실행·장애물 자기점검", icon: ClipboardCheck, color: "purple" as const },
  { step: "④", k: "코치 피드백", v: "질문·조언·격려로 다음 행동 개선", icon: MessageSquare, color: "blue" as const },
  { step: "⑤", k: "성과 대시보드", v: "KPI·차트로 집계해 고객사와 공유", icon: BarChart3, color: "purple" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js (App Router) · React · TS" },
  { icon: Server, k: "백엔드 · 인증", v: "Supabase Auth (회사메일 인증)" },
  { icon: ShieldCheck, k: "권한 · 보안", v: "Postgres RLS (5역할 행 단위 격리)" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL (정량·정성 분리)" },
  { icon: Bell, k: "알림 · 파일", v: "이메일 알림 · Supabase Storage" },
  { icon: Palette, k: "스타일", v: "Tailwind · 반응형(PC·모바일)" },
];

const TIMELINE = [
  { w: "W1 · Day 1–8", t: "상세 기획 · 데이터 스키마 · 디자인 시안", d: "PPT 요구사항 정독 → 화면 설계 · 5역할 권한 스키마 · 정량/정성 데이터 모델 · 바이올렛 톤 시안 확정" },
  { w: "W2–3 · Day 9–20", t: "회원 · 5역할 권한(RLS) · 회사메일 인증", d: "Supabase Auth 회사메일 가입·본인인증 · 역할별 RLS 정책 · 프로젝트 개설/참여 구조" },
  { w: "W3–5 · Day 21–34", t: "코칭목표 · 행동지표 4단계 위저드", d: "역량 선택 → 목표 → 행동지표 → 요약 위저드 · 정량/정성 분리 저장 · 임시저장" },
  { w: "W5–7 · Day 35–46", t: "주간 자기점검 · 코치 피드백 루프 · 이메일 알림", d: "체크인 작성 · 코치 피드백(질문/조언/격려) · 공개 처리 · 이메일 알림 연결" },
  { w: "W7–8 · Day 47–55", t: "성과 대시보드 · 엑셀", d: "KPI·Top10·역량 도넛·주간 추이·참여자 테이블 · 필터 · 엑셀 다운로드" },
  { w: "W9 · Day 56–60", t: "통합 QA · UAT · 검수 · 배포 · 핸드오버", d: "전체 통합 QA · 권한 격리 점검 · 고객 UAT·검수 · 배포 · 관리자 매뉴얼·소스코드 인계" },
];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률·일정·이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 커밋·완료 항목·체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ShieldAlert, t: "품질·리스크 가시화", d: "지연·리스크를 숨기지 않고 조기에 공유해 함께 대응합니다." },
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
  "회원가입 / 로그인 (피코치·코치) — 5역할 권한(RLS) · 회사메일 인증",
  "코칭목표 + 행동지표 등록 (4단계 위저드 · 정량/정성 분리)",
  "주간 자기점검(체크인) 작성",
  "코치 피드백 (질문 / 조언 / 격려 / 수정제안)",
  "이메일 알림 (체크인·피드백 타이밍)",
  "성과 대시보드 (KPI · Top10 · 역량 비중 · 주간 추이 · 참여자 테이블 · 엑셀)",
];

const SCOPE_LATER = [
  "세션 관리 (일정·회차 운영)",
  "그룹 코칭 (피드형 상호작용)",
  "리포트 / PDF 다운로드",
  "카카오 알림톡",
  "AI 코칭 추천",
  "결제 / 과금",
  "역량진단",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "purple" as const, out: "요구사항 정의서, 전체 일정표(마일스톤), 1차 MVP 범위 확정", chk: "PPT를 함께 검토해 1차에 넣을 핵심 범위와 후순위를 명확히 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "blue" as const, out: "주요 화면 시안(대시보드·위저드·체크인)", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "purple" as const, out: "회원·권한·위저드·체크인·피드백이 동작하는 테스트 주소", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "대시보드 · 알림 개발", icon: Plug, color: "blue" as const, out: "성과 대시보드·이메일 알림이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "blue" as const, out: "운영 환경 배포본, 관리자 매뉴얼", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

function ReportCircle({ label, sub, children }: { label: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="rounded-full p-[3px]" style={{ background: "linear-gradient(135deg,#6D5AE0,#8B5CF6)" }}>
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

export default function Home() {
  return (
    <main className="min-h-screen lg:pl-60" style={VIOLET_VARS}>
      <ProposalSidebar title="코칭 관리 플랫폼" />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Target className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">코칭 관리 플랫폼</span>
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
          <Eyebrow>Wishket Proposal · B2B 코칭 프로젝트 관리 · 성과 대시보드</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            목표에서 성과까지,<br /><span style={GRAD_TEXT}>코칭 관리의 표준</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“코칭 프로젝트를 목표·실행·성과로 관리하고, 그 결과를 대시보드로 고객사와 공유”</b>하는 것으로 이해했습니다.
            공고가 요구한 대로 <b className="text-ink font-semibold">예산에 맞춘 1차 핵심 기능을 먼저 확정</b>하고, 세션·그룹코칭·PDF·알림톡·AI·결제 같은 후순위가 나중에 붙을 자리까지 <b className="text-ink font-semibold">확장 아키텍처</b>로 설계합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/coaching-pms-0877f4/demo" className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-5 py-3 text-base font-semibold text-white hover:bg-primary-hover transition-colors">
              <PlayCircle className="h-5 w-5" /> 동작 데모 보기
            </a>
            <a href="#estimate" className="inline-flex items-center gap-2 rounded-[5px] border border-line bg-surface px-5 py-3 text-base font-semibold text-ink hover:bg-soft transition-colors">
              견적 보기 <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "60일" },
              { k: "견적", v: "700만원" },
              { k: "스택", v: "Next.js · Supabase" },
              { k: "핵심", v: "1차 MVP 역제안" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">1차 MVP를 <b className="text-ink">4개 모듈</b>로 구현하고, 그 위에 <b className="text-ink">확장 아키텍처</b>를 더합니다. <span className="text-accent">회원·권한 → 목표·행동지표 위저드 → 자기점검·피드백 루프 → 성과 대시보드가 하나의 데이터로 이어집니다.</span></p>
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

      {/* 흐름 */}
      <Section id="flow" eyebrow="End-to-End Flow" title="목표 설정부터 성과 공유까지, 하나의 루프" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">목표 설정 → 행동지표 → 주간 체크인 → 코치 피드백 → 성과 대시보드</b> 다섯 단계로 순환합니다. <span className="text-accent">피코치의 매주 체크인과 코치의 피드백이 쌓이면, 그 데이터가 그대로 대시보드 지표가 되어 고객사에 공유됩니다.</span></p>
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

      {/* 기술 스택 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 화면 예시" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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

        <div className="mt-10">
          <CoachingScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 성과 대시보드 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">60일 기준 6단계. <b className="text-ink">5역할 권한(RLS)과 정량·정성 데이터 스키마 설계를 가장 앞단(W1–3)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 미팅에서 1차 범위를 최종 확정하며, 확정 결과에 따라 각 주차 세부 일정을 함께 조정합니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">발주처 담당자가 비개발자여도 괜찮습니다. 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드리고, 매주 정기 보고로 <b className="text-ink font-semibold">“지금 어디까지 됐는지”</b>를 항상 확인하실 수 있게 합니다.</p>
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
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#6D5AE0 0% 68%, #E8E5F3 68% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">68%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 55 · 진행 25 · 대기 20">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#6D5AE0 0% 55%, #8B5CF6 55% 80%, #d43e76 80% 100%)" }} />
            </ReportCircle>

            <ReportCircle label="주별 진행" sub="주차별 누적">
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

      {/* 범위 — 1차 MVP vs 후순위 */}
      <Section id="scope" eyebrow="Scope" title="작업 범위 & 산출물" effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고의 1순위 평가 기준은 <b className="text-ink">“예산에 맞춘 1차 핵심 기능 역제안”</b>입니다. 그래서 넣을 것과 뒤로 미룰 것을 <span className="text-accent">처음부터 명확히 갈라</span> 제시합니다. 후순위 기능은 빼는 게 아니라 <b className="text-ink">붙일 자리를 설계해 둔</b> 것입니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-[5px] border-2 border-primary/40 bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><BadgeCheck className="h-5 w-5 text-primary" /> 1차 MVP · 이번 구축 포함</p>
            <ul className="space-y-2.5">
              {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> {s}</li>)}
            </ul>
          </div>
          <div className="rounded-[5px] border border-line bg-bg p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Clock className="h-5 w-5 text-muted" /> 후순위 · 2·3차 확장 (설계만 반영)</p>
            <ul className="space-y-2.5">
              {SCOPE_LATER.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-muted" /> {s}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">화면 설계서 · 디자인 원본(Figma) · 데이터 스키마 · 원본 소스코드 일체 · 관리자 매뉴얼</b>.
        </p>
        <p className="mt-3 rounded-[5px] border border-line p-3 text-sm text-muted leading-relaxed max-w-3xl">
          <b className="text-ink">범위 확정:</b> 1차 MVP의 세부 항목은 킥오프 미팅에서 PPT 요구사항을 함께 검토해 최종 확정합니다. 후순위 기능은 월 유지보수 단계에서 순차 고도화로 제안드립니다.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 데이터 스키마 · 디자인 시안 (W1)", v: "1,000,000", n: "화면 설계 · 5역할 권한 스키마 · 정량/정성 데이터 모델 · 시안" },
            { k: "회원 · 5역할 권한(RLS) · 회사메일 인증", v: "1,200,000", n: "Supabase Auth · 역할별 RLS 격리 · 프로젝트 개설/참여 구조" },
            { k: "코칭목표 · 행동지표 4단계 위저드", v: "1,500,000", n: "역량 선택 → 목표 → 행동지표 → 요약 · 정량/정성 분리 저장" },
            { k: "주간 자기점검 · 코치 피드백 루프 · 이메일 알림", v: "1,300,000", n: "체크인 · 피드백(질문/조언/격려) · 공개 처리 · 이메일 알림" },
            { k: "성과 대시보드 · 엑셀", v: "1,500,000", n: "KPI · Top10 · 역량 도넛 · 주간 추이 · 참여자 테이블 · 필터 · 엑셀" },
            { k: "통합 QA · UAT · 배포 · 핸드오버", v: "500,000", n: "권한 격리 점검 · 고객 UAT·검수 · 배포 · 매뉴얼·소스코드 인계" },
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
            <span className="text-[18px] font-semibold tabular-nums" style={GRAD_TEXT}>7,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">공고 예산(1,000만원) 대비 <b className="text-ink">700만원</b>으로 제안드립니다. 신규로 합류해 평가를 쌓아가는 단계라 가격을 낮췄을 뿐, 다중권한 B2B 플랫폼과 데이터 대시보드 구축 역량에는 자신이 있습니다. 결과물과 프로세스로 증명하겠습니다.</p>
      </Section>

      {/* 유사 프로젝트 */}
      <Section id="portfolio" eyebrow="Similar Work" title="유사 프로젝트 경험" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">이 공고의 핵심은 <b className="text-ink">다중 권한(역할별 데이터 격리)</b>과 <b className="text-ink">데이터 대시보드</b>입니다. 아래는 같은 구조를 실제로 구축한 경험입니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { icon: Users, color: "purple" as const, tag: "다역할(웹+앱) · RLS · 대시보드", t: "휴멘드 HR — 인력파견 HR 올인원 플랫폼", d: "근로자(앱)·파견업체(관리자 웹) 다역할을 Next.js + Supabase(Auth·RLS)로 구축, 역할별 접근을 DB 정책으로 격리하고 KPI·차트 관리자 대시보드를 운영 중(Google Play·App Store). 제안 스택이 이번 과업과 동일합니다." },
            { icon: BarChart3, color: "blue" as const, tag: "다역할 · 대시보드 · 엑셀 추출", t: "예성 — 건설 노무·현장관리 종합 플랫폼", d: "32개 테이블·RLS로 다역할 권한을 분리하고, KPI 대시보드·추세 차트와 참여자·집계 데이터의 엑셀 대량 내보내기를 구축. 코칭 성과 대시보드(참여자별 현황·엑셀 다운로드)에 그대로 이어집니다." },
            { icon: ShieldCheck, color: "purple" as const, tag: "다역할 콘솔 · 본인인증 · 통계", t: "AI 매칭 데이팅 플랫폼", d: "사용자·운영자 다역할과 통합 운영자 콘솔, 본인인증 심사·신고처리, 가입자·인증승인율·매칭성공률 통계 대시보드를 웹·앱으로 구축. 회사메일 본인확인·역할별 노출 제어 경험을 5역할 RLS 설계에 활용합니다." },
          ].map((p) => (
            <GlowCard key={p.t} customSize glowColor={p.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-primary/15 text-primary"><p.icon className="h-5 w-5" /></span>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{p.tag}</p>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{p.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{p.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 협업 · 소통 */}
      <Section id="collaboration" eyebrow="Collaboration" title="이렇게 소통하고, 단계마다 확인합니다" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "purple" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "blue" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가는 납품후 2년간 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 무료", t: "서버 호스팅 비용 2년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 2년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 무료", t: "유지관리 비용 2년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 2년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "purple" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "blue" as const, s: "고도화 50% 할인", t: "향후 고도화 필요시 가격대비 50% 낮은 비용으로 개발", d: "기능 고도화가 필요할 때 시장 가격 대비 50% 낮은 비용으로 개발합니다." },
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
          <p>B2B 코칭 프로젝트 관리 · 성과 대시보드 · 신규 구축 제안서</p>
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
