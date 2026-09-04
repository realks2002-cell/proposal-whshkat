import {
  Check, ArrowRight, Layers, Smartphone, Server, Plug,
  Boxes, Grid3x3, Users, MessageSquare, WifiOff,
  Volume2, Hand, Bell, ShieldAlert,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, Accessibility,
  Sparkles,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Grid3x3, tag: "01 · 소통 보드",
    title: "그림 아이콘 소통 보드",
    points: [
      "감정·음식·활동·장소·사람 등 카테고리별 단어 네비게이션",
      "큰 아이콘 타일을 눌러 즉시 문장 조각으로 담기",
      "카테고리 안↔밖 이동이 직관적인 트리 구조",
      "그림(심볼)+글자 병기로 글을 몰라도 사용 가능",
    ],
  },
  {
    icon: Volume2, tag: "02 · 문장 완성 · 발화",
    title: "문장 완성 → 기기 내장 한국어 TTS 발화",
    points: [
      "선택한 아이콘이 상단 문장바에 순서대로 조합",
      "‘말하기’ 한 번으로 기기 내장 한국어 음성이 대신 발화",
      "발화 속도·음성 조절, 한 단어 지우기·전체 지우기",
      "네트워크 없이 기기 안에서 즉시 소리 재생 (오프라인)",
    ],
  },
  {
    icon: Users, tag: "03 · 보호자 프리셋",
    title: "보호자 프리셋 & 힌트",
    points: [
      "보호자가 자주 쓰는 문장을 미리 등록",
      "등록한 문장이 보드 상단에 힌트로 노출되어 빠른 선택",
      "상황·사람별로 문장 묶음을 정리",
      "사용자는 복잡한 조합 없이 한 번에 필요한 말 전달",
    ],
  },
  {
    icon: Accessibility, tag: "04 · 접근성 · 오프라인",
    title: "접근성 설계 · 오프라인 로컬 처리",
    points: [
      "큰 터치 타깃 · 고대비 · 카테고리 색상 코딩으로 오조작 최소화",
      "모든 데이터 기기 로컬 저장 — 인터넷 없이 완전 동작",
      "폰·태블릿 반응형 (태블릿은 더 큰 보드로 자동 확장)",
      "Android · iOS 어디서나 동일한 사용 경험",
    ],
  },
];

const FLOW = [
  { step: "①", k: "카테고리 선택", v: "감정·음식·활동…", icon: Grid3x3, color: "blue" as const },
  { step: "②", k: "그림 아이콘 탭", v: "필요한 단어 선택", icon: Hand, color: "green" as const },
  { step: "③", k: "문장 완성", v: "문장바에 자동 조합", icon: MessageSquare, color: "purple" as const },
  { step: "④", k: "소리내어 발화", v: "기기 내장 한국어 TTS", icon: Volume2, color: "blue" as const },
  { step: "⑤", k: "프리셋 저장·재사용", v: "자주 쓰는 문장 힌트", icon: Sparkles, color: "green" as const },
];

const STACK = [
  { icon: Smartphone, k: "크로스플랫폼", v: "React Native (Expo) · 단일 코드 Android+iOS" },
  { icon: Volume2, k: "음성 합성(TTS)", v: "기기 내장 한국어 TTS · expo-speech" },
  { icon: WifiOff, k: "로컬 저장 · 오프라인", v: "SQLite / AsyncStorage" },
  { icon: Grid3x3, k: "심볼 · 아이콘 체계", v: "C-board 오픈소스 참고 + 오픈심볼셋" },
  { icon: Layers, k: "반응형", v: "폰 · 태블릿 자동 대응 레이아웃" },
  { icon: Accessibility, k: "접근성", v: "큰 터치타깃 · 고대비 · 색상 코딩" },
];

