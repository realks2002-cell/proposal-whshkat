import {
  Check, ArrowRight, Layers, Server, Database, Plug,
  Boxes, Users, CreditCard, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  BookOpen, Music2, KeyRound, Smartphone, Bookmark, Sparkles,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { WebbookScreens } from "@/components/webbook-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: KeyRound, tag: "01 · Auth & MyPage",
    title: "카카오 로그인 · 마이페이지",
    points: [
      "카카오 간편 로그인 — 별도 회원가입 없이 3초 진입",
      "마이페이지에서 결제 내역·보유 이용권을 한 화면에 조회",
      "감상 중 밑줄 그은 문장을 저장하고 다시 모아 보기",
      "회원 정보·연동 상태·알림 설정 관리",
    ],
  },
  {
    icon: BookOpen, tag: "02 · Works & Episodes",
    title: "작품 · 회차 · 이어보기",
    points: [
      "작품 소개(표지·작가·소개글·태그)와 회차 목록 제공",
      "무료 회차 / 유료 회차를 명확히 구분해 노출",
      "블록 ID 기준으로 마지막 읽은 위치를 정확히 기억",
      "'이어보기' 한 번으로 멈춘 문장까지 그대로 복귀",
    ],
  },
  {
    icon: CreditCard, tag: "03 · Payment & Access",
    title: "포트원 결제 · 열람권한 즉시 부여",
    points: [
      "포트원(PortOne)·토스페이먼츠 단건 결제 연동",
      "결제 완료 → 해당 회차 열람 권한 즉시 자동 부여",
      "결제·권한 상태를 서버에서 검증해 무단 열람 차단",
      "결제 실패·취소·환불 흐름까지 안전하게 처리",
    ],
  },
  {
    icon: Sparkles, tag: "04 · Interactive Viewer",
    title: "인터랙티브 웹북 뷰어 (차별화)",
    points: [
      "클라이언트 제공 JSON 스키마를 파싱해 텍스트+삽화 자동 배치",
      "스크롤 위치(블록)에 따라 장면별 BGM을 자연스럽게 재생",
      "감상 흐름에 맞춰 UI 포인트 컬러를 실시간 동기화",
      "IntersectionObserver + Web Audio API 기반의 부드러운 전환",
    ],
  },
  {
    icon: LayoutDashboard, tag: "05 · Admin",
    title: "관리자 콘솔",
    points: [
      "가입자 목록·활동 상태 조회 및 검색",
      "결제 내역 확인과 정산 근거 데이터 열람",
      "회차 열람 권한 수동 부여·회수(예외 대응)",
      "작품·회차·콘텐츠 데이터 관리",
    ],
  },
  {
    icon: Smartphone, tag: "06 · PWA Mobile",
    title: "PWA · 모바일 최적화",
    points: [
      "홈 화면에 앱처럼 추가(PWA) — 설치 없이 즉시 실행",
      "20~30대 여성 독자를 위한 모던·미니멀 모바일 UI",
      "Service Worker 캐시로 재방문 로딩을 빠르게",
      "세로 스크롤 감상에 최적화된 반응형 레이아웃",
    ],
  },
];

