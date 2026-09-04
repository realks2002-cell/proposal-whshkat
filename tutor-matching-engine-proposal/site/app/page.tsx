import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, MessageSquare, Database,
  CreditCard, Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: ShieldAlert, tag: "01 · 사전 필터링",
    title: "조건 필터링 · 이탈위험 진단",
    points: [
      "거주지·활동지역·강사수준·가능시간대·수용인원 한도로 불가능한 매칭을 사전 제외",
      "이전 사교육 이력·중단 원인을 근거로 이탈위험 유형을 진단",
      "배정 한도를 초과한 강사는 후보에서 자동 제외",
      "\"애초에 안 되는 매칭\"을 먼저 걸러 추천 신뢰도를 확보",
    ],
  },
  {
    icon: BarChart3, tag: "02 · 적합도 스코어링",
    title: "적합도 스코어링 (콘텐츠 기반)",
    points: [
      "지역·중단원인·수준·시간 항목에 학생별 맞춤 가중치를 부여",
      "TF-IDF·코사인 유사도 기반으로 후보를 점수화",
      "각 후보의 항목별 점수와 총점을 함께 산출",
      "\"왜 이 강사인지\"를 설명할 수 있는 투명한 추천",
    ],
  },
  {
    icon: Layers, tag: "03 · 순위 · 배분",
    title: "순위 추천 · 쏠림 완화 배분",
    points: [
      "최종 적합도 기준 1~5순위 추천 리스트 생성",
      "피크 시즌 특정 강사 쏠림을 막는 재랭킹(수용 한도·최근 배정량 반영)",
      "콜드스타트(신규 학생)도 메타데이터로 대응",
      "실제 배정 가능성까지 반영한 실용적 순위",
    ],
  },
  {
    icon: Database, tag: "04 · API · 이력 DB",
    title: "추천 API · 매칭 이력 DB",
    points: [
      "학생 파라미터 요청 시 순위 리스트를 JSON으로 반환하는 API",
      "수락·거절·중단 사유를 적재하는 API",
      "가중치·순위·수락여부·지속기간·성과까지 정형으로 적재하는 스키마",
      "향후 딥러닝 학습에 바로 쓰도록 설계된 데이터 구조",
    ],
  },
];

const FLOW = [
  { step: "①", k: "학생 파라미터 수신", v: "전처리된 학생 데이터 입력", icon: Layers, color: "blue" as const },
  { step: "②", k: "조건 필터링", v: "제약 불충족 강사 제외", icon: ShieldAlert, color: "green" as const },
  { step: "③", k: "적합도 스코어링", v: "가중치 기반 점수화", icon: BarChart3, color: "purple" as const },
  { step: "④", k: "순위 산출 · 배분", v: "1~5순위 + 쏠림 완화", icon: Boxes, color: "blue" as const },
  { step: "⑤", k: "결과 반환 · 이력 적재", v: "추천 JSON 반환 + 이력 DB", icon: Database, color: "green" as const },
];

const STACK = [
  { icon: Server, k: "추천 엔진", v: "Python (FastAPI)" },
  { icon: BarChart3, k: "데이터 · 수치 처리", v: "pandas · scikit-learn (TF-IDF·코사인 유사도)" },
  { icon: Database, k: "데이터베이스", v: "MS-SQL / MariaDB (SQLAlchemy 연동)" },
  { icon: Plug, k: "API · 명세", v: "REST(JSON) + OpenAPI 자동 명세" },
  { icon: ClipboardList, k: "매칭 이력 적재", v: "정형 스키마 (딥러닝 고도화 대비)" },
  { icon: Boxes, k: "추천 방식", v: "콘텐츠 기반 (해석 가능·콜드스타트 강함)" },
];

