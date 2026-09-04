import {
  Check, ArrowRight, Layers, Server,
  Boxes, Users, MessageSquare, Database,
  Plug, Bell, Ship, Mail, Wallet, FileText, Sparkles, Languages,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  UserCheck, Gauge, Filter, Inbox,
  Gift, Calculator, Smartphone,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: LayoutDashboard, tag: "01 · Master & Dashboard",
    title: "기준정보 & 통합 대시보드",
    points: [
      "선번(Project)·고객사·제조사 마스터 데이터 등록·관리",
      "영업/관리자 등 역할별 사용자 권한 관리(RBAC)",
      "월별 선적 스케줄을 사내가 실시간 공유하는 캘린더",
      "매입/매출 + 선지급/미지급을 한눈에 보는 재무 대시보드",
    ],
  },
  {
    icon: Ship, tag: "02 · Sales & Logistics",
    title: "영업 & 수출입 물류 관리",
    points: [
      "견적서 작성·이력 관리·PDF 다운로드",
      "발주(PO) 등록 및 진행 상황 자동 추적 · 납기 임박/지연 알림",
      "선적 스케줄 등록 및 상태 트래킹",
      "Commercial Invoice·Packing List 데이터 연동 자동 생성 · 클레임 관리",
    ],
  },
  {
    icon: Sparkles, tag: "03 · AI & Mail Automation",
    title: "AI · 이메일 자동화 (OpenAI)",
    points: [
      "사내 메일 IMAP/SMTP 연동 · 수발신 백그라운드 동기화",
      "다국어(일/영/중) 메일 분석 및 클레임 자동 선별",
      "견적 요청 메일 자동 등록 + 견적서 초안 AI 자동 생성",
      "미회신 메일 탐지·리마인드 · 자연어 ERP 검색",
    ],
  },
  {
    icon: Database, tag: "04 · Migration & Architecture",
    title: "데이터 이관 & 비동기 아키텍처",
    points: [
      "기존 견적·발주·인보이스 엑셀 양식 일괄 업로드(검증 포함)",
      "대량 메일 동기화 시 부하를 분리하는 비동기 처리 구조",
      "ERD 기반 데이터 모델 설계 · 정합성 보장",
      "서버 배포 · 인프라 설정 · 운영 매뉴얼 일체",
    ],
  },
];

const FLOW = [
  { step: "①", k: "견적 · 수주", v: "메일/수기 견적 요청 → 견적서 작성·이력", icon: FileText, color: "blue" as const },
  { step: "②", k: "발주(PO)", v: "발주 등록 → 진행상황 자동 추적", icon: Boxes, color: "green" as const },
  { step: "③", k: "선적 스케줄", v: "선적 등록 → 상태 트래킹·납기 알림", icon: Ship, color: "purple" as const },
  { step: "④", k: "선적 문서", v: "Invoice·Packing List 자동 생성", icon: ClipboardList, color: "blue" as const },
  { step: "⑤", k: "재무 · 정산", v: "매입/매출·선지급/미지급 집계", icon: Wallet, color: "green" as const },
];

const TRUST = [
  {
    icon: UserCheck, color: "blue" as const, tag: "Human-in-the-loop",
    t: "AI는 초안만, 확정은 사람이",
    d: "AI가 읽은 값을 바로 저장하지 않습니다. 금액·선적번호처럼 돈·식별자가 걸린 필드는 담당자가 클릭 한 번으로 승인해야 확정됩니다.",
  },
  {
    icon: Gauge, color: "green" as const, tag: "Confidence & Evidence",
    t: "확신도 표시 + 근거 하이라이트",
    d: "추출값마다 확신도(예: 96%)를 붙이고, 낮은 값은 빨갛게 띄웁니다. 원본 서류에서 읽은 위치를 하이라이트해 3초 만에 대조할 수 있습니다.",
  },
  {
    icon: Filter, color: "purple" as const, tag: "Rules First",
    t: "규칙 먼저, AI는 애매할 때만",
    d: "파일명·양식 패턴으로 확실한 것은 규칙이 처리하고(틀릴 일이 없음), 규칙으로 안 잡히는 것만 AI가 담당하는 하이브리드로 전체 정확도를 높입니다.",
  },
  {
    icon: RefreshCw, color: "blue" as const, tag: "Learning Loop",
    t: "교정 루프 — 쓸수록 정확해짐",
    d: "담당자가 고친 내용을 학습 데이터로 축적해, 우리 거래처의 서류 양식에 맞게 정확도가 계속 올라갑니다.",
  },
  {
    icon: Inbox, color: "green" as const, tag: "Safe Fallback",
    t: "저확신·미매칭은 격리",
    d: "선적번호를 못 찾거나 확신이 낮은 서류는 자동 확정하지 않고 별도 검토함에 모아 담당자가 수동 연결합니다. 조용히 틀리는 일이 없습니다.",
  },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js (React) + 어드민 UI" },
  { icon: Server, k: "백엔드 · 워커", v: "Node.js (NestJS) + 비동기 작업 큐" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: Sparkles, k: "AI 분석", v: "OpenAI API (다국어·분류·생성)" },
  { icon: Mail, k: "메일 연동", v: "IMAP/SMTP · 백그라운드 동기화" },
  { icon: FileText, k: "문서 · 이관", v: "ExcelJS · PDF 자동 생성" },
];

