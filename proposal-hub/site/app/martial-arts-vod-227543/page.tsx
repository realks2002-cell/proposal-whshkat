import {
  Check, ArrowRight, Layers, Server,
  Boxes, Users, Database,
  CreditCard, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck, Plug,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  Globe, PlayCircle, ShoppingBag, MessageSquare, Rocket, Video,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/screens/martial-arts-vod";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Globe, tag: "01 · Membership + i18n",
    title: "회원 · 다국어",
    points: [
      "이메일 인증 회원가입 · SNS 로그인 · 비밀번호 재설정",
      "회원 등급별 권한 — 등급에 따라 열람·구매 가능 콘텐츠 분리",
      "국문 · 영문 다국어 선택(next-intl) — UI · 콘텐츠 양방향 지원",
      "언어별 콘텐츠 노출 분리로 국내·해외 사용자 각각에 맞는 화면 제공",
    ],
  },
  {
    icon: PlayCircle, tag: "02 · VOD + Pass Payment",
    title: "VOD 교육 · 기간권 결제",
    points: [
      "Vimeo Pro 보안 영상 플레이어 — 무단 다운로드 방지 · 도메인 제한",
      "4~6단계 묶음 패키지 + 단계별 상세(레벨 커리큘럼)로 구성",
      "1개월 / 1년 기간권(수동 연장) — 만료 시 열람 제한",
      "국내 PG(카드·계좌이체) + PayPal 해외결제 이중 결제 지원",
    ],
  },
  {
    icon: ShoppingBag, tag: "03 · Commerce",
    title: "용품 이커머스",
    points: [
      "실물 상품 등록 · 옵션(사이즈·색상) · 장바구니 · 주문 · 결제",
      "국내 배송 전용 — 배송비 · 주소 · 수령 정보 관리",
      "결제완료 → 배송중 → 배송완료 주문 상태 흐름 관리",
      "VOD와 동일한 회원·결제 기반 위에서 하나의 계정으로 구매",
    ],
  },
  {
    icon: MessageSquare, tag: "04 · Board + Admin",
    title: "게시판 · 통합 관리자",
    points: [
      "수강 평가(리뷰) · Q&A 게시판 — 콘텐츠별 후기·문의 관리",
      "회원 · 주문 · 결제 상태를 한 화면에서 통합 관리",
      "다국어 콘텐츠(영상 패키지·상품·게시글) 언어별 등록·편집",
      "매출 · 기간권 현황 · 주문 처리를 백오피스에서 일괄 운영",
    ],
  },
];