const TIMELINE = [
  { w: "W1 · Day 1–10", t: "킥오프 · 요구사항 · 데이터 분석", d: "요구사항 확정 · 기존 데이터 스키마 분석 · 매칭 규칙과 가중치 기준 정의" },
  { w: "W2–3 · Day 11–25", t: "알고리즘 설계 · 필터링 엔진", d: "추천 알고리즘 설계 + 매칭 이력 DB 구조(ERD) 확정 · 조건 필터링·이탈위험 진단 엔진 개발" },
  { w: "W4–5 · Day 26–40", t: "스코어링 · 순위 · 배분", d: "적합도 스코어링 엔진 + 1~5순위 산출 + 쏠림 완화 배분 로직 개발" },
  { w: "W6–7 · Day 41–52", t: "추천 API · 이력 적재 API", d: "추천 결과 반환 API + 이력 적재 API + OpenAPI 명세 · 내부 운영 페이지 연동 테스트" },
  { w: "W8 · Day 53–60", t: "통합 점검 · 검증 · 인계", d: "통합 점검 · 부하/정확도 검증 · UAT · 소스코드·설계서·적재쿼리 인계" },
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
  "요구사항 정의 · 기존 데이터 스키마 분석",
  "추천 알고리즘 설계 (필터링 + 콘텐츠 기반 스코어링)",
  "이탈위험 진단 로직",
  "1~5순위 추천 + 쏠림 완화 배분 로직",
  "추천 결과 반환 API + 수락/거절/중단 적재 API (JSON · OpenAPI 명세)",
  "매칭 이력 DB 구조 설계 + 정형 적재 쿼리 스크립트",
  "통합 QA · UAT · 원본 소스코드 일체",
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
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">매칭 추천 시스템</span>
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
          <Eyebrow>Wishket Proposal · 강사-학생 1:1 지능형 매칭 추천 시스템</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            감(感)이 아니라 데이터로 ·<br /><span className="gradient-text">강사-학생 배정을 추천 엔진으로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“사람이 수작업으로 하던 강사-학생 배정을, 데이터 기반 콘텐츠 추천 엔진으로 전환하는 알고리즘·API 구축”</b>으로 이해했습니다.
            진짜 관건은 화면이 아니라, <b className="text-ink font-semibold">불가능한 매칭을 걸러내는 정확한 필터링과, “왜 이 강사인지”를 설명할 수 있는 투명한 스코어링·순위 로직</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "60일" },
              { k: "견적", v: "1,500만원" },
              { k: "스택", v: "Python · FastAPI" },
              { k: "핵심", v: "콘텐츠 기반 추천 엔진" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/demo" className="inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">추천 엔진 데모 체험하기 <ArrowRight className="h-4 w-4" /></a>
            <a href="#features" className="inline-flex items-center gap-1.5 rounded-[5px] border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-soft transition-colors">기능 살펴보기</a>
          </div>
        </div>
      </section>

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">추천 엔진을 <b className="text-ink">4개 모듈</b>로 나누어, 학생 파라미터 입력부터 순위 반환·이력 적재까지 하나의 데이터 흐름으로 연결합니다. <span className="text-accent">필터링 → 스코어링 → 순위 배분 → API·이력 DB</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="파라미터 입력부터 추천 반환까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">추천 처리는 <b className="text-ink">단계 ① → ② → ③ → ④ → ⑤</b> 다섯 단계로 흐릅니다. <span className="text-accent">학생 파라미터 수신 → 조건 필터링 → 적합도 스코어링 → 순위·배분 → 결과 반환·이력 적재.</span> 각 단계의 결과가 다음 단계로 정확히 이어지도록 설계하는 것이 이 엔진의 뼈대입니다.</p>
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
      <Section id="stack" eyebrow="Stack & Output" title="기술 스택 & 추천 결과·API 응답 예시" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">왜 이 조합인가 — <b className="text-ink">Python은 추천·데이터 처리의 표준 생태계</b>이고, 제공되는 MS-SQL/MariaDB에 그대로 연동합니다. 초기에는 해석 가능한 콘텐츠 기반 모델로 안정성을 확보하고, 정형 이력 스키마로 향후 딥러닝 고도화를 자연스럽게 연결합니다.</p>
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
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <p className="text-sm text-muted flex-1">* 추천 결과·API 응답 예시입니다. 본 과업은 순수 백엔드(추천 알고리즘·DB 스키마·API)로, 프론트엔드 화면은 계약 범위에 포함되지 않습니다.</p>
          <a href="/demo" className="inline-flex shrink-0 items-center gap-1.5 rounded-[5px] bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">추천 엔진 데모 체험하기 <ArrowRight className="h-4 w-4" /></a>
        </div>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">60일 5단계. <b className="text-ink">기존 데이터 스키마 분석과 매칭 규칙 정의를 가장 앞단(W1)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과(엔진·API)를 직접 확인하실 수 있게 합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 기존 데이터의 품질·스키마 확정이 지연될 수 있는 요인이 있으면, W1(요구사항·데이터 분석)에 버퍼를 포함해 안정적으로 진행합니다.</p>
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
        <div className="mt-4 rounded-[5px] border border-line bg-bg p-4 max-w-3xl">
          <p className="flex items-center gap-2 text-sm font-bold text-ink"><ShieldAlert className="h-4 w-4 text-accent" /> 본 계약 범위 밖 (클라이언트 수행 또는 후속 사업)</p>
          <p className="mt-2 text-sm text-muted leading-relaxed">프론트엔드/UI 화면 · 원천 데이터 전처리 · 내부 운영 페이지 · 딥러닝 고도화는 본 계약 범위에 포함되지 않습니다. 단, 이력 데이터 스키마는 향후 딥러닝 고도화를 대비해 설계합니다.</p>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">추천 알고리즘·API 소스코드 · API 명세서 · DB 구조 설계서 · 적재 쿼리 스크립트</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "요구사항 확정 · 데이터 스키마 분석 · 매칭 규칙 정의 (W1)", v: "2,000,000", n: "기존 데이터 분석 · 매칭 규칙과 가중치 기준 정의" },
            { k: "조건 필터링 · 이탈위험 진단 엔진", v: "3,000,000", n: "제약 기반 사전 필터링 · 이탈위험 유형 진단" },
            { k: "적합도 스코어링 · 순위 산출 · 쏠림 완화 배분", v: "4,500,000", n: "콘텐츠 기반 점수화 · 1~5순위 · 재랭킹 배분" },
            { k: "추천 API · 이력 적재 API · OpenAPI 명세", v: "3,500,000", n: "추천 결과 반환 API · 수락/거절/중단 적재 API" },
            { k: "매칭 이력 DB 설계 · 통합 QA · UAT · 인계", v: "2,000,000", n: "정형 적재 스키마 설계 · 정확도 검증 · 소스코드 인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">15,000,000원</span>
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
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가는 납품후 1년간 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 무료", t: "서버 호스팅 비용 1년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 1년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 무료", t: "유지관리 비용 1년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 1년간 무료로 제공합니다." },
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
          <p>강사-학생 1:1 지능형 매칭 추천 시스템 · 구축 제안서</p>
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