const TIMELINE = [
  { w: "W1–2 · Day 1–14", t: "기획 · 화면 설계 · 디자인 시안", d: "전체 화면 흐름 · 아이콘/카테고리 체계 · 문장바 UX 설계 → 디자인 원본(Figma) 시안 확정. (공고 ‘2주 기획·디자인’ 반영)" },
  { w: "W3 · Day 15–21", t: "핵심 — 소통 보드 · 문장 조합", d: "카테고리 네비게이션 · 아이콘 그리드 · 문장바 조합/삭제 등 핵심 소통 화면 구현." },
  { w: "W4 · Day 22–28", t: "핵심 — 한국어 TTS 발화", d: "기기 내장 한국어 TTS 연동 · 발화 속도/음성 조절 · 오프라인 재생 안정화." },
  { w: "W5 · Day 29–35", t: "보호자 프리셋 · 오프라인 저장 · 태블릿", d: "프리셋 등록/힌트 노출 · 로컬 저장(SQLite) · 폰/태블릿 반응형 · 접근성 마감." },
  { w: "W6 · Day 36–45", t: "통합 QA · 접근성 점검 · 스토어 등록 · 검수 · 핸드오버", d: "실기기 통합 QA · 접근성/오조작 점검 · Android·iOS 스토어 등록 · 고객 검수 · 소스코드·디자인 원본 인계." },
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
  "상세 기획 — 전체 화면 설계 + 아이콘/카테고리 체계 (기획 문서)",
  "UI/UX 디자인 — 주요 화면 시안 (디자인 원본 Figma)",
  "그림 아이콘 소통 보드 — 카테고리별 단어 네비게이션",
  "아이콘 선택 → 문장 완성 → 기기 내장 한국어 TTS 발화",
  "보호자 프리셋 등록 · 힌트 노출",
  "오프라인 로컬 처리(SQLite/AsyncStorage) · 폰/태블릿 반응형",
  "접근성 — 큰 터치타깃 · 고대비 · 색상 코딩",
  "Android + iOS 크로스플랫폼 빌드 · 원본 소스코드 일체",
];