const FLOW = [
  { step: "①", k: "다국어 IA · 디자인", v: "국/영문 정보구조 설계 + 전체 화면 시안 확정", icon: Globe, color: "blue" as const },
  { step: "②", k: "회원 · 다국어 기반", v: "가입·SNS로그인·등급권한 + next-intl 다국어", icon: Users, color: "green" as const },
  { step: "③", k: "VOD · Vimeo · 기간권", v: "보안 영상·패키지 + 기간권 결제(국내 PG·PayPal)", icon: PlayCircle, color: "purple" as const },
  { step: "④", k: "이커머스 · 이중 결제", v: "실물 상품·장바구니·주문·배송상태 관리", icon: ShoppingBag, color: "blue" as const },
  { step: "⑤", k: "관리자 · QA · 배포", v: "통합 백오피스 · 통합 QA · 배포·인수", icon: Rocket, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js 15 App Router · React · TypeScript" },
  { icon: Server, k: "백엔드 · API", v: "Node.js — REST API 서버" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL — 회원 · 주문 · 콘텐츠" },
  { icon: Globe, k: "다국어", v: "next-intl — 국/영문 i18n" },
  { icon: Video, k: "보안 영상", v: "Vimeo Pro API — 도메인 제한 · 무단다운 방지" },
  { icon: CreditCard, k: "결제", v: "국내 PG(토스·포트원) + PayPal 해외결제" },
  { icon: Boxes, k: "배포 · 호스팅", v: "Vercel — 자동 배포 · 도메인 연결" },
];

const TIMELINE = [
  { w: "W1–2 · Day 1–14", t: "다국어 IA · 데이터 모델 · 디자인 시안", d: "국/영문 정보구조 설계, 회원·VOD·이커머스·관리자 전체 화면 기획, 데이터 스키마 설계, 브랜드 시안 확정" },
  { w: "W3–4 · Day 15–28", t: "회원 · 다국어 기반 · 게시판", d: "이메일 인증 가입·SNS 로그인·비밀번호 재설정, 등급별 권한, next-intl 국/영문 전환, 리뷰·Q&A 게시판" },
  { w: "W5–7 · Day 29–49", t: "VOD 교육 · Vimeo 연동 · 기간권 결제", d: "Vimeo Pro 보안 플레이어(도메인 제한), 4~6단계 패키지·상세, 1개월/1년 기간권, 국내 PG + PayPal 이중 결제" },
  { w: "W8–9 · Day 50–63", t: "용품 이커머스 · 주문 · 배송상태", d: "실물 상품·옵션·장바구니·주문·결제(국내 배송 전용), 결제완료/배송중/배송완료 상태 관리, 통합 관리자 백오피스" },
  { w: "W10–11 · Day 64–75", t: "통합 QA · UAT · 배포 · 인수", d: "다국어·결제·영상 보안 통합 QA, 고객 UAT·검수, 도메인 배포, 원본 소스코드·관리자 매뉴얼 인계" },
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
  "국/영문 다국어(next-intl) — UI · 콘텐츠 언어별 노출 분리",
  "회원 — 이메일 인증 가입 · SNS 로그인 · 비밀번호 재설정 · 등급별 권한",
  "Vimeo Pro 보안 VOD — 도메인 제한 · 무단다운 방지 · 4~6단계 패키지",
  "기간권 결제 — 1개월/1년(수동 연장) · 국내 PG + PayPal 해외결제",
  "용품 이커머스 — 실물 상품·옵션·장바구니·주문·결제(국내 배송)",
  "주문 상태 관리 — 결제완료 · 배송중 · 배송완료",
  "게시판 — 수강 평가(리뷰) · Q&A · 통합 관리자 백오피스",
  "이미지 최적화 · 반응형 · 배포 · 원본 소스코드 · 관리자 매뉴얼 산출",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "만들 범위와 다국어·결제·영상 정책을 함께 검토하고 합의합니다." },
  { n: "2단계", t: "다국어 IA · 디자인 시안 확정", icon: Palette, color: "purple" as const, out: "국/영문 정보구조 · 주요 화면 시안", chk: "시안을 보시고 색·레이아웃·다국어 흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차 회원 · 다국어 · 게시판 개발", icon: Boxes, color: "green" as const, out: "가입·로그인·다국어·게시판이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 VOD · 결제 · 이커머스 개발", icon: Plug, color: "blue" as const, out: "Vimeo VOD·기간권·이중결제·이커머스가 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 결제·영상·주문을 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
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

export const metadata = { title: "무술 VOD 교육·용품 커머스 글로벌 플랫폼 제안서", description: "VOD 단계별 패키지·기간권 + 실물 이커머스 + 국/영문 다국어 + 해외결제 통합" };

export default function Home() {
  return (
    <main className="min-h-screen lg:pl-60">
      <ProposalSidebar title="무술 VOD 플랫폼" />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><PlayCircle className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">무술 VOD 플랫폼</span>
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
          <Eyebrow>Martial Arts VOD · Global Commerce</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            무술 VOD 교육 · 용품 커머스 · 해외결제를 ·<br /><span className="gradient-text">하나의 글로벌 플랫폼으로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“Gracie University처럼, 무술 VOD 교육(단계별 패키지·기간권) · 실물 용품 이커머스 · 국/영문 다국어 · 해외결제를 하나의 회원·결제 기반 위에 통합한 글로벌 플랫폼을 구축”</b>하는 것으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">Vimeo Pro로 영상을 안전하게(무단다운 방지·도메인 제한) 보호하고, 국내 PG와 PayPal 이중 결제를 안정적으로 붙이며, 국문·영문 콘텐츠를 어긋남 없이 분리 노출하는 신뢰 구조</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "견적", v: "22,000,000원" },
              { k: "기간", v: "75일" },
              { k: "스택", v: "Next.js · Vimeo Pro" },
              { k: "핵심", v: "다국어 · VOD · 이중결제" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 기능을 <b className="text-ink">4개 모듈</b>로 나누어, 하나의 회원·결제 기반 위에 끊기지 않게 연결합니다. <span className="text-accent">회원·다국어 · VOD 교육/기간권 결제 · 용품 이커머스 · 게시판/통합 관리자.</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="다국어 설계부터 배포까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">다국어 IA·디자인 → 회원·다국어 기반 → VOD·Vimeo·기간권 결제 → 이커머스·이중 결제·주문 → 관리자·QA·배포</b> 다섯 단계로 흐릅니다. <span className="text-accent">회원·결제 기반을 먼저 세우고, 그 위에 VOD와 이커머스를 얹습니다.</span> 각 단계의 상태가 다음 단계로 어긋남 없이 이어지도록 설계하는 것이 이 시스템의 뼈대입니다.</p>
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
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">75일(약 11주)을 <b className="text-ink">착수~1개월 기획·디자인, 이후 개발·테스트·오픈</b>으로 나눕니다. <b className="text-ink">다국어·회원·결제 데이터 모델을 가장 앞단(W1–2)에 못박고</b>, 그 위에 VOD·이커머스를 순차로 얹어 후반 재작업을 막습니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 외부 연동(Vimeo Pro · 국내 PG · PayPal)의 심사·검수는 일정 변동 요인이 될 수 있어 해당 주차에 버퍼를 포함해 산정했습니다.</p>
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

            <ReportCircle label="주별 진행" sub="주차 누적">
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
          산출물: <b className="text-ink">화면 설계서 · 데이터 스키마 · 디자인 원본 · 원본 소스코드 일체 · 관리자 사용 매뉴얼</b>.
        </p>
        <p className="mt-3 rounded-[5px] border border-line bg-bg p-3 text-sm text-muted leading-relaxed max-w-3xl">
          <b className="text-ink">범위 참고</b>: 영상 스트리밍은 <b className="text-ink">Vimeo Pro 외부 솔루션 연동</b>으로 구현하며 자체 스트리밍 서버는 구축하지 않습니다. 안정성·무단다운 방지·비용효율을 위해 검증된 솔루션을 붙이는 방식입니다. 이커머스 배송은 <b className="text-ink">국내 배송 전용</b>으로 구성합니다.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · UX · 다국어 IA 설계 · 디자인 시안", v: "3,000,000", n: "국/영문 정보구조 · 전체 화면 기획 · 데이터 모델 · 브랜드 시안 확정" },
            { k: "회원 · 다국어 · 게시판", v: "3,500,000", n: "이메일 인증·SNS 로그인·등급 권한 · next-intl 국/영문 · 리뷰·Q&A" },
            { k: "VOD 교육 · Vimeo 연동 · 기간권 결제", v: "5,500,000", n: "Vimeo Pro 보안 플레이어 · 4~6단계 패키지 · 기간권 · 국내 PG + PayPal" },
            { k: "이커머스 · 국내 PG+PayPal · 주문", v: "5,500,000", n: "실물 상품·옵션·장바구니·주문·결제 · 배송 상태(결제완료/배송중/완료)" },
            { k: "통합 관리자 · QA · 배포", v: "4,500,000", n: "회원·주문·다국어 콘텐츠 통합 백오피스 · 통합 QA · UAT · 배포·인수" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">22,000,000원</span>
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
          <p>무술 VOD 교육·용품 커머스 글로벌 플랫폼 · 신규 구축 제안서</p>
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
