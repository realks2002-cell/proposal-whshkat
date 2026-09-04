import {
  Check, ArrowRight, Layers, Server, Ruler, Shirt,
  BarChart3, Users, Code2, Database, UserCircle,
  Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Ruler, tag: "01 · 소비자 위젯 FE",
    title: "핏 추천 위젯 — 접힘/펼침 · 추천 결과",
    points: [
      "상품 페이지 위에 접힘·펼침으로 뜨는 위젯 (모바일 우선 반응형)",
      "신체정보·기존 옷 기반 추천 사이즈 + 핏 점수 결과 화면",
      "자체 회원가입/로그인 + 카카오 소셜 로그인",
      "제공된 19종 화면 목업·공통 CSS·디자인 기준표에 1:1 정합",
    ],
  },
  {
    icon: Shirt, tag: "02 · 내 옷장 · 마이페이지",
    title: "옷장 관리로 재방문을 만드는 자산화",
    points: [
      "옷장에 옷 추가 — 상품 URL 입력 / 수동 입력 / 상세 입력 3방식",
      "마이페이지에서 내 옷·치수·추천 이력 관리",
      "설정 — 신체정보·단위·계정 관리",
      "쌓인 옷장 데이터가 다음 구매의 추천 근거가 되는 구조",
    ],
  },
  {
    icon: Server, tag: "03 · 백엔드 · 룰 핏스코어 API",
    title: "데이터사전 + 계산식 그대로의 추천 API",
    points: [
      "자체 + 카카오 인증 · 회원/옷장/상품 DB CRUD (REST)",
      "제공된 데이터사전·핏스코어 계산식을 그대로 구현한 추천 API",
      "학습형 ML이 아닌 규칙 기반 — 정확성·재현성을 강점으로",
      "PostgreSQL 스키마 · 서버 검증 · AWS 스테이징 상시 확인",
    ],
  },
  {
    icon: Code2, tag: "04 · 격리형 임베드 · 어드민",
    title: "script 한 줄로 붙는 격리형 위젯 + 최소 어드민",
    points: [
      "외부 쇼핑몰 상품페이지에 script 태그 1줄로 설치",
      "Web Component/iframe 격리로 쇼핑몰 CSS·JS 충돌 차단",
      "cross-origin 안전 통신 · 카페24 우선 호환",
      "운영자 어드민 — 추천요청수·전환율 집계 읽기전용 대시보드",
    ],
  },
];

const FLOW = [
  { step: "①", k: "위젯 노출", v: "상품페이지 script 1줄", icon: Code2, color: "blue" as const },
  { step: "②", k: "사이즈 추천", v: "룰 기반 핏스코어", icon: Ruler, color: "green" as const },
  { step: "③", k: "내 옷장 담기", v: "URL·수동·상세", icon: Shirt, color: "purple" as const },
  { step: "④", k: "마이페이지 재방문", v: "추천 이력 자산화", icon: UserCircle, color: "blue" as const },
  { step: "⑤", k: "어드민 집계", v: "요청수·전환율", icon: BarChart3, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js(React) · shadcn/ui · TailwindCSS · TS" },
  { icon: Server, k: "백엔드 · 인증", v: "Node.js(NestJS/Express) · REST · 자체+카카오 OAuth" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: Code2, k: "임베드", v: "격리형 스크립트 위젯 (Web Component / iframe, 1줄 설치)" },
  { icon: Plug, k: "인프라", v: "AWS (스테이징 · 운영)" },
  { icon: Ruler, k: "핏스코어", v: "제공된 데이터사전 + 계산식 기반 룰 엔진" },
];

const TIMELINE = [
  { w: "W1 · Day 1–7", t: "상세 설계 · 환경 셋업 · 목업 정합", d: "제공된 19화면 목업·공통 CSS·데이터사전·핏스코어 계산식 검토, DB 스키마·API 명세 확정, AWS 스테이징 등 개발 환경 셋업." },
  { w: "W2–3 · Day 8–21", t: "소비자 위젯 프론트엔드", d: "접힘/펼침 위젯·추천 결과 화면·자체+카카오 로그인·마이페이지·설정·모바일 우선 반응형을 19화면 목업에 1:1로 구현." },
  { w: "W4–5 · Day 22–35", t: "백엔드 · 룰 기반 핏스코어 API", d: "인증·회원/옷장 DB CRUD, 데이터사전+계산식 그대로의 핏스코어 추천 API, 옷장 추가(URL/수동/상세) 구현." },
  { w: "W6–7 · Day 36–49", t: "격리형 임베드 스크립트 · 최소 어드민", d: "script 1줄 격리형 위젯(Web Component/iframe)·cross-origin·카페24 호환, 운영자 어드민(추천요청수·전환율 집계 대시보드) 구현." },
  { w: "W8 · Day 50–60", t: "통합 QA · UAT · 스테이징 배포 · 인수인계", d: "크로스브라우저/디바이스 QA·쇼핑몰 호환 점검·고객 UAT·검수·스테이징 배포·원본 소스코드·문서 인계." },
];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률·일정·이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 커밋·완료 항목·체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ShieldCheck, t: "품질·리스크 가시화", d: "지연·리스크를 숨기지 않고 조기에 공유해 함께 대응합니다." },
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
  "상세 설계 — 19화면 목업·데이터사전·계산식 기반 API 명세·DB 스키마 확정",
  "소비자 위젯 FE — 접힘/펼침 · 추천 결과 화면 · 모바일 우선 반응형",
  "자체 회원 + 카카오 소셜 로그인",
  "내 옷장(URL/수동/상세 추가) · 마이페이지 · 설정",
  "백엔드 REST API · 회원/옷장/상품 DB CRUD",
  "룰 기반 핏스코어 추천 API (데이터사전 + 계산식 그대로)",
  "외부 쇼핑몰용 격리형 임베드 스크립트 (script 1줄, 카페24 우선)",
  "최소 어드민 — 운영자 로그인 · 추천요청수·전환율 집계 대시보드",
];

