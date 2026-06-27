import {
  Server, Database, Layers, Lock, Cloud, GitBranch,
  Check, ArrowRight, ShieldCheck, Gauge, Send, LineChart,
  FileCheck, LayoutDashboard, Users, KeyRound, History,
  AlertTriangle, Activity, RefreshCw, ScrollText, FileSearch,
  Plug, BadgeCheck, Lightbulb, TrendingDown,
  ClipboardList, Palette, Boxes, ClipboardCheck,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";

const FEATURES = [
  {
    icon: LineChart, tag: "01 · Time-series API",
    title: "센서 데이터 시계열 조회 API",
    points: [
      "기존 MySQL 센서 데이터에 읽기 전용으로 연동",
      "기간(from/to)·차량(VIN) 기준 조회",
      "대용량 응답을 위한 페이지네이션·커서 처리",
      "OpenAPI(Swagger) 규격으로 명세 제공",
    ],
  },
  {
    icon: Send, tag: "02 · Realtime Webhook",
    title: "알람 실시간 전달 (Webhook)",
    points: [
      "알람 발생 시 고객사 엔드포인트로 Webhook 전송",
      "전송 실패 시 SQS 큐에 적재",
      "지수 백오프(exponential backoff)로 자동 재시도",
      "재시도 횟수·전송 결과를 로그로 추적",
    ],
  },
  {
    icon: FileCheck, tag: "03 · Schema Validation",
    title: "VIN · JSON 스키마 검증",
    points: [
      "VIN 형식·필수 필드 검증",
      "요청/응답 JSON 스키마 검증",
      "잘못된 데이터 차단 및 표준 에러 응답",
      "검증 실패 내역 기록",
    ],
  },
  {
    icon: Gauge, tag: "04 · Rate Limit & Retry",
    title: "Rate Limiting + Retry",
    points: [
      "고객사(API Key)별 호출량 제한(Rate Limiting)",
      "임계 초과 시 표준 429 응답 반환",
      "전송·호출 실패 시 자동 재시도",
      "고객사별 트래픽 모니터링과 연계",
    ],
  },
  {
    icon: LayoutDashboard, tag: "05 · Admin Console",
    title: "관리자 웹 (RBAC)",
    points: [
      "고객사·API Key / OAuth2 클라이언트 발급·정지",
      "역할 기반 접근 제어(RBAC)",
      "Swagger 샌드박스에서 API 직접 테스트",
      "호출 통계·트래픽 대시보드, Audit Log 조회",
    ],
  },
  {
    icon: Lock, tag: "06 · Security & Audit",
    title: "보안 · 로그 (SOC 대비)",
    points: [
      "HTTPS/TLS 전 구간 암호화",
      "KMS 기반 민감 데이터 암호화",
      "CloudWatch + S3에 1년 접근 로그 보관",
      "Git 형상관리 + Staging 환경 분리",
    ],
  },
];

const PIPELINE = [
  { step: "①", k: "조회", v: "MySQL 센서 데이터 read", icon: Database, color: "blue" as const },
  { step: "②", k: "검증", v: "VIN · JSON 스키마 검증", icon: ShieldCheck, color: "purple" as const },
  { step: "③", k: "전달", v: "REST 응답 · Webhook 전송", icon: Send, color: "green" as const },
  { step: "④", k: "추적", v: "Audit Log · 재시도 기록", icon: History, color: "blue" as const },
];

const CHALLENGE = [
  {
    icon: Lock, t: "데이터 무결성 · 전송 보안", s: "Integrity & Security",
    d: "TLS 전 구간 암호화와 KMS 기반 민감 데이터 암호화로 센서 데이터를 고객사에 안전하게 전달합니다.",
    color: "purple" as const,
  },
  {
    icon: FileSearch, t: "1년 접근 추적 (Audit Log)", s: "Auditability",
    d: "누가·언제·어떤 데이터를 호출했는지 모든 접근을 기록하고 1년간 조회할 수 있도록 보관합니다.",
    color: "blue" as const,
  },
  {
    icon: RefreshCw, t: "재시도 · Rate Limiting", s: "Resilience",
    d: "전송 실패는 SQS 큐와 지수 백오프로 자동 재시도하고, 고객사별 호출량을 제한해 시스템을 보호합니다.",
    color: "green" as const,
  },
];

const STACK = [
  { icon: Server, k: "백엔드 (API)", v: "Node.js (NestJS)" },
  { icon: Layers, k: "관리자 웹", v: "React (Next.js)" },
  { icon: Database, k: "데이터베이스", v: "기존 MySQL 연동" },
  { icon: Cloud, k: "클라우드 인프라", v: "AWS (ECS/EC2 · RDS · API GW · SQS)" },
  { icon: Lock, k: "로그 · 보안", v: "CloudWatch · S3 · KMS · ALB+ACM" },
  { icon: GitBranch, k: "API 문서 · CI/CD", v: "Swagger / OpenAPI · GitHub Actions" },
];

const TIMELINE = [
  { w: "1단계 · Day 1–14", t: "킥오프 · 요구사항 + API 규격서 · 인프라 설계", d: "요구사항 확정 · API 규격서(Swagger) 작성 · AWS 인프라 설계 확정" },
  { w: "2단계 · Day 15–25", t: "인프라 · 보안 구축", d: "VPC · TLS · KMS · CloudWatch/S3 로그 · Staging 환경 · GitHub Actions CI/CD 구성" },
  { w: "3단계 · Day 26–35", t: "REST API 개발", d: "센서 시계열 조회 · 알람 Webhook · 스키마 검증 · Rate Limiting · Retry 구현" },
  { w: "4단계 · Day 36–42", t: "관리자 웹 개발", d: "RBAC · 고객사/API Key 발급·정지 · Swagger 샌드박스 · 호출 통계 · Audit Log 조회" },
  { w: "5단계 · Day 43–53", t: "스테이징 통합 테스트", d: "Staging 환경에서 API·Webhook·재시도·권한·로그 전체 통합 테스트" },
  { w: "6단계 · Day 54–60", t: "최종 검수 · 배포 · 납품", d: "최종 검수 · 운영 배포 · 소스코드 및 산출물 일체 인계" },
];

const SCOPE_IN = [
  "AWS 인프라·보안 설계/구축 — VPC · TLS · KMS · CloudWatch/S3 로그 · Staging · CI/CD",
  "REST API — 센서 시계열 조회 · 알람 Webhook · 스키마 검증 · Rate Limiting · Retry",
  "알람 전달 — SQS 큐 + 지수 백오프 자동 재시도",
  "관리자 웹 — RBAC · 고객사/API Key·OAuth2 발급·정지 · Swagger 샌드박스",
  "모니터링 — 호출 통계·트래픽 대시보드 · 1년 Audit Log 조회",
  "기존 MySQL 센서 데이터 읽기 연동",
  "스테이징 통합 테스트 · 최종 운영 배포",
  "산출물 일체 — 소스코드(Git 이력) · Swagger · 화면 설계서 · 인프라 구성도 · DB ERD",
];

const ESTIMATE = [
  { k: "AWS 인프라 · 보안 설계/구축", v: "5,000,000", n: "VPC · TLS · KMS · 로그(CloudWatch/S3) · Staging · CI/CD" },
  { k: "REST API 개발", v: "5,500,000", n: "조회 · Webhook · 검증 · Rate Limiting · Retry" },
  { k: "관리자 웹 개발", v: "5,500,000", n: "RBAC · API Key · Swagger · 통계 · Audit Log" },
  { k: "통합 테스트 · 문서 · 납품", v: "2,000,000", n: "Swagger · 화면 설계서 · 인프라 구성도 · ERD" },
];

const SIMILAR = [
  {
    name: "Us-mil", tag: "외부 API 연동 · 모니터링", icon: Plug, color: "blue" as const,
    d: "외부 API 연동과 전송 재시도, Sync 로그 모니터링, 역할 기반 접근제어(RBAC)와 통계 대시보드를 구축한 사례.",
    match: "REST API · 재시도 · Audit Log · 호출 통계와 직결",
  },
  {
    name: "동행", tag: "RBAC · 관리자 콘솔", icon: Users, color: "purple" as const,
    d: "3중 역할 권한(RBAC)과 20개 이상의 관리자 페이지를 갖춘 운영 백오피스 구축.",
    match: "관리자 웹 · API Key 발급/정지 · 권한 관리에 대응",
  },
  {
    name: "예성", tag: "실시간 관제 · KPI", icon: Activity, color: "green" as const,
    d: "실시간 데이터 수집·관제와 KPI 대시보드를 구축한 사례.",
    match: "Webhook 실시간 전달 · 트래픽 모니터링에 대응",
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
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "주요 화면 디자인 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "실제 동작하는 테스트 버전(스테이징/APK)", chk: "데모를 시연하고, 직접 사용해 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 기능 · 연동 개발", icon: Plug, color: "blue" as const, out: "나머지 기능·외부 연동이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 배포본(또는 소스 코드), 사용 안내", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Server className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">B2B 센서 데이터 API</span>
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
          <Eyebrow>B2B SENSOR DATA API · SOC-READY</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            추적 가능하고, 끊기지 않는<br /><span className="gradient-text">B2B 센서 데이터 API</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            차량 센서 데이터를 B2B 고객사에 안전하게 전달하고, 운영자가 직접 고객사·API Key를 통제하며 모든 접근을 추적·재시도하는 <b className="text-ink font-semibold">SOC 대비 데이터 제공 인프라</b>를 AWS 위에 구축합니다.
          </p>
          <p className="mt-4 text-base text-muted max-w-3xl leading-relaxed">
            이 프로젝트는 단순 API가 아니라, 운영자가 고객사·API Key를 발급/통제하고 접근을 <b className="text-ink font-semibold">1년 추적·재시도</b>하는 데이터 제공 인프라로 이해했습니다. 공고가 강조한 <b className="text-ink font-semibold">무결성·보안·추적 가능한 견고한 백엔드/인프라</b>에 우선순위를 둡니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "60일" },
              { k: "견적", v: "18,000,000원" },
              { k: "스택", v: "NestJS · React · AWS" },
              { k: "핵심", v: "추적 · 재시도" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 과업 이해 · 핵심 난제 */}
      <Section id="understanding" eyebrow="Task Understanding" title="과업 이해 · 핵심 난제" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">데이터는 <b className="text-ink">조회 → 검증 → 전달 → 추적</b> 한 흐름으로 흐릅니다. 운영자가 고객사·API Key를 통제하고, 모든 접근이 기록·재시도되는 구조로 설계합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {PIPELINE.map((f) => (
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
          {CHALLENGE.map((f) => (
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

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">조회부터 추적까지 이어지는 <b className="text-ink">6개 모듈</b>을, 하나의 데이터 제공 흐름으로 연결합니다.</p>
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

      {/* 기술 구성 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 구성 & 관리자 대시보드 화면 시안" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
              공고에서 요구하신 구성을 그대로 따릅니다. 백엔드는 <b className="text-ink">Node.js(NestJS)</b>, 관리자 웹은 <b className="text-ink">React(Next.js)</b>로 구현하며, 기존 <b className="text-ink">MySQL</b> 센서 데이터에 읽기로 연동합니다. 모든 통신은 <b className="text-ink">TLS</b>로 암호화하고, 민감 데이터는 <b className="text-ink">KMS</b>로 보호하며, 접근·에러 로그는 <b className="text-ink">CloudWatch·S3에 1년</b> 보관해 추적 가능성을 확보합니다.
            </p>
          </div>

          {/* 관리자 대시보드 시안 */}
          <Phone label="관리자 대시보드 · API 운영 · Audit Log">
            <div className="bg-[#F5F5F5] p-3.5 text-left">
              {/* 헤더 */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-bold text-ink">API 운영 대시보드</p>
                  <p className="text-[10px] text-muted">운영자 콘솔 · 2026-06-26</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2 py-0.5 text-[8px] font-semibold text-accent"><ShieldCheck className="h-2.5 w-2.5" /> RBAC · Admin</span>
              </div>

              {/* 호출 통계 요약 */}
              <div className="mt-3 flex items-center gap-2 rounded-[5px] border border-primary/30 bg-primary/5 p-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><Activity className="h-4 w-4" /></span>
                <div className="flex-1">
                  <p className="text-[9px] font-bold text-ink">오늘 API 호출 1,284,930건</p>
                  <p className="text-[8px] text-muted">에러율 0.3% · 평균 응답 82ms</p>
                </div>
                <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[8px] font-semibold text-primary">LIVE</span>
              </div>

              {/* 고객사·API Key 테이블 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5 shadow-sm">
                <div className="mb-1 flex items-center gap-1 text-[8px] font-semibold text-ink"><KeyRound className="h-2.5 w-2.5 text-accent" /> 고객사 · API Key</div>
                <div className="grid grid-cols-[1fr_auto_auto] gap-x-2 text-[8px]">
                  <span className="text-muted">고객사</span>
                  <span className="text-right text-muted">상태</span>
                  <span className="text-right text-muted">호출량</span>
                  {[
                    { n: "모빌리티A", q: "활성", p: "482K", s: "ok" },
                    { n: "텔레매틱스B", q: "활성", p: "311K", s: "ok" },
                    { n: "파일럿C", q: "정지", p: "0", s: "fix" },
                    { n: "리서치D", q: "활성", p: "76K", s: "ok" },
                  ].map((r) => (
                    <div key={r.n} className="contents">
                      <span className="border-t border-line py-1 text-[10px] font-medium text-ink flex items-center gap-1">
                        {r.s === "fix" && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}{r.n}
                      </span>
                      <span className={`border-t border-line py-1 text-right text-[10px] tabular-nums ${r.s === "fix" ? "text-amber-700" : "text-emerald-700"}`}>{r.q}</span>
                      <span className="border-t border-line py-1 text-right text-[10px] font-semibold text-ink tabular-nums">{r.p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rate Limit 경고 */}
              <div className="mt-3 rounded-[5px] border border-amber-200 bg-amber-50 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-amber-700"><AlertTriangle className="h-2.5 w-2.5" /> Rate Limit 임박 — 1건</span>
                </div>
                <p className="mt-1.5 text-[10px] text-amber-800">모빌리티A 분당 호출 <span className="font-bold">92%</span> 도달 — 임계 시 429 응답</p>
                <div className="mt-2 flex gap-1.5">
                  <span className="flex-1 rounded-[4px] bg-primary py-1 text-center text-[8px] font-semibold text-white">한도 상향</span>
                  <span className="rounded-[4px] border border-amber-300 bg-white px-2 py-1 text-center text-[8px] font-semibold text-amber-700">유지</span>
                </div>
              </div>

              {/* Audit Log · 재시도 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-ink"><History className="h-2.5 w-2.5 text-accent" /> 최근 접근 · 재시도 로그</span>
                  <span className="text-[8px] text-muted">5건</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {[
                    { n: "GET /v1/sensors · 모빌리티A", v: "200 OK", c: "ok" },
                    { n: "Webhook 전송 · 텔레매틱스B", v: "재시도 2회", c: "red" },
                  ].map((m) => (
                    <div key={m.n} className="flex items-center justify-between">
                      <span className="text-[10px] font-medium text-ink">{m.n}</span>
                      <span className={m.c === "red"
                        ? "rounded-full bg-red-50 px-1.5 py-0.5 text-[8px] font-semibold text-red-600"
                        : "rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700"}>{m.v}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-1 rounded-[4px] bg-soft px-2 py-1 text-[8px] font-semibold text-muted">
                  <ScrollText className="h-2.5 w-2.5 text-accent" /> 모든 접근 기록은 1년간 보관 · 조회됩니다
                </div>
              </div>
            </div>
          </Phone>
        </div>
        <p className="mt-6 text-sm text-muted">* 위 화면은 핵심 운영 플로우(호출 통계 · 고객사/API Key · Rate Limit · Audit Log)를 보여주는 시안이며, 실제 디자인은 기획 확정 후 전체 화면으로 제작됩니다.</p>
      </Section>

      {/* 보안·운영 아키텍처 */}
      <Section id="reliability" eyebrow="Security & Operations" title="SOC 대비 보안 · 운영 아키텍처" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">SOC·ISMS 심사에 대비해 <b className="text-ink">견고한 보안·운영 아키텍처</b>를 구축합니다.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: KeyRound, t: "전 구간 암호화", s: "TLS · KMS", d: "HTTPS/TLS로 통신을 암호화하고, KMS로 키·민감 정보를 관리합니다. ALB+ACM으로 인증서를 운영합니다.", color: "purple" as const },
            { icon: ScrollText, t: "1년 로그 보관", s: "CloudWatch · S3", d: "모든 접근·에러 로그를 CloudWatch와 S3에 1년간 보관해 추적 가능성을 확보합니다.", color: "blue" as const },
            { icon: GitBranch, t: "안전한 배포 파이프라인", s: "Staging · CI/CD", d: "Staging 환경과 GitHub Actions CI/CD로 검증한 뒤 운영에 배포합니다.", color: "green" as const },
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
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고 마일스톤을 반영한 <b className="text-ink">60일 6단계</b>. 각 단계 종료 시 동작하는 결과물을 직접 보여드리고 확인을 받은 뒤 다음 단계로 넘어갑니다.</p>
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
      <Section id="scope" eyebrow="Scope" title="작업 범위 & 산출물" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-surface p-6">
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          산출물: <b className="text-ink">소스 코드 원본(Git 이력) · API 명세서(Swagger) · 관리자 웹 화면 설계서 · AWS 인프라 구성도 · DB ERD</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적 (범위 기반 산정)" effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-2xl leading-relaxed">총 <b className="text-ink">18,000,000원</b> · 기간 60일. 아래 항목 기준으로 산정했습니다.</p>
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
            <span className="text-base font-bold">합계</span>
            <span className="text-[18px] font-semibold gradient-text tabular-nums">18,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          산출물: <b className="text-ink">소스 코드 원본(Git 이력) · API 명세서(Swagger) · 관리자 웹 화면 설계서 · AWS 인프라 구성도 · DB ERD</b>.
        </p>
      </Section>

      {/* 유사 프로젝트 */}
      <Section id="similar" eyebrow="Similar Projects" title="유사 프로젝트" muted border effect={<GridPattern width={36} height={36} squares={[[3, 1], [9, 3], [13, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">이 과업의 핵심(REST API · 재시도 · RBAC · Audit Log · 모니터링)과 직접 맞닿은 구축 사례입니다.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {SIMILAR.map((f) => (
            <GlowCard key={f.name} customSize glowColor={f.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>
                    <h3 className="text-lg font-bold tracking-tight">{f.name}</h3>
                  </div>
                </div>
                <p className="mt-4 text-base text-muted leading-relaxed">{f.d}</p>
                <p className="mt-3 flex gap-2 text-sm text-ink"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span>{f.match}</span></p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 협업 */}
      <Section id="collaboration" eyebrow="Collaboration" title="협업 · 커뮤니케이션" effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
        <div className="grid sm:grid-cols-2 gap-5">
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
          <p>B2B 센서 데이터 REST API · 관리자 웹 신규 구축 제안서</p>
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

function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[28px] border-[6px] border-[#1A1726] bg-white shadow-2xl">
        <div className="relative flex items-center justify-center bg-[#1A1726] py-2">
          <span className="h-1.5 w-16 rounded-full bg-white/25" />
        </div>
        {children}
        <div className="flex items-center justify-center bg-white py-2.5">
          <span className="h-1 w-24 rounded-full bg-[#1A1726]/20" />
        </div>
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}
