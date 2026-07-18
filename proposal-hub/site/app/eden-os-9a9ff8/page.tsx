import {
  Check, ArrowRight, Layers, Server,
  Boxes, Users, Database,
  Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  BarChart3, PlayCircle, Sparkles, Clock,
  DollarSign, Calculator, Scissors, Factory, Truck,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { EdenScreens } from "@/components/screens/eden-os";
import { ProposalSidebar } from "@/components/proposal-sidebar";

export const metadata = { title: "철강 제조·유통 통합 운영 시스템(EDEN OS) 구축 제안서", description: "수주 전 예상이익 분석부터 발주·생산·품질(QMS)·출하·수금·최종 손익까지 하나로 잇는 철강 전용 운영체계. BH Cutting Plan 절단 최적화·실시간 환율 연동·경영 대시보드. Next.js+FastAPI(Python)+PostgreSQL 신규 구축 제안서." };

const FEATURES = [
  {
    icon: DollarSign, tag: "01 · FX & Costing",
    title: "실시간 환율 연동 · 견적 원가 자동산출",
    points: [
      "엔화·달러·호주달러 시세를 견적·미수금·손익에 자동 환산·반영",
      "표준 제조원가 + 간접비 + 원자재 룰 엔진으로 예상 총원가·이익률 즉시 계산",
      "수주 확정 전에 프로젝트별 예상이익을 숫자로 먼저 확인",
      "환율 변동에 따른 손익 영향을 프로젝트 단위로 추적",
    ],
  },
  {
    icon: Scissors, tag: "02 · BH Cutting Plan",
    title: "절단 최적화(네스팅) · 제강사 최적 구매안",
    points: [
      "구매 가능한 원자재 길이 기준으로 부재를 최적 배열해 스크랩 최소화",
      "경우의 수를 계산해 수율을 극대화하는 최적 절단안 도출",
      "제강사별 단가·운임을 비교해 최적 구매안을 추천",
      "산출된 소요 원자재로 발주서를 자동 생성",
    ],
  },
  {
    icon: Factory, tag: "03 · Production & QMS",
    title: "생산·작업지시 · 품질관리(QMS)",
    points: [
      "수주 확정 기반 작업지시서·생산일정/상태 관리, MCS 연계",
      "시험성적서(국내/일본/호주)를 규격에 맞춰 자동화",
      "불량률 분석·사진대지·클레임·검교정 관리",
      "품질 데이터를 프로젝트·부재 단위로 이력화",
    ],
  },
  {
    icon: Truck, tag: "04 · Shipping & Cash",
    title: "출하·유통 · 자금·경영 대시보드",
    points: [
      "출하계획/송장, 유통 매입/매출·거래명세서·이익률 자동 계산",
      "기성청구·미수금(환율반영)을 프로젝트 단위로 관리",
      "프로젝트별 최종 손익분석 — 예상이익 대비 실적 비교",
      "대표이사 전용 실시간 경영 대시보드(KPI·차트)",
    ],
  },
  {
    icon: Boxes, tag: "05 · Extensible Architecture",
    title: "확장 아키텍처 (연동·고도화 대비 설계)",
    points: [
      "더존 ERP·전자세금계산서 연동이 붙을 자리를 데이터 스키마에 미리 반영",
      "MCS(생산관리)·외부 환율 API를 어댑터 모듈로 뒤에 끼우도록 경계 분리",
      "품질·손익 데이터를 표준 저장 구조로 축적해 분석·리포트 확장 대비",
      "데이터 소유권은 발주사(이든철강)에 귀속 — 이관 가능한 구조",
    ],
  },
];

const FLOW = [
  { step: "①", k: "예상이익 분석", v: "환율·원가 룰로 수주 전 이익 확인", icon: Calculator, color: "blue" as const },
  { step: "②", k: "발주 파이프라인", v: "BH CP·제강사 비교·발주서 자동생성", icon: Scissors, color: "green" as const },
  { step: "③", k: "생산·품질", v: "작업지시·QMS·시험성적서 관리", icon: Factory, color: "blue" as const },
  { step: "④", k: "출하·수금", v: "출하/송장·기성청구·미수금 관리", icon: Truck, color: "green" as const },
  { step: "⑤", k: "경영 대시보드", v: "프로젝트별 최종 손익·KPI 집계", icon: BarChart3, color: "blue" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js (App Router) · React · TS" },
  { icon: Server, k: "백엔드", v: "Python · FastAPI (REST API)" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL (프로젝트·품질·손익)" },
  { icon: Calculator, k: "계산 · 엑셀", v: "pandas · openpyxl (BH CP·양식)" },
  { icon: DollarSign, k: "환율 연동", v: "환율 API (엔·달러·호주달러)" },
  { icon: Palette, k: "출력 · 스타일", v: "PDF 렌더링 · Tailwind(PC·모바일)" },
];

const TIMELINE = [
  { w: "W1–2 · Day 1–16", t: "상세 기획 · 데이터 스키마 · 디자인 시안", d: "실제 업무 정독 → 화면 설계 · 프로젝트/원가/품질/손익 데이터 모델 · 환율·BH CP 계산 규칙 정의 · 시안 확정" },
  { w: "W3–6 · Day 17–44", t: "1차 · 수주 및 발주 파이프라인", d: "프로젝트·견적 원가(환율·룰엔진) · BH Cutting Plan 절단 최적화 · 제강사 비교 · 발주서 자동생성" },
  { w: "W6–9 · Day 45–72", t: "환율 연동 · 예상이익 분석 · 발주 마감", d: "실시간 환율 반영 · 수주 전 예상이익률 산출 · 발주 파이프라인 통합 검증" },
  { w: "W9–13 · Day 73–104", t: "2차 · 생산·품질·유통 관리", d: "작업지시·생산일정(MCS 연계) · QMS(시험성적서·불량·클레임·검교정) · 출하계획/송장 · 유통 매입매출" },
  { w: "W13–16 · Day 105–128", t: "3차 · 자금 및 경영 대시보드", d: "기성청구·미수금(환율반영) · 프로젝트별 최종 손익분석 · 대표이사 전용 실시간 대시보드" },
  { w: "W17 · Day 129–140", t: "통합 QA · UAT · 검수 · 배포 · 핸드오버", d: "전체 통합 QA · 환율/계산 정합성 점검 · 고객 UAT·검수 · 배포 · 관리자 매뉴얼·소스코드 인계" },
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
  "실시간 환율 연동 (엔·달러·호주달러 → 견적·미수금·손익 자동 환산)",
  "견적 원가 자동산출 · 수주 전 예상이익 분석 (룰 엔진)",
  "BH Cutting Plan 절단 최적화(네스팅) · 제강사 최적 구매안 · 발주서 자동생성",
  "생산·작업지시 · 품질관리 QMS (시험성적서·불량·클레임·검교정)",
  "출하·유통 (출하계획/송장 · 매입매출·거래명세서·이익률)",
  "자금·경영 대시보드 (기성·미수금·프로젝트별 최종 손익분석)",
];

const SCOPE_LATER = [
  "더존 ERP 연동",
  "전자세금계산서 연동",
  "MCS(생산관리시스템) 심화 연동",
  "모바일 전용 현장 앱",
  "BI 리포트 · 고급 분석",
  "결제 / 전자결재",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤), 3단계 구축 범위 확정", chk: "실제 업무를 함께 검토해 1차(수주·발주)에 넣을 핵심 범위를 명확히 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "green" as const, out: "주요 화면 시안(대시보드·견적 원가·BH CP)", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(수주·발주) 개발", icon: Boxes, color: "blue" as const, out: "견적 원가·환율·BH CP·발주서가 동작하는 테스트 주소", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차(생산·품질·유통) 개발", icon: Plug, color: "green" as const, out: "작업지시·QMS·출하·유통이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "blue" as const, out: "3차 대시보드까지 연결된 최종 점검 버전", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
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
      <ProposalSidebar title="철강 통합 운영 시스템" />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Factory className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">EDEN OS</span>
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
          <Eyebrow>Wishket Proposal · 철강 제조·유통 통합 운영 시스템 · EDEN OS</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            수주 전 이익부터 최종 손익까지,<br /><span className="gradient-text">하나의 흐름으로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            엑셀로 흩어진 철강 수주·제작·유통 업무를, <b className="text-ink font-semibold">수주 전 예상이익 분석부터 발주·생산·품질관리·출하·수금·최종 손익분석까지 프로젝트 단위로 하나의 시스템</b>에서 잇습니다.
            ERP/MES 교체가 아니라 <b className="text-ink font-semibold">이든철강의 실제 업무 그대로</b>를 전산화하고, 연동·고도화가 붙을 자리까지 <b className="text-ink font-semibold">확장 아키텍처</b>로 설계합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/eden-os-9a9ff8/demo" className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-5 py-3 text-base font-semibold text-white hover:bg-primary-hover transition-colors">
              <PlayCircle className="h-5 w-5" /> 동작 데모 보기
            </a>
            <a href="#estimate" className="inline-flex items-center gap-2 rounded-[5px] border border-line bg-surface px-5 py-3 text-base font-semibold text-ink hover:bg-soft transition-colors">
              견적 보기 <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "120일" },
              { k: "견적", v: "4,800만원" },
              { k: "스택", v: "Next.js · FastAPI · PostgreSQL" },
              { k: "핵심", v: "철강 전용 운영체계" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">8종 핵심 기능을 <b className="text-ink">4개 모듈</b>로 구현하고, 그 위에 <b className="text-ink">확장 아키텍처</b>를 더합니다. <span className="text-accent">환율·원가 → BH CP·발주 → 생산·품질 → 출하·수금·손익이 하나의 데이터로 이어집니다.</span></p>
        <div className="grid md:grid-cols-2 gap-5">
          {FEATURES.map((f) => (
            <GlowCard key={f.title} customSize glowColor="blue" className="w-full">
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
      <Section id="flow" eyebrow="End-to-End Flow" title="예상이익 분석부터 최종 손익까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">예상이익 분석 → 발주 파이프라인 → 생산·품질 → 출하·수금 → 경영 대시보드</b> 다섯 단계로 이어집니다. <span className="text-accent">수주 전 산출한 예상이익이 그대로 실적과 비교되어, 프로젝트별 최종 손익으로 대표이사 대시보드에 집계됩니다.</span></p>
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
          <EdenScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 대표이사 전용 경영 대시보드 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">120일 기준 3단계 구축. <b className="text-ink">환율·원가·BH CP 계산 규칙과 데이터 스키마 설계를 가장 앞단(W1–2)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 킥오프 미팅에서 3단계 범위를 최종 확정하며, 확정 결과에 따라 각 주차 세부 일정을 함께 조정합니다.</p>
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
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 68%, #E8E5F3 68% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">68%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 55 · 진행 25 · 대기 20">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 55%, #0F766E 55% 80%, #d43e76 80% 100%)" }} />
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
        <p className="text-base text-muted mb-8 max-w-3xl">이번 구축은 <b className="text-ink">철강 전용 운영체계의 핵심(수주 전 이익 → 최종 손익)</b>을 정면으로 구현합니다. 그래서 넣을 것과 <span className="text-accent">뒤로 미룰 연동·고도화</span>를 처음부터 명확히 갈라 제시합니다. 후순위 기능은 빼는 게 아니라 <b className="text-ink">붙일 자리를 설계해 둔</b> 것입니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-[5px] border-2 border-primary/40 bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><BadgeCheck className="h-5 w-5 text-primary" /> 이번 구축 포함 (3단계)</p>
            <ul className="space-y-2.5">
              {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> {s}</li>)}
            </ul>
          </div>
          <div className="rounded-[5px] border border-line bg-bg p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Clock className="h-5 w-5 text-muted" /> 후순위 · 연동·고도화 (설계만 반영)</p>
            <ul className="space-y-2.5">
              {SCOPE_LATER.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-muted" /> {s}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">화면 설계서 · 디자인 원본(Figma) · 데이터 스키마 · 원본 소스코드 일체 · 관리자 매뉴얼</b>. 데이터 소유권은 이든철강에 귀속됩니다.
        </p>
        <p className="mt-3 rounded-[5px] border border-line p-3 text-sm text-muted leading-relaxed max-w-3xl">
          <b className="text-ink">범위 확정:</b> 각 단계의 세부 항목은 킥오프 미팅에서 실제 업무를 함께 검토해 최종 확정합니다. 후순위 연동(더존 ERP·전자세금계산서 등)은 이후 고도화 단계에서 순차 제안드립니다.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 데이터 스키마 · 계산 규칙 · 디자인 시안 (W1–2)", v: "6,000,000", n: "화면 설계 · 프로젝트/원가/품질/손익 데이터 모델 · 환율·BH CP 규칙 · 시안" },
            { k: "환율 연동 · 견적 원가 자동산출 · 예상이익 분석", v: "8,000,000", n: "실시간 환율 반영 · 원가 룰 엔진 · 수주 전 예상이익률 산출" },
            { k: "BH Cutting Plan 절단 최적화 · 제강사 비교 · 발주서 자동생성", v: "11,000,000", n: "네스팅 수율 최적화 · 제강사 단가/운임 비교 · 발주 파이프라인" },
            { k: "생산·작업지시 · 품질관리 QMS", v: "9,000,000", n: "작업지시·생산일정(MCS 연계) · 시험성적서·불량·클레임·검교정" },
            { k: "출하·유통 · 자금·경영 대시보드", v: "9,000,000", n: "출하/송장 · 유통 매입매출 · 기성·미수금 · 프로젝트별 최종 손익분석" },
            { k: "통합 QA · UAT · 배포 · 핸드오버", v: "5,000,000", n: "환율/계산 정합성 점검 · 고객 UAT·검수 · 배포 · 매뉴얼·소스코드 인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">48,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">공고 예산(6,000만원) 대비 <b className="text-ink">4,800만원</b>으로 제안드립니다. 철강 도메인 계산(네스팅 수율·환율 손익)과 다모듈 운영 시스템 구축 역량에 자신이 있으며, 결과물과 프로세스로 증명하겠습니다.</p>
      </Section>

      {/* 유사 프로젝트 */}
      <Section id="portfolio" eyebrow="Similar Work" title="유사 프로젝트 경험" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">이 공고의 핵심은 <b className="text-ink">도메인 계산 로직(원가·환율·손익)</b>과 <b className="text-ink">엑셀 업무의 통합 전산화·경영 대시보드</b>입니다. 아래는 같은 구조를 실제로 구축한 경험입니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { icon: BarChart3, color: "blue" as const, tag: "무역·수출입 ERP · 환율 · 대시보드", t: "무역·수출입 통합 ERP", d: "선번·발주·선적·재무 코어를 하나로 잇고, 다국어 메일 분석·견적 자동생성·자연어 검색을 붙인 수출입 운영 시스템을 구축. 환율 반영 손익과 프로젝트 단위 관리 구조가 EDEN OS 견적 원가·최종 손익 흐름에 그대로 이어집니다." },
            { icon: Factory, color: "green" as const, tag: "제조 B2B · 맞춤단가 · ERP 엑셀", t: "제조업 전용 B2B 발주 플랫폼", d: "거래처별 맞춤단가·품번/MOQ·ERP 엑셀 양방향(추출·업로드)을 구현한 제조 발주 시스템. 표준 양식 그대로의 엑셀 입출력과 룰 기반 단가 계산 경험을 BH CP 발주·유통 매입매출에 활용합니다." },
            { icon: Users, color: "blue" as const, tag: "다역할 · 대시보드 · 엑셀 추출", t: "예성 — 건설 노무·현장관리 종합 플랫폼", d: "32개 테이블로 다역할 권한을 분리하고, KPI 대시보드·추세 차트와 집계 데이터의 엑셀 대량 내보내기를 구축. 대표이사 전용 경영 대시보드(프로젝트별 손익·엑셀 다운로드)에 그대로 이어집니다." },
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
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가는 납품후 2년간 무상으로 지원해 드립니다." },
            { icon: Server, color: "blue" as const, s: "서버 호스팅 무료", t: "서버 호스팅 비용 2년 무료", d: "당사 계정 Supabase·Vercel 사용시, 서버 호스팅 비용을 2년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "green" as const, s: "유지관리 무료", t: "유지관리 비용 2년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 2년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "blue" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "green" as const, s: "고도화 50% 할인", t: "향후 고도화 필요시 50% 낮은 비용으로 개발", d: "기능 고도화가 필요할 때 위시켓 예상가격 대비 50% 낮은 비용으로 개발합니다." },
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
          <p>철강 제조·유통 통합 운영 시스템(EDEN OS) · 신규 구축 제안서</p>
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