const PORTFOLIO = [
  {
    icon: UserCircle, color: "blue" as const,
    tag: "소셜 로그인 · 마이페이지 · 회원",
    title: "AI 매칭 데이팅 앱",
    d: "카카오 등 소셜 로그인, 사용자별 마이페이지·프로필, 신원 인증을 갖춘 서비스를 웹+Android+iOS로 구축·스토어 출시했습니다. 이 위젯의 자체+카카오 인증·마이페이지·옷장 관리와 같은 결의 회원 시스템 경험입니다.",
    tags: ["카카오 소셜 로그인", "마이페이지", "회원 시스템"],
  },
  {
    icon: BarChart3, color: "green" as const,
    tag: "회원 인증 · 집계 어드민 대시보드",
    title: "행복안심동행 — 돌봄 매칭 플랫폼",
    d: "고객·매니저·관리자 3중 역할 인증과 20여 개 관리자 페이지(통계·정산·서비스 집계 대시보드)를 구축·운영했습니다. 이 프로젝트의 운영자 로그인 + 추천요청수·전환율 집계 어드민과 직접 맞닿습니다.",
    tags: ["회원 인증", "집계 대시보드", "백오피스"],
  },
  {
    icon: Ruler, color: "purple" as const,
    tag: "규칙 기반 계산 엔진 · 프론트 격리",
    title: "ISOMETRIX — 도면 렌더 SaaS",
    d: "서버 없이 프론트엔드에서 도면 좌표를 정밀 변환·렌더링하는 자체 계산 엔진을 구축했습니다. 정해진 규칙·수식을 정확하고 일관되게 구현하는 역량은, 제공된 데이터사전·핏스코어 계산식을 그대로 구현해야 하는 이 위젯과 직결됩니다.",
    tags: ["규칙 기반 계산", "프론트엔드 격리", "정밀 구현"],
  },
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "19화면 목업·데이터사전·계산식을 함께 검토해 범위와 일정을 합의합니다." },
  { n: "2단계", t: "설계 · API 명세 확정", icon: Palette, color: "purple" as const, out: "DB 스키마 · REST API 명세 · 화면 구현 계획", chk: "목업 기준으로 데이터·API 흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "위젯 프론트엔드 개발", icon: Ruler, color: "green" as const, out: "위젯·마이페이지가 동작하는 스테이징 주소", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "백엔드 · 임베드 · 어드민", icon: Code2, color: "blue" as const, out: "핏스코어 API·격리형 임베드·집계 어드민이 붙은 버전", chk: "실제 상품페이지에 붙여 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 배포 · 인계", icon: BadgeCheck, color: "green" as const, out: "스테이징 배포본, 설치 가이드, 소스코드 일체", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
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
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Ruler className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">사이즈·핏 추천 위젯</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">MVP 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 쇼핑몰 연동형 사이즈·핏 추천 위젯 MVP</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            사이즈 실패를 줄이는,<br /><span className="gradient-text">가장 작은 코드 한 줄</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“쇼핑몰 상품 페이지에 script 한 줄로 붙어, 소비자에게 룰 기반 핏 점수·사이즈를 추천하고 ‘내 옷장’으로 재방문을 만드는 임베드 위젯”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">제공된 데이터사전·핏스코어 계산식을 정확·일관되게 구현하고, 남의 쇼핑몰 CSS·JS와 충돌하지 않는 격리형 임베드를 안정적으로 붙이는 것</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "60일" },
              { k: "견적", v: "1,500만원" },
              { k: "스택", v: "Next.js + Node.js" },
              { k: "핵심", v: "격리 임베드 · 룰 핏스코어" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 기능을 <b className="text-ink">4개 모듈</b>로 나눕니다. <span className="text-accent">위젯에서 사이즈를 추천받고 → 내 옷장에 담아 재방문하며, 그 요청이 룰 기반 API로 처리되고 → 어드민에서 요청수·전환율로 집계됩니다. 이 전부를 쇼핑몰과 격리된 script 한 줄로 붙입니다.</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="script 한 줄에서 집계까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">전체 흐름은 <b className="text-ink">① 위젯 노출 → ② 사이즈 추천 → ③ 옷장 담기 → ④ 마이페이지 재방문 → ⑤ 어드민 집계</b> 다섯 단계로 흐릅니다. <span className="text-accent">각 단계의 데이터가 다음 단계로 정확히 이어지도록 설계</span>하는 것이 이 시스템의 뼈대입니다.</p>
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
        <p className="text-base text-muted mb-8 max-w-3xl">제공된 시안과 동일 계열(React/Tailwind)로 구현해 <b className="text-ink">이관이 매끄럽도록</b> 맞춥니다. 임베드는 쇼핑몰과 충돌하지 않는 격리형 스크립트로 붙입니다.</p>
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
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 제공된 19화면 목업·공통 CSS·디자인 기준표에 맞춰 구현합니다.</p>
      </Section>

      {/* 유사 프로젝트 */}
      <Section id="portfolio" eyebrow="Related Work" title="비슷한 결의 프로젝트를 만들어 왔습니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">임베드 위젯과 100% 동일한 제품은 아니지만, 이 프로젝트에서 가장 중요한 <b className="text-ink">카카오 소셜 로그인·마이페이지, 집계 어드민 대시보드, 규칙 기반 계산 엔진의 정확·일관 구현</b> 역량을 실제로 구축·운영한 경험이 있습니다. (임베드 스크립트 자체 사례를 지어내지 않고, 인접 역량으로 정직하게 제시합니다.)</p>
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
        <p className="text-base text-muted mb-8 max-w-3xl">60일 일정을 주 단위로 못박습니다: <b className="text-ink">위젯 프론트엔드 → 백엔드·핏스코어 API → 격리형 임베드·어드민</b> 순으로 쌓고, 스키마·API 명세를 W1에 확정해 후반 재작업을 막습니다. 각 단계 종료 시 스테이징에서 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">‘AI 추천’의 실제</b> — 본 위젯의 추천은 제공된 데이터사전 + 핏스코어 계산식을 정확·일관되게 구현한 <b className="text-ink">규칙 기반(rule-based) 점수</b>입니다. 학습형 ML이 아니며, 계산 결과의 정확성·재현성을 강점으로 삼습니다.</span></li>
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">옷장 ‘URL 입력’ 파싱 범위</b> — 외부 쇼핑몰 상품 URL은 몰마다 구조가 달라, MVP에서는 우선 대상 몰(카페24 등)과 파싱 대상 필드를 W1에 함께 확정합니다. 범위 밖 몰은 수동·상세 입력으로 폴백합니다.</span></li>
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">격리형 임베드 cross-origin·호환</b> — 남의 쇼핑몰 CSS·JS와 충돌하지 않도록 Web Component/iframe 격리로 붙이며, 1차 호환 대상은 카페24를 우선합니다. 범용 임베드 SDK 고도화는 1차 범위 밖입니다.</span></li>
            <li className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><b className="text-ink">19화면 목업 정합성</b> — 제공된 목업·공통 CSS·디자인 기준표를 기준으로 구현하며, 목업 간 상태·데이터 흐름의 빈 곳은 W1에 함께 확정합니다.</span></li>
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

            <ReportCircle label="주별 진행" sub="W1 → W8 누적">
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
          <b className="text-ink">1차 제외(향후 협의):</b> 실시간 챗봇 · 외부 패션몰 상품검색 연동 · 카페24 외 범용 임베드 SDK 고도화 · 어드민 고급 분석.
        </p>
        <p className="mt-3 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">화면 구현물(19화면) · REST API 명세 · DB 스키마 · 격리형 임베드 스크립트 · 원본 소스코드 일체 · 설치/배포 가이드 · 운영 매뉴얼</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "위젯 프론트엔드", v: "5,000,000", n: "접힘/펼침 위젯 · 추천 결과 · 자체+카카오 로그인 · 마이페이지 · 설정 · 모바일 우선 반응형 (19화면)" },
            { k: "백엔드 · 추천 API", v: "5,000,000", n: "자체+카카오 인증 · DB CRUD · 룰 기반 핏스코어 API · 격리형 임베드 스크립트 · 스테이징 배포" },
            { k: "어드민 대시보드", v: "2,000,000", n: "운영자 로그인 · 추천요청수·전환율 집계 읽기전용 대시보드" },
            { k: "배포 · 인수인계", v: "3,000,000", n: "통합 QA · 쇼핑몰 호환 점검 · UAT · 스테이징 배포 · 소스코드·문서 인계" },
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
            <span className="text-base font-bold">총 금액 · 60일</span>
            <span className="text-[18px] font-semibold gradient-text tabular-nums">15,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl">* 우선순위(완성도 &gt; 일정 &gt; 금액)에 맞춰, 저가로 범위를 깎기보다 19화면 목업과 계산식 정합성을 지키는 데 무게를 둔 구성입니다.</p>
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
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 · 하자보수 약속" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. <b className="text-ink font-semibold">하자보수를 포함한</b> 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "하자보수 · 품질 보증", t: "납품 후 하자·품질 이슈 무상 수정", d: "납품 후 발생하는 하자 및 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 하자보수 조건 명시)" },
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
          <p>쇼핑몰 연동형 사이즈·핏 추천 위젯 · MVP 구축 제안서</p>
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
