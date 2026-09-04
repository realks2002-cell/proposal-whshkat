import {
  Check, ArrowRight, Layers, Server,
  Boxes, Users, MessageSquare, Database, Plug,
  Bell, Upload, Warehouse, ShoppingCart, TrendingUp, Bot, Cloud,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert, PackageCheck,
  PlayCircle,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { MfgPurchaseScreens } from "@/components/screens/mfg-purchase-ai";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Boxes, tag: "01 · BOM · 구매정보",
    title: "BOM·구매정보 통합관리",
    points: [
      "모델별 BOM 연도별 리비전 이력 관리",
      "단종·이원화 자재 변경이력 추적",
      "공급업체별 단가·Lead Time·MOQ/MPQ 관리",
      "환율·LME 시세 연동 자동 반영",
    ],
  },
  {
    icon: ShoppingCart, tag: "02 · 발주 · 재고",
    title: "발주·재고 자동화",
    points: [
      "BOM×재고 연계 필요발주량 자동산출 (Loss 포함)",
      "안전재고 미달 자동 알림",
      "엑셀 대량 업로드/다운로드",
      "입출고 이력·재고회전율 분석",
    ],
  },
  {
    icon: TrendingUp, tag: "03 · MC 원가분석",
    title: "MC(원가) 변동 분석",
    points: [
      "표준/실행 MC 자동 산출",
      "표준 대비 실행 원가 실시간 차액분석",
      "원가변동 4요인(단가/환율·원자재/공급업체/BOM) 자동 귀속",
      "모델별 원가 추이 시각화",
      "LME·환율 추이 기반 원가 상승 시나리오 시뮬레이션",
    ],
  },
  {
    icon: Bot, tag: "04 · AI 통계 대시보드",
    title: "AI 통계 대시보드",
    points: [
      "구매금액·공급업체실적·모델별원가 실시간 시각화",
      "자연어 질의 (정형 템플릿 매핑 방식)",
      "AI 리포트 자동생성 PDF 다운로드",
      "부서·직급별 접근권한 기반 조회",
    ],
  },
];

const FLOW = [
  { step: "①", k: "엑셀 데이터 마이그레이션", v: "기존 엑셀 자료 통합 DB 이관", icon: Upload, color: "blue" as const },
  { step: "②", k: "BOM/구매정보 등록", v: "모델별 BOM·공급업체 단가 등록", icon: Boxes, color: "green" as const },
  { step: "③", k: "재고 연동", v: "실시간 재고와 BOM 연계", icon: Warehouse, color: "purple" as const },
  { step: "④", k: "발주 자동산출·알림", v: "필요발주량 산출·안전재고 알림", icon: Bell, color: "blue" as const },
  { step: "⑤", k: "입고 반영", v: "입고 처리·재고 수량 갱신", icon: PackageCheck, color: "green" as const },
  { step: "⑥", k: "표준/실행 MC 계산·차액 귀속", v: "원가 차액 4요인 자동 귀속", icon: TrendingUp, color: "purple" as const },
  { step: "⑦", k: "AI 자연어 질의·통계 대시보드", v: "템플릿 매핑 기반 자연어 조회", icon: Bot, color: "blue" as const },
  { step: "⑧", k: "AI 리포트 자동생성", v: "통계 리포트 PDF 자동 생성", icon: FileBarChart, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "React (Next.js)" },
  { icon: Server, k: "백엔드", v: "Node.js" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: Bot, k: "AI 자연어 질의", v: "OpenAI · Claude API" },
  { icon: TrendingUp, k: "환율·시세 연동", v: "환율 API · LME 시세 API" },
  { icon: Upload, k: "엑셀 마이그레이션", v: "ExcelJS" },
  { icon: Cloud, k: "인프라", v: "AWS / Naver Cloud (온프레미스 대응 가능)" },
];