const FLOW = [
  { step: "①", k: "카카오 로그인", v: "간편 로그인으로 즉시 진입", icon: KeyRound, color: "blue" as const },
  { step: "②", k: "작품 · 회차 선택", v: "무료/유료 회차 확인", icon: BookOpen, color: "green" as const },
  { step: "③", k: "결제 · 권한 부여", v: "포트원 결제 → 즉시 열람", icon: CreditCard, color: "purple" as const },
  { step: "④", k: "인터랙티브 감상", v: "삽화·BGM·컬러 동기화", icon: Sparkles, color: "blue" as const },
  { step: "⑤", k: "이어보기 · 밑줄", v: "위치 저장 · 문장 보관", icon: Bookmark, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js (App Router) · React · PWA" },
  { icon: Server, k: "백엔드 · 인증", v: "Supabase · 카카오 로그인" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL (작품·회차·권한·밑줄)" },
  { icon: Music2, k: "뷰어 엔진", v: "IntersectionObserver · Web Audio API" },
  { icon: CreditCard, k: "결제", v: "포트원(PortOne) · 토스페이먼츠" },
  { icon: Smartphone, k: "배포 · PWA", v: "Vercel · Service Worker" },
];

const TIMELINE = [
  { w: "W1–2 · Day 1–14", t: "상세 기획 · 스키마 설계 · 디자인 시안", d: "전체 화면 기획 · 웹북 JSON 스키마/DB 설계 · 모바일 우선 디자인 시안 확정" },
  { w: "W3–5 · Day 15–35", t: "1차(핵심) — 인증 · 작품/회차 · 이어보기", d: "카카오 로그인 · 마이페이지 · 작품/회차(무료·유료 분리) · 블록 ID 이어보기" },
  { w: "W6–8 · Day 36–56", t: "인터랙티브 웹북 뷰어", d: "JSON 파싱 · 삽화 배치 · 스크롤 동기화 BGM · 포인트 컬러 실시간 연동" },
  { w: "W9–10 · Day 57–70", t: "결제 · 권한 부여 · 관리자", d: "포트원/토스 단건결제 → 열람권한 즉시 부여 · 관리자 콘솔(가입자·결제·권한)" },
  { w: "W11–13 · Day 71–90", t: "PWA · 반응형 · 통합 QA · UAT · 배포", d: "PWA 최적화 · 통합 QA · 보안 점검 · 고객 UAT·검수 · 배포·핸드오버 (10/24 오픈)" },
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
  "상세 기획 — 전체 화면 설계 + 웹북 JSON 스키마 · DB 스키마",
  "UI/UX 디자인 — 모바일 우선 주요 화면 시안",
  "카카오 로그인 · 마이페이지(결제내역·이용권·밑줄 저장조회)",
  "작품 소개 · 회차 목록(무료/유료 분리) · 블록 ID 이어보기",
  "포트원/토스 단건결제 → 회차 열람권한 즉시 부여",
  "인터랙티브 웹북 뷰어(JSON 파싱·삽화 배치·BGM·포인트컬러 동기화)",
  "관리자 콘솔(가입자·결제내역·권한 수동관리)",
  "PWA 모바일 최적화 · 백엔드 · DB · 보안 · 배포 · 원본 소스코드 일체",
];

const SCOPE_OUT = [
  "웹소설 원고 · 삽화 · BGM 등 콘텐츠 제작 (고객 제공)",
  "앱스토어/플레이스토어 네이티브 앱 등록 (PWA로 제공)",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "만들 범위와 일정을 함께 검토하고 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "모바일 우선 주요 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "인증·작품/회차·이어보기가 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "뷰어 · 결제 · 연동 개발", icon: Plug, color: "blue" as const, out: "웹북 뷰어와 포트원 결제가 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 콘텐츠로 직접 감상해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 환경 배포본, 관리자 매뉴얼", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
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

export default function Home() {
  return (
    <main className="min-h-screen lg:pl-60">
      <ProposalSidebar />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><BookOpen className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">웹북 플랫폼</span>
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
          <Eyebrow>Wishket Proposal · 인터랙티브 웹소설 웹북 플랫폼</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            읽는 순간, 장면이 살아납니다 ·<br /><span className="gradient-text">텍스트·삽화·음악이 하나로 흐르는 감상</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“웹소설을 단순히 읽는 것이 아니라, 삽화와 음악이 함께 흐르는 하나의 장면으로 감상하게 하는 것”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">클라이언트가 제공하는 JSON 콘텐츠를 뷰어가 정확히 해석해 삽화·BGM·포인트컬러를 스크롤에 매끄럽게 동기화하는 것</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "90일" },
              { k: "견적", v: "1,000만원" },
              { k: "최종 오픈", v: "2026.10.24" },
              { k: "핵심", v: "인터랙티브 웹북 뷰어" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <Check className="h-4 w-4 text-accent" /> 예산 상한(1,500만원) 대비 <b className="text-ink font-semibold">여유 있게 예산 내 구현</b>하도록 범위를 설계했습니다.
          </p>
        </div>
      </section>

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">감상 경험을 <b className="text-ink">6개 영역</b>으로 나누어 하나의 흐름으로 연결합니다. <span className="text-accent">인증부터 결제·감상·이어보기까지, 독자가 멈추지 않고 몰입하도록 설계합니다.</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="로그인부터 이어보기까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">독자 경험은 <b className="text-ink">단계 ① → ② → ③ → ④ → ⑤</b> 다섯 단계로 흐릅니다. <span className="text-accent">결제 즉시 열람이 열리고, 멈춘 위치와 밑줄이 정확히 이어집니다.</span> 각 단계의 상태가 다음 단계로 정확히 이어지도록 설계하는 것이 이 시스템의 뼈대입니다.</p>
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

        <div className="mt-12">
          <WebbookScreens />
        </div>
        <p className="mt-8 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl"><b className="text-ink">2026.10.24 오픈</b>을 기준으로 역산한 90일 5단계. <b className="text-ink">JSON/데이터 스키마 설계를 가장 앞단(W1–2)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 콘텐츠(원고·삽화·BGM)와 JSON 스키마가 확정되기 전이라도, <b className="text-ink font-semibold">스키마 종속을 최소화한 뷰어 설계</b>로 병렬 진행합니다. 스키마 확정 시 매핑만 조정하면 되도록 어댑터 계층을 둡니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">계약 후가 더 중요합니다. 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드리고, 매주 정기 보고로 <b className="text-ink font-semibold">“지금 어디까지 됐는지”</b>를 항상 확인하실 수 있게 합니다.</p>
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

            <ReportCircle label="주별 진행" sub="W1 → W6 누적">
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
        <div className="mt-4 rounded-[5px] border border-line bg-bg p-6">
          <p className="mb-3 flex items-center gap-2 text-base font-bold text-ink"><ShieldAlert className="h-4 w-4 text-muted" /> 제외 범위 (별도 협의)</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
            {SCOPE_OUT.map((s) => <li key={s} className="text-sm text-muted leading-relaxed">· {s}</li>)}
          </ul>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">화면 설계서 · 디자인 원본 · 원본 소스코드 일체 · 관리자 매뉴얼</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 설계 · JSON/DB 스키마 · 디자인 시안 (W1–2)", v: "1,800,000", n: "전체 화면 기획 · 데이터 모델 설계 · 모바일 우선 시안" },
            { k: "1차(핵심) — 인증 · 작품/회차 · 이어보기", v: "2,200,000", n: "카카오 로그인 · 마이페이지 · 회차(무료/유료) · 블록 ID 이어보기" },
            { k: "인터랙티브 웹북 뷰어", v: "2,600,000", n: "JSON 파싱 · 삽화 배치 · 스크롤 동기화 BGM · 포인트컬러" },
            { k: "결제 · 권한 부여 · 관리자 콘솔", v: "2,000,000", n: "포트원/토스 단건결제 → 즉시 권한 · 가입자·결제·권한 관리" },
            { k: "PWA · 반응형 · 보안 · 통합 QA · UAT · 배포", v: "1,400,000", n: "PWA 최적화 · 통합 QA · 검수 · 배포·핸드오버" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">10,000,000원</span>
          </div>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Check className="h-4 w-4 text-accent" /> 예산 상한 1,500만원 대비 <b className="text-ink font-semibold">500만원 여유</b>를 두어, 안정적으로 예산 내 구현합니다.</p>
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
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가는 납품후 2년간 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 무료", t: "서버 호스팅 비용 2년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 2년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 무료", t: "유지관리 비용 2년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 2년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "green" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "purple" as const, s: "고도화 50% 할인", t: "향후 고도화 필요시 가격대비 50% 낮은 비용으로 개발", d: "기능 고도화가 필요할 때 시장 가격 대비 50% 낮은 비용으로 개발합니다." },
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
          <p>인터랙티브 웹소설 웹북 플랫폼 · 신규 구축 제안서</p>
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
