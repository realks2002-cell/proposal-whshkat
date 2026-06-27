import {
  BarChart3, FlaskConical, ScrollText, Users, Bell, Check, ArrowRight,
  ShieldCheck, Lock, Server, Database, Search, CheckCircle2,
  Clock, Layers, BadgeCheck, RefreshCw, TrendingDown, Lightbulb, AlertTriangle,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";

const FEATURES = [
  {
    icon: BarChart3, tag: "01 · Central Control",
    title: "중앙 관제 대시보드",
    points: [
      "전국 검사소별 데이터 취합 현황 실시간 그래프 표출",
      "검사소별 시료 분석 진행도 통계 수치 표출",
      "기간별·지역별·검사소별 조건 검색 및 데이터 필터링",
      "전국 현황을 한 화면에서 파악하는 단일 관제 뷰",
    ],
  },
  {
    icon: FlaskConical, tag: "02 · Sample Tracking",
    title: "실시간 시료 추적 시스템",
    points: [
      "접수 → 분석중 → 분석완료 → 결과완료 단계별 상태 변경 버튼",
      "개별 시료 고유 식별 번호 자동 채번 로직",
      "시료 번호 검색으로 현재 처리 상태 실시간 조회",
      "전체 이력 타임라인 뷰 제공",
    ],
  },
  {
    icon: ScrollText, tag: "03 · Audit & Access",
    title: "분석 기록 연속성 & 권한 분리",
    points: [
      "데이터 입력·수정·삭제 일시 및 작업자 계정 전수 로그 기록",
      "중앙관리자 ↔ 지역 검사소 입력요원 화면·데이터 접근 권한 분리",
      "Supabase RLS로 검사소 간 데이터 물리적 격리",
      "감사 로그 기간 조회 및 내보내기",
    ],
  },
  {
    icon: Users, tag: "04 · HR & Equipment",
    title: "인적 자원 및 장비 통합 관리",
    points: [
      "전국 분석 요원 이름·소속 DB 구축 및 관리",
      "분석 요원별 출퇴근 기록 입력 및 근무 이력 관리",
      "필수 교육 이수 체크표 및 증빙 파일 업로드",
      "각 검사소 장비명·시리얼 번호·점검 일자 관리",
    ],
  },
  {
    icon: Bell, tag: "05 · Notification & Results",
    title: "알림 및 결과 연동 시스템",
    points: [
      "분석 완료 상태 변경 시 시스템 내 알림 자동 발생",
      "결과 확인 대상자 연락처로 SMS 자동 발송 (Solapi)",
      "URL 클릭으로 외부인이 결과를 확인하는 전용 웹 페이지",
      "SMS 발송 이력 및 열람 여부 추적 로그",
    ],
  },
];

const FLOW = [
  { step: "①", k: "접수", v: "시료 접수 + 고유 번호 채번", icon: FlaskConical, color: "blue" as const },
  { step: "②", k: "분석중", v: "검사소 입력요원 분석 진행", icon: Clock, color: "purple" as const },
  { step: "③", k: "분석완료", v: "결과 입력 + SMS 발송", icon: Bell, color: "green" as const },
  { step: "④", k: "결과완료", v: "외부 열람 페이지 활성화", icon: CheckCircle2, color: "purple" as const },
];

const DESIGN_POINTS = [
  {
    icon: ShieldCheck, t: "3계층 권한 분리", s: "RLS 강제 격리",
    d: "중앙관리자(전국 조회)·검사소 입력요원(자기 소 데이터만)·외부 열람자(토큰 1건만) — Supabase RLS로 DB 행 수준에서 강제해 코드 버그로 권한이 뚫리는 경우를 원천 차단합니다.",
    color: "blue" as const,
  },
  {
    icon: ScrollText, t: "전수 감사 로그 설계", s: "Audit Trail",
    d: "모든 데이터 변경(입력·수정·삭제)에 작업자 계정·일시를 자동 기록합니다. '누가 언제 무엇을 바꿨는가'를 언제든 조회·내보낼 수 있어 검사 기록의 법적 연속성을 확보합니다.",
    color: "green" as const,
  },
  {
    icon: Search, t: "토큰 기반 외부 열람", s: "Shareable Result Page",
    d: "결과 확인 대상자에게 고유 토큰 URL을 SMS로 발송합니다. 로그인 없이 해당 시료 결과 1건만 조회 가능하며, 토큰 만료·무효화로 외부 노출을 관리합니다.",
    color: "purple" as const,
  },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js + TypeScript" },
  { icon: BarChart3, k: "차트·시각화", v: "Recharts" },
  { icon: Database, k: "백엔드·DB·인증", v: "Supabase (Auth · RLS · Realtime)" },
  { icon: Bell, k: "SMS 발송", v: "Solapi" },
  { icon: Server, k: "인프라·배포", v: "Vercel + Supabase Cloud" },
  { icon: Lock, k: "보안·권한", v: "RLS 3계층 접근 분리" },
];

const TIMELINE = [
  { w: "M1 · Day 1–16", t: "상세 기획 · DB 설계 · 디자인 시안", d: "전국 검사소 데이터 모델·상태 FSM·권한 분리 스키마 설계 · 전체 화면 기획 · 디자인 시안 확정" },
  { w: "M2 · Day 17–42", t: "중앙 관제 대시보드 + 시료 추적 시스템", d: "전국 현황 실시간 차트·필터링 대시보드 · 고유 번호 채번·상태 FSM · 검사소별 RLS 격리 · 시료 검색 조회" },
  { w: "M3 · Day 43–62", t: "감사 로그 + RBAC + HR·장비 관리", d: "입력·수정·삭제 전수 감사 로그 · 중앙관리자/검사소 권한 분리 UI · 분석요원 출퇴근·교육 이수·장비 관리 모듈" },
  { w: "M4 · Day 63–76", t: "SMS 알림 API + 외부 결과 열람 페이지", d: "Solapi SMS 자동 발송 · 토큰 기반 비로그인 결과 페이지 · 발송 이력·열람 추적 로그" },
  { w: "M5 · Day 77–90", t: "통합 QA + Vercel 배포 + 매뉴얼 + 핸드오버", d: "전 기능 통합 QA · Vercel 프로덕션 배포 · 관리자/검사소 사용자 매뉴얼 · 소스코드 원본 일체 인계" },
];

const SCOPE_IN = [
  "상세 기획 — 전체 화면 기획 + 3계층 권한 DB 설계 + 화면 설계서",
  "UI/UX 디자인 — 중앙관리자·검사소 웹 화면 디자인 + 디자인 원본 파일",
  "중앙 관제 대시보드 — 전국 현황 실시간 차트·필터·통계",
  "실시간 시료 추적 — 상태 FSM·고유 번호 채번·시료 검색 조회",
  "감사 로그 + RBAC — 전수 기록 로그·3계층 권한 분리",
  "HR·장비 통합 관리 — 분석요원·출퇴근·교육 이수·장비 모듈",
  "SMS API + 외부 결과 페이지 — Solapi 연동·토큰 기반 비로그인 열람",
  "Vercel 배포 + 시스템 아키텍처·DB 설계서 + 소스코드 + 매뉴얼",
];

const ESTIMATE = [
  { k: "상세 기획 · DB 설계 · 디자인 시안 (M1)", v: "3,000,000", n: "전체 화면 기획 · 3계층 권한 스키마 · 상태 FSM 설계" },
  { k: "중앙 관제 대시보드 + 실시간 시료 추적 (M2)", v: "5,500,000", n: "전국 현황 차트·필터 · 고유번호 채번 · 상태 FSM · RLS 격리" },
  { k: "감사 로그 + RBAC + HR·장비 관리 (M3)", v: "4,500,000", n: "전수 감사 로그 · 권한 분리 UI · 출퇴근·교육·장비 모듈" },
  { k: "SMS 알림 API + 외부 결과 열람 페이지 (M4)", v: "3,000,000", n: "Solapi 연동 · 토큰 기반 비로그인 결과 페이지" },
  { k: "통합 QA + 배포 + 매뉴얼 + 핸드오버 (M5)", v: "3,000,000", n: "전 기능 통합 QA · Vercel 배포 · 산출물 일체 인계" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

function Dashboard({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[10px] border border-line shadow-xl">
        <div className="flex items-center justify-between bg-[#273F4F] px-4 py-2.5">
          <span className="text-[12px] font-semibold text-white">시료 분석 중앙 관제 시스템</span>
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
        </div>
        {children}
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><FlaskConical className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">시료 분석 관제 시스템</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden border-b border-line">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 시료 분석 결과 관제 및 실시간 추적 정보관리시스템</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            전국 검사소 시료 분석·관제<br /><span className="gradient-text">통합 웹 플랫폼 구축</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">"전국 검사소에서 NAS·수기 없이 분석 결과를 웹 단일 창구로 실시간 취합하고, 시료 한 건마다 접수→결과완료 상태를 추적하는 것"</b>으로 이해했습니다.
            검사소 입력요원은 자기 소 데이터만, 중앙관리자는 전국을 보는 <b className="text-ink font-semibold">3계층 권한 분리</b>, SMS 발송 후 외부인이 URL 하나로 결과를 조회하는 <b className="text-ink font-semibold">토큰 기반 열람 페이지</b>가 이 시스템의 핵심 차별점입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "90일" },
              { k: "견적", v: "19,000,000원" },
              { k: "스택", v: "Next.js · Supabase" },
              { k: "핵심", v: "3계층 권한 분리" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">관제 대시보드부터 SMS 결과 발송까지 이어지는 <b className="text-ink">5개 모듈</b>을, 하나의 데이터 흐름으로 연결합니다.</p>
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

      {/* 시료 추적 흐름 + 설계 핵심 */}
      <Section id="flow" eyebrow="Sample Flow & Design Principles" title="시료 추적 흐름 & 설계 핵심" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">모든 시료는 <b className="text-ink">접수 → 분석중 → 분석완료 → 결과완료</b> 한 흐름으로 추적됩니다. 단계가 바뀔 때마다 상태가 기록되고, 결과완료 시 SMS가 자동 발송됩니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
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
        <div className="grid md:grid-cols-3 gap-5">
          {DESIGN_POINTS.map((f) => (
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

      {/* 기술 스택 + 대시보드 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 관제 화면 시안" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="grid sm:grid-cols-2 gap-3">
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
            <p className="mt-5 text-base text-muted leading-relaxed">
              공고에서 스택을 열어두신 만큼, <b className="text-ink">Next.js + Supabase</b> 조합을 제안합니다. Supabase Realtime으로 전국 검사소 데이터를 실시간 집계하고, <b className="text-ink">RLS(행 수준 보안)</b>로 검사소 간 데이터를 물리적으로 분리합니다. SMS는 <b className="text-ink">Solapi</b>로 연동하며, 국내 최대 점유율의 안정적인 발송 품질을 확보합니다.
            </p>
          </div>

          <Dashboard label="관제 대시보드 · 시료 현황 시안">
            <div className="bg-[#F5F5F5] p-3.5 text-left">
              {/* 검색바 */}
              <div className="flex gap-2 mb-3">
                <div className="flex-1 flex items-center gap-2 rounded-[5px] border border-line bg-white px-2.5 py-1.5">
                  <Search className="h-3 w-3 text-muted shrink-0" />
                  <span className="text-[10px] text-muted">시료 번호 검색 (SMP-2026-XXXX)</span>
                </div>
                <span className="rounded-[5px] border border-line bg-white px-2 py-1.5 text-[9px] text-muted font-medium">전국</span>
                <span className="rounded-[5px] border border-line bg-white px-2 py-1.5 text-[9px] text-muted font-medium">2026-06</span>
                <span className="rounded-[5px] border border-line bg-white px-2 py-1.5 text-[9px] text-muted font-medium">전체 상태</span>
              </div>

              {/* KPI 4칸 */}
              <div className="grid grid-cols-4 gap-2 mb-3">
                {[
                  { l: "전체 시료", v: "248", c: "text-ink" },
                  { l: "분석중", v: "43", c: "text-blue-600" },
                  { l: "분석완료", v: "89", c: "text-violet-600" },
                  { l: "결과완료", v: "116", c: "text-emerald-600" },
                ].map((kpi) => (
                  <div key={kpi.l} className="rounded-[5px] border border-line bg-white p-2 text-center">
                    <p className="text-[8px] text-muted">{kpi.l}</p>
                    <p className={`text-[16px] font-bold tabular-nums ${kpi.c}`}>{kpi.v}</p>
                  </div>
                ))}
              </div>

              {/* 시료 현황 테이블 */}
              <div className="rounded-[5px] border border-line bg-white p-2.5 shadow-sm mb-3">
                <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-3 text-[8px] text-muted mb-1.5 pb-1.5 border-b border-line">
                  <span>시료번호</span>
                  <span>검사소</span>
                  <span>접수일</span>
                  <span>상태</span>
                </div>
                {[
                  { id: "SMP-2026-0248", lab: "서울동부", date: "06/24", status: "결과완료", badge: "bg-emerald-50 text-emerald-700", dot: false },
                  { id: "SMP-2026-0247", lab: "부산검사소", date: "06/24", status: "분석중", badge: "bg-blue-50 text-blue-700", dot: true },
                  { id: "SMP-2026-0246", lab: "대전중부", date: "06/23", status: "분석완료", badge: "bg-violet-50 text-violet-700", dot: false },
                  { id: "SMP-2026-0245", lab: "광주검사소", date: "06/23", status: "접수", badge: "bg-amber-50 text-amber-700", dot: false },
                ].map((row) => (
                  <div key={row.id} className="grid grid-cols-[1fr_auto_auto_auto] gap-x-3 items-center py-1.5 border-b border-line last:border-0">
                    <span className="text-[9px] font-mono font-medium text-ink">{row.id}</span>
                    <span className="text-[9px] text-muted">{row.lab}</span>
                    <span className="text-[9px] text-muted tabular-nums">{row.date}</span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${row.badge}`}>
                      {row.dot && <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />}
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* SMS 발송 카드 */}
              <div className="rounded-[5px] border border-emerald-200 bg-emerald-50 px-2.5 py-2 flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                <p className="text-[9px] font-semibold text-emerald-800">SMP-2026-0248 결과완료 · SMS 발송됨</p>
              </div>
            </div>
          </Dashboard>
        </div>
        <p className="mt-6 text-sm text-muted">* 위 화면은 핵심 플로우(관제 대시보드 · 시료 현황 · SMS 알림)를 보여주는 시안이며, 실제 디자인은 기획 확정 후 전체 화면으로 제작됩니다.</p>
      </Section>

      {/* 신뢰성 */}
      <Section id="reliability" eyebrow="Reliability & Security" title="데이터 격리와 감사 추적 — 안전장치" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Lock, t: "검사소 간 완전 격리", s: "Supabase RLS", d: "중앙관리자·검사소 입력요원·외부 열람자 3계층을 Supabase RLS 행 수준 보안으로 격리합니다. 코드 버그로 타 검사소 데이터가 노출되는 경우를 원천 차단합니다.", color: "blue" as const },
            { icon: ScrollText, t: "전수 감사 로그", s: "Audit Trail", d: "모든 데이터 입력·수정·삭제에 작업자 계정과 일시를 자동 기록합니다. '누가 언제 무엇을 바꿨는가'를 언제든 조회·내보낼 수 있어 분석 기록의 법적 연속성을 확보합니다.", color: "green" as const },
            { icon: AlertTriangle, t: "SMS 발송 실패 대응", s: "Delivery Reliability", d: "Solapi SMS 발송 결과(성공·실패·열람 여부)를 DB에 기록합니다. 발송 실패 시 재발송 흐름을 제공하고, 관리자가 발송 이력을 한눈에 조회할 수 있습니다.", color: "purple" as const },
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

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정(90일)에 맞춘 5단계. <b className="text-ink">DB 스키마와 권한 분리 설계를 M1에 못박아</b> 후반 재작업을 방지합니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
      </Section>

      {/* 범위 */}
      <Section id="scope" eyebrow="Scope" title="작업 범위 & 산출물" effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-surface p-6">
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          산출물: <b className="text-ink">요구사항 정의서 · 화면 설계서 · 시스템 아키텍처 및 DB 설계서 · UI/UX 디자인 원본 파일 · 소스코드 원본 일체 · 관리자/검사소 사용자 매뉴얼</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적 (범위 기반 산정)" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-2xl leading-relaxed">총 <b className="text-ink">19,000,000원</b>. 각 항목은 결과물 기준으로 산정했으며, '범위가 흐릿한 초저가 → 추가비용 분쟁'을 막아 양측 모두에 안전합니다.</p>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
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
            <span className="text-base font-bold">최종 금액 <span className="text-sm font-normal text-muted">· 납품 후 2주 무상 안정화 포함</span></span>
            <span className="text-[18px] font-semibold gradient-text tabular-nums">19,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          * Solapi SMS API 사용료 등 외부 서비스 실비와 서버·도메인 인프라는 별도입니다. 요구사항 정의서와 현재 NAS 파일 구조 자료를 제공해 주시면 데이터 마이그레이션 계획을 빠르게 수립합니다.
        </p>
      </Section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>시료 분석 결과 관제 및 실시간 추적 정보관리시스템 · 신규 구축 제안서</p>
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
    <section id={id} className={`relative overflow-hidden ${muted ? "bg-white/55 backdrop-blur-sm" : ""} ${border ? "border-y border-line" : ""}`}>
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