const TIMELINE = [
  { w: "1단계 · Day 1–10", t: "킥오프 · 요구사항 확정", d: "전체 화면 기획 · BOM/구매/재고/MC 데이터 스키마 설계 · 표준 MC 산정 기준 확정" },
  { w: "2단계 · Day 11–21", t: "디자인 시안 확정", d: "대시보드·BOM·발주·MC분석·AI질의 등 주요 화면 디자인 시안 확정" },
  { w: "3단계 · Day 22–53", t: "1차(핵심) 기능 개발", d: "BOM·구매정보 통합관리 · 발주 자동화 · 재고 관리 · 엑셀 데이터 마이그레이션" },
  { w: "4단계 · Day 54–75", t: "2차 기능 · 연동 개발", d: "MC 분석 · 원가변동 4요인 귀속 · 환율·LME 연동 · AI 자연어 질의 · 통계 대시보드 · AI 리포트" },
  { w: "5단계 · Day 76–84", t: "통합점검 · UAT", d: "전체 기능 통합 QA · 사용자 테스트(UAT) · 피드백 반영" },
  { w: "6단계 · Day 85–90", t: "최종 검수 · 납품", d: "최종 검수 · 운영 환경 배포 · 소스코드·운영 매뉴얼 인계" },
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
  "BOM 관리 — 모델별 BOM, 연도별 리비전 이력, 단종·이원화 자재 변경이력",
  "구매정보 관리 — 단가·Lead Time·MOQ/MPQ, 공급업체 이력, 환율·LME 연동, 견적서 관리",
  "발주 관리 — BOM×재고 연계 필요발주량 자동산출, 안전재고 알림",
  "재고 관리 — 실시간 재고, 엑셀 업로드/다운로드, 입출고 이력, 회전율 분석",
  "MC(원가) 분석 — 표준/실행 MC, 차액분석, 4요인 자동 귀속",
  "AI 통계 대시보드 — 통계 시각화, 자연어 질의, AI 리포트 PDF",
  "부서·직급별 접근권한",
  "엑셀 데이터 마이그레이션",
  "서버·인프라 구축 — 도메인·SSL·백업정책",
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
      <ProposalSidebar title="AI 구매·재고 관리" />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">AI 구매·재고 관리</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href="/mfg-purchase-ai-57beb1/demo" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">동작 데모 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · AI 기반 제조 구매·재고 관리 및 통계 대시보드</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            흩어진 엑셀을 하나의 흐름으로 ·<br /><span className="gradient-text">BOM·구매·재고·원가를 잇는 AI 어드민</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“통신장비 제조사의 엑셀 기반 구매·재고 데이터를 통합 DB로 이관하고, BOM·발주·재고를 하나의 데이터 흐름으로 자동 연계하는 것”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">표준/실행 원가(MC) 차액을 4가지 요인(단가상승·환율/원자재·공급업체변경·BOM변경)으로 명확히 귀속시켜 데이터 기반 구매 의사결정을 지원하는 것</b>입니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/mfg-purchase-ai-57beb1/demo" className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-5 py-3 text-base font-semibold text-white hover:bg-primary-hover transition-colors">
              <PlayCircle className="h-5 w-5" /> 동작 데모 보기
            </a>
            <a href="#estimate" className="inline-flex items-center gap-2 rounded-[5px] border border-line bg-surface px-5 py-3 text-base font-semibold text-ink hover:bg-soft transition-colors">
              견적 보기 <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "90일" },
              { k: "견적", v: "5,500만원" },
              { k: "스택", v: "Next.js · PostgreSQL · AI" },
              { k: "핵심", v: "구매·재고 자동 연계" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 기능을 <b className="text-ink">4개 모듈</b>로 나누어, 끊기지 않는 하나의 데이터 흐름으로 연결합니다. <span className="text-accent">BOM 등록부터 발주·재고, 원가 분석, AI 통계까지 하나의 흐름으로 이어집니다.</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="등록부터 정산까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">엑셀 마이그레이션부터 AI 리포트까지 8단계</b>로 흐릅니다. <span className="text-accent">각 단계의 상태가 다음 단계로 정확히 이어지도록 설계하는 것이 이 시스템의 뼈대입니다.</span></p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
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
          <MfgPurchaseScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정에 맞춘 6단계. <b className="text-ink">BOM·구매·재고·MC 데이터 스키마 설계를 가장 앞단(1단계)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 환율·LME 시세 등 외부 API 응답 지연이나 엑셀 원본 데이터 정합성 이슈가 있으면 해당 단계에 버퍼를 포함합니다.</p>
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
          산출물: <b className="text-ink">화면 설계서 · 디자인 원본(Figma) · 데이터 스키마 · 원본 소스코드 일체 · 구축 가이드 · 운영 매뉴얼</b>.
        </p>
        <p className="mt-3 rounded-[5px] border border-line p-3 text-sm text-muted leading-relaxed max-w-3xl">
          <b className="text-ink">제외 범위:</b> 자유형 SQL 생성형 AI 질의(정형 템플릿 매핑 방식으로 대체) · ERP/생산관리(MES) 등 이번 범위 밖 시스템과의 직접 연동.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 설계 · 데이터 스키마 · 디자인 시안 (1~21일)", v: "8,000,000", n: "전체 화면 기획 · BOM/구매/재고/MC 데이터 모델 설계 · 디자인 시안 확정" },
            { k: "1차(핵심) 기능 개발 (22~53일)", v: "21,000,000", n: "BOM·구매정보 통합관리 · 발주 자동화 · 재고 관리 · 엑셀 데이터 마이그레이션" },
            { k: "2차 기능 · AI 연동 (54~75일)", v: "16,500,000", n: "MC 원가 변동 분석·4요인 귀속 · 환율·LME 연동 · AI 자연어 질의 · 통계 대시보드 · AI 리포트" },
            { k: "통합 QA · UAT (76~84일)", v: "5,000,000", n: "전체 기능 통합 점검 · 사용자 테스트(UAT) · 피드백 반영" },
            { k: "최종 검수 · 배포 (85~90일)", v: "4,500,000", n: "최종 검수 · 운영 환경 배포 · 소스코드·매뉴얼 인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">55,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          검증된 스택(Next.js · Node.js · PostgreSQL)으로 BOM·발주·재고·원가분석·AI대시보드를 안정적으로 구현합니다. AI 질의는 자유형이 아닌 <b className="text-ink">정형 템플릿 매핑 방식</b>으로 설계해 리스크와 개발비용을 함께 낮췄습니다.
        </p>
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
          <p>AI 기반 제조 구매/재고 관리 및 통계 대시보드 · 신규 구축 제안서</p>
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