const PORTFOLIO = [
  {
    icon: Smartphone, color: "blue" as const,
    tag: "크로스플랫폼 앱 · 스토어 출시",
    title: "AI 매칭 데이팅 앱",
    d: "웹 + Android + iOS를 하나의 흐름으로 구축하고 App Store · Google Play에 실제 출시했습니다. 신원 인증·실시간 채팅·PG 결제까지 포함한 크로스플랫폼 앱 전 과정 경험.",
    tags: ["웹+Android+iOS", "스토어 등록·심사", "실시간 처리"],
  },
  {
    icon: WifiOff, color: "green" as const,
    tag: "스토어 운영 · 오프라인 처리",
    title: "휴멘드 HR — 인력관리 앱+웹",
    d: "근로자용 앱과 관리자 웹을 하이브리드로 구축해 Google Play·App Store에서 프로덕션 운영 중. 네트워크가 불안정한 현장에서도 동작하는 로컬 처리·백그라운드 안정화 경험.",
    tags: ["프로덕션 운영", "오프라인 대응", "앱+웹"],
  },
  {
    icon: Layers, color: "purple" as const,
    tag: "기기 내 로컬 처리 · 반응형",
    title: "ISOMETRIX — 도면 렌더 앱",
    d: "서버 없이 기기 안에서 좌표 변환·렌더링을 처리하는 자체 엔진을 만들고, 터치 제스처·반응형 UI로 폰/태블릿을 모두 대응한 크로스플랫폼 앱.",
    tags: ["로컬 처리", "터치 UI", "폰/태블릿"],
  },
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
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

export default function Home() {
  return (
    <main className="min-h-screen lg:pl-60">
      <ProposalSidebar />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><MessageSquare className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">AAC 소통앱</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">앱 MVP 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · AAC 보완대체의사소통 앱 MVP</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            말하고 싶은 순간,<br /><span className="gradient-text">화면이 목소리가 됩니다</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“그림 아이콘을 눌러 문장을 만들고, 기기가 한국어로 대신 말해주는 소통 앱”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">말이 어려운 분도 몇 번의 터치로 정확히 원하는 말을 만들어 발화하게 하는 접근성과, 인터넷 없이도 즉시 동작하는 오프라인 안정성</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "45일" },
              { k: "견적", v: "800만원" },
              { k: "스택", v: "React Native(Expo)" },
              { k: "핵심", v: "오프라인 · 접근성" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 기능을 <b className="text-ink">4개 모듈</b>로 나눕니다. <span className="text-accent">보드에서 아이콘을 고르면 → 문장이 되고 → 소리가 되며, 보호자가 미리 준비한 문장이 사용을 돕고, 이 모든 과정이 인터넷 없이 기기 안에서 이뤄집니다.</span></p>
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

      {/* 흐름 + 핵심 설계 */}
      <Section id="flow" eyebrow="End-to-End Flow" title="아이콘 하나에서 목소리까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">사용자가 겪는 소통은 <b className="text-ink">① 카테고리 선택 → ② 아이콘 탭 → ③ 문장 완성 → ④ 발화 → ⑤ 프리셋 재사용</b> 다섯 단계로 흐릅니다. <span className="text-accent">터치 수를 줄이고 오조작을 막는 것</span>이 이 앱의 뼈대입니다.</p>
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
          <AppScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 실제 아이콘 심볼과 세부 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 유사 프로젝트 */}
      <Section id="portfolio" eyebrow="Related Work" title="비슷한 결의 프로젝트를 만들어 왔습니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">AAC와 직접 동일한 제품은 아니지만, 이 앱에서 가장 중요한 <b className="text-ink">크로스플랫폼 앱 · 스토어 출시 · 오프라인 로컬 처리 · 폰/태블릿 반응형</b> 역량을 실제로 구축·운영한 경험이 있습니다.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {PORTFOLIO.map((p) => (
            <GlowCard key={p.title} customSize glowColor={p.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><p.icon className="h-6 w-6" /></span>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{p.tag}</p>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{p.d}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-soft px-2.5 py-1 text-[12px] font-semibold text-muted">{t}</span>
                  ))}
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고 일정(2주 기획·디자인 / 4주 핵심 / 6주 완료, 45일 내 오픈)에 맞춘 5단계. <b className="text-ink">아이콘·카테고리 체계와 디자인을 W2까지 확정해 스코프를 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 실기기에서 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <div className="mt-8 rounded-[5px] border border-line bg-surface p-6 max-w-3xl">
          <p className="flex items-center gap-2 text-base font-bold text-ink"><Bell className="h-4 w-4 text-accent" /> 짚어둘 리스크 · 가정 (미리 솔직하게)</p>
          <ul className="mt-4 space-y-2.5 text-base text-muted leading-relaxed">
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">스토어 등록 계정·심사</b> — iOS는 Apple Developer(연 $99), Android는 Google Play 개발자 계정이 필요하며 계정은 고객사 명의를 권장합니다. 심사 반려 가능성에 대비해 W6에 대응 버퍼를 포함합니다.</span></li>
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">C-board(웹 기반) 참고</b> — 오픈소스 C-board는 UX·아이콘 체계 참고용이며, 본 앱은 네이티브(React Native)로 새로 구현합니다.</span></li>
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">기획·디자인 확정 시점</b> — 45일 일정을 지키기 위해 아이콘·카테고리·화면 구성을 W2까지 확정합니다. 확정 이후 대규모 범위 변경은 별도 협의 대상입니다.</span></li>
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">TTS 음성 품질</b> — 기기 내장 한국어 TTS를 사용해 오프라인·무비용으로 동작합니다. 음성 톤은 OS 제공 음성 범위 내에서 선택합니다.</span></li>
          </ul>
        </div>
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
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">기획 문서(화면 설계서) · 디자인 원본(Figma) · 원본 소스코드 일체(Android+iOS) · 빌드/배포 가이드</b>. (공고 산출물 기준: 기획 문서 · 디자인 원본 · 소스코드)
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 화면 설계 · 디자인 시안 (W1–2)", v: "2,000,000", n: "전체 화면 흐름 · 아이콘/카테고리 체계 · 디자인 원본(Figma)" },
            { k: "소통 보드 · 아이콘 그리드 · 문장 조합", v: "2,000,000", n: "카테고리 네비게이션 · 문장바 조합/삭제 등 핵심 소통 화면" },
            { k: "한국어 TTS 발화 · 카테고리 네비게이션", v: "1,500,000", n: "기기 내장 TTS 연동 · 속도/음성 조절 · 오프라인 재생" },
            { k: "보호자 프리셋 · 힌트 · 오프라인 저장", v: "1,300,000", n: "프리셋 등록/힌트 노출 · SQLite 로컬 저장" },
            { k: "태블릿 반응형 · 접근성 · 통합 QA · 스토어 등록 · 검수", v: "1,200,000", n: "폰/태블릿 반응형 · 접근성 점검 · Android·iOS 등록 · 검수·핸드오버" },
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
            <span className="text-base font-bold">총 금액 · 45일</span>
            <span className="text-[18px] font-semibold gradient-text tabular-nums">8,000,000원</span>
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
          <p>AAC 보완대체의사소통 앱 · MVP 구축 제안서</p>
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