const TIMELINE = [
  { w: "W1–2 · Day 1–14", t: "상세 기획 · ERD 설계 · 디자인 시안", d: "업무 프로세스 분석 · 요구사항 정의서 · 화면 설계서 · 데이터 모델(ERD) 확정 · 디자인 시안 + 메일 연동 사전 검증(PoC)" },
  { w: "W3–4 · Day 15–28", t: "DB · 기준정보 · 메일 동기화 구축", d: "선번·고객사·제조사 마스터 · 권한 · 사내 메일 IMAP/SMTP 백그라운드 동기화 아키텍처 구축 (1차 마일스톤)" },
  { w: "W5–8 · Day 29–56", t: "무역 코어 ERP 개발", d: "견적·발주(PO)·선적·납기 알림·Commercial Invoice/Packing List 자동 생성·클레임 관리 (2차 마일스톤)" },
  { w: "W9–11 · Day 57–77", t: "재무 · 대시보드 · AI 자동화", d: "매입/매출·선지급/미지급 대시보드 · 다국어 메일 분석·견적 초안 AI 생성·자연어 검색·미회신 리마인드" },
  { w: "W12–14 · Day 78–100", t: "데이터 이관 · 통합 QA · UAT · 안정화 · 배포", d: "엑셀 데이터 이관 · 비동기 부하 안정화 테스트 · 통합 QA · 고객 UAT·검수 · 배포 · 매뉴얼·인프라 문서·소스코드 인계" },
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

const BONUS = [
  {
    icon: Languages, color: "blue" as const,
    t: "다국어 회신 초안 자동 작성",
    d: "메일 분석에서 한 걸음 더 — 영·중·일 회신 초안까지 거래처 톤에 맞춰 자동 생성. 담당자는 검토·수정만 하면 됩니다.",
  },
  {
    icon: Calculator, color: "green" as const,
    t: "도착원가(랜디드 코스트) 간이 계산",
    d: "제품가 + 운임 + 보험 + 관세를 합쳐 실제 도착원가와 마진을 즉시 확인. 견적 낼 때 “이 가격이면 얼마 남는지”가 바로 보입니다.",
  },
  {
    icon: Bell, color: "purple" as const,
    t: "선적 지연·ETA 변동 자동 알림",
    d: "선적 ETA가 바뀌면 캘린더에 자동 반영하고 알려 드립니다. 담당자가 일일이 확인하지 않아도 놓치지 않습니다.",
  },
  {
    icon: FileBarChart, color: "blue" as const,
    t: "자연어 경영 요약 리포트",
    d: "“이번 달 일본 거래처 매출·미수 요약해줘”처럼 물어보면 표·요약을 자동 생성. 자연어 검색을 리포트까지 확장합니다.",
  },
  {
    icon: Smartphone, color: "green" as const,
    t: "납기·선적·미수 푸시 알림",
    d: "납기 임박·선적 도착·미수 발생 시 브라우저/모바일로 즉시 알림. 시스템을 안 켜 두어도 중요한 이벤트를 놓치지 않습니다.",
  },
];

const SCOPE_IN = [
  "상세 기획 — 업무 프로세스 분석 + 요구사항 정의서 + 화면 설계서",
  "데이터 모델 설계(ERD) + UI/UX 디자인 시안",
  "기준정보·권한 + 선번·발주·선적·견적·클레임 코어 ERP",
  "Commercial Invoice · Packing List 자동 생성(PDF)",
  "AI 메일 자동화 — 다국어 분석·견적 초안·자연어 검색·리마인드",
  "사내 메일 서버(IMAP/SMTP) 연동 + 비동기 동기화 아키텍처",
  "매입/매출·선지급/미지급 재무 대시보드 + 엑셀 데이터 이관",
  "백엔드 · DB · 보안 · 배포 · 원본 소스코드 일체",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 화면 설계서, ERD, 전체 일정표", chk: "보유하신 엑셀 양식·업무 흐름을 함께 보며 범위와 일정을 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "주요 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차 — 무역 코어 ERP", icon: Boxes, color: "green" as const, out: "선번·발주·선적·재무·견적이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 — AI · 메일 연동", icon: Sparkles, color: "blue" as const, out: "메일 동기화·다국어 분석·견적 초안·자연어 검색이 붙은 버전", chk: "실제 메일로 분석·분류 정확도를 함께 확인하며 한 번 더 데모·피드백합니다." },
  { n: "5단계", t: "통합 점검 · UAT", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능 연결 + 엑셀 데이터 이관 반영 최종 점검본", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 배포본, 관리자 매뉴얼, 인프라 문서, 원본 소스코드", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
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
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Ship className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">무역 AI ERP</span>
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
          <Eyebrow>Wishket Proposal · AI 무역·수출입 통합 ERP</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            엑셀 수기 관리의 끝 ·<br /><span className="gradient-text">AI가 읽고, ERP가 잇는 무역·수출입 통합 관리</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“엑셀·이메일로 흩어진 무역 업무(선번·발주·선적·재무)를 하나의 ERP로 잇고, 다국어 메일을 AI가 읽어 자동 처리하는 것”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">대량 메일을 끊김 없이 동기화하는 비동기 구조와, 일·영·중 메일을 정확히 분류·연결하는 데이터 정합성</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "100일" },
              { k: "견적", v: "4,500만원" },
              { k: "스택", v: "Next.js · OpenAI · Node" },
              { k: "핵심", v: "메일 자동화 + 무역 코어" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">무역 업무 전체를 <b className="text-ink">4개 모듈</b>로 나누어, 견적부터 정산까지 끊기지 않는 하나의 데이터 흐름으로 연결합니다. <span className="text-accent">코어 ERP를 먼저 확실히 세우고, 그 위에 AI 자동화를 단계적으로 얹습니다.</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="견적부터 정산까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">무역 거래는 <b className="text-ink">견적 ① → 발주 ② → 선적 ③ → 선적문서 ④ → 정산 ⑤</b> 다섯 단계로 흐릅니다. <span className="text-accent">앞 단계 데이터가 다음 단계로 그대로 이어져 재입력이 사라지는 것</span>이 이 시스템의 뼈대이며, AI 메일 분석은 ①·③ 구간을 자동으로 채워 줍니다.</p>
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

      {/* AI 신뢰 구조 */}
      <Section id="trust" eyebrow="AI Reliability" title="AI가 틀려도 안전한 구조로 만듭니다" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 1], [12, 4], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-3xl leading-relaxed">AI는 100%가 아닙니다. 그래서 <b className="text-ink">AI 정확도를 시스템의 단일 실패점으로 두지 않도록</b> 설계합니다. 무역 서류·금액은 돈이 걸린 데이터라 더욱 그렇습니다.</p>
        <div className="mb-10 rounded-[5px] border border-primary/25 bg-primary/[0.06] p-5 max-w-3xl">
          <p className="flex items-start gap-2.5 text-base leading-relaxed text-ink">
            <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
            <span>핵심은 <b>“AI가 완벽하다”</b>가 아니라 <b className="gradient-text font-semibold">“AI가 틀려도 사람이 3초 만에 잡는다”</b>입니다. AI는 반복 타이핑을 대신해 담당자 업무를 크게 줄이고, 최종 확정은 사람이 합니다.</span>
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TRUST.map((f) => (
            <GlowCard key={f.t} customSize glowColor={f.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{f.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{f.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted max-w-3xl">* 동일한 교정 루프 방식으로 AI 문서 인식(OCR) 시스템을 구축·운영한 경험이 있어, 이 신뢰 구조는 실증된 방식입니다.</p>
      </Section>

      {/* 기술 스택 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 화면 예시" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고에서 열어 두신 범위 안에서 <b className="text-ink">AI 연동과 대량 메일 비동기 처리</b>에 가장 효율적인 조합으로 골랐습니다. 화면과 서버를 같은 언어 계열로 묶어 개발 속도를 높이고, 무거운 메일·AI 작업은 본 서버와 분리된 워커로 처리합니다.</p>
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
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 보유하신 엑셀 양식을 기준으로 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">100일을 5단계로 설계했습니다. <b className="text-ink">데이터 모델 설계와 메일 연동을 가장 앞단(W1–4)에 못박아</b> 후반 재작업을 막고, 코어 ERP를 먼저 안정화한 뒤 AI를 얹습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 사내 메일 서버 환경(자체/구글/MS365)에 따른 연동 변수는 W1–2 사전 검증(PoC) 단계에서 먼저 확인해 일정 리스크를 줄입니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">계약 후가 더 중요합니다. 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드리고, 매주 정기 보고로 <b className="text-ink font-semibold">“지금 어디까지 됐는지”</b>를 항상 확인하실 수 있게 합니다. 개발 지식이 없으셔도 쉽게 이해하실 수 있도록 풀어서 보고합니다.</p>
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
          산출물: <b className="text-ink">요구사항 정의서 · 화면 설계서 · ERD · 디자인 원본 · 원본 소스코드 일체 · 관리자 사용 매뉴얼 · 서버 배포·인프라 설정 문서</b>.
        </p>
      </Section>

      {/* 역제안 · 무상 추가 */}
      <Section id="bonus" eyebrow="Bonus · 역제안" title="요청하지 않으셨지만, 무상으로 얹어 드립니다" muted border effect={<GridPattern width={36} height={36} squares={[[3, 1], [9, 3], [13, 2], [6, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="mb-10 flex items-start gap-3 rounded-[5px] border border-accent/30 bg-accent/[0.07] p-5 max-w-3xl">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[5px] bg-accent/15 text-accent"><Gift className="h-5 w-5" /></span>
          <p className="text-base leading-relaxed text-ink">무역 업무를 오래 다루다 보면 <b>고객이 미처 말씀하지 않아도 “이건 있으면 편하다”</b> 싶은 기능들이 보입니다. 아래는 개발자 관점에서 먼저 제안하는 편의 기능으로, <b className="gradient-text font-semibold">본 견적 범위 안에서 무상으로 추가</b>해 드립니다.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BONUS.map((f) => (
            <GlowCard key={f.t} customSize glowColor={f.color} className="w-full">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                  <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">무상 추가</span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{f.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{f.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted max-w-3xl">* 위 기능들은 기획 확정 단계에서 우선순위를 함께 정해 반영합니다. 코어 ERP·AI 자동화의 완성도를 해치지 않는 선에서, 실제로 도움이 되는 순서대로 얹어 드립니다.</p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · ERD 설계 · 디자인 시안 (W1–2)", v: "6,500,000", n: "업무 분석 · 요구사항 정의서 · 화면 설계서 · 데이터 모델 · 시안" },
            { k: "메일 연동 · 비동기 동기화 아키텍처", v: "7,000,000", n: "IMAP/SMTP 백그라운드 동기화 · 작업 큐 · 부하 분리 구조" },
            { k: "무역 코어 ERP", v: "13,000,000", n: "기준정보·권한 · 견적·발주·선적·납기·인보이스/패킹·클레임" },
            { k: "AI 자동화", v: "9,500,000", n: "다국어 메일 분석·견적 초안 생성·자연어 검색·미회신 리마인드" },
            { k: "재무·대시보드 · 데이터 이관 · 통합 QA · 배포", v: "9,000,000", n: "매입/매출 대시보드 · 엑셀 이관 · 통합 QA · UAT · 배포·인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">45,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl">* 위 범위 기준 산정이며, 기능 추가·범위 변동 시 별도 협의합니다. 1순위인 산출물 완성도를 위해 코어 ERP를 먼저 안정화하고 AI를 단계적으로 검증하는 구성입니다.</p>
      </Section>

      {/* 협업 · 소통 */}
      <Section id="collaboration" eyebrow="Collaboration" title="이렇게 소통하고, 단계마다 확인합니다" effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">개발 지식이 없으신 담당자께서도 부담 없이 의사결정하실 수 있도록, 막연한 진행이 아니라 단계마다 결과물을 직접 보여드리고 쉬운 말로 설명한 뒤 다음으로 넘어갑니다.</p>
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
          <p>AI 무역·수출입 통합 ERP · 신규 구축 제안서</p>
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
