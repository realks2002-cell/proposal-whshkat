import {
  Check, ArrowRight, Layers, Server,
  Boxes, Users, MessageSquare, Database,
  Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/screens/formfactory";
import { ProposalSidebar } from "@/components/proposal-sidebar";

export const metadata = { title: "FORMFACTORY 백엔드 구축 제안서", description: "완성된 프론트(Vanilla JS)의 LocalStorage를 REST API·PostgreSQL·AWS S3로 1:1 치환하는 순수 백엔드 신규 구축 — 파손 제로 목표, 2GB S3 다이렉트 업로드·코어 보안·관리자 API" };

const FEATURES = [
  {
    icon: Server, tag: "01 · REST API",
    title: "LocalStorage → REST API 25개 1:1 치환",
    points: [
      "완성된 프론트의 LocalStorage 읽기·쓰기를 fetch() 호출로 무손상 교체",
      "주문·설계·서면·회원 등 도메인별 25개 엔드포인트 설계 (GET/POST/PUT/DELETE)",
      "PostgreSQL 트랜잭션·행 락(Row Lock)으로 동시 저장 시 데이터 정합성 보장",
      "REST API 명세서(Swagger/OpenAPI)로 프론트 바인딩 지점을 1:1 문서화",
    ],
  },
  {
    icon: Database, tag: "02 · S3 Upload",
    title: "2GB 다이렉트 업로드 (브라우저 → S3)",
    points: [
      "Presigned URL로 대용량 파일을 서버 경유 없이 브라우저에서 S3로 직접 전송",
      "2GB 대용량도 서버 메모리·대역폭 부담 없이 안정 업로드",
      "UUID v4 파일 키·MIME 타입 검증으로 위조·덮어쓰기 차단",
      "다운로드 시 Content-Disposition으로 원본 파일명·안전한 내려받기 제어",
    ],
  },
  {
    icon: ShieldCheck, tag: "03 · Core Security",
    title: "코어 보안 다중 방어",
    points: [
      "UUID v4 식별자 · MIME 검증 · Content-Disposition으로 파일 계층 방어",
      "Rate Limit으로 무차별 요청·어뷰징 차단, 트랜잭션 락으로 이중 처리 방지",
      "개인정보 30일 블라인드 처리 · 응답 필드 마스킹으로 민감정보 노출 최소화",
      "JWT 인증으로 API·관리자 영역 접근 통제",
    ],
  },
  {
    icon: LayoutDashboard, tag: "04 · Admin & Notify",
    title: "관리자 10탭 대시보드 API · 알림",
    points: [
      "10개 탭(주문·설계·회원·정산 등) 대시보드를 지탱하는 조회·집계 API",
      "비즈뿌리오 알림톡 발송 + 실패 시 SMS 자동 Fallback으로 도달률 확보",
      "실시간 알림 + 폴링 동기화로 프론트가 최신 상태를 끊김 없이 반영",
      "관리자 조작 이력·상태 변경을 서버에서 일관되게 기록",
    ],
  },
];

const FLOW = [
  { step: "①", k: "브라우저 fetch()", v: "기존 프론트가 LocalStorage 대신 REST API 호출", icon: Layers, color: "blue" as const },
  { step: "②", k: "인증 · 검증", v: "JWT · Rate Limit · 입력 검증 통과", icon: ShieldCheck, color: "green" as const },
  { step: "③", k: "트랜잭션 처리", v: "PostgreSQL 트랜잭션·행 락으로 정합성 보장", icon: Database, color: "purple" as const },
  { step: "④", k: "S3 다이렉트 업로드", v: "Presigned URL로 브라우저→S3 직접 전송", icon: Server, color: "blue" as const },
  { step: "⑤", k: "폴링 실시간 동기화", v: "최신 상태를 프론트에 끊김 없이 반영", icon: Activity, color: "green" as const },
];

const STACK = [
  { icon: Server, k: "백엔드 · API", v: "Node.js + Express · REST 25개" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL (AWS RDS)" },
  { icon: Boxes, k: "파일 스토리지", v: "AWS S3 · Presigned 다이렉트" },
  { icon: ShieldCheck, k: "인증 · 보안", v: "JWT · Rate Limit · UUID v4 · 트랜잭션 락" },
  { icon: Plug, k: "인프라", v: "AWS EC2 / RDS / S3" },
  { icon: MessageSquare, k: "알림", v: "비즈뿌리오 알림톡 + SMS Fallback" },
];

const TIMELINE = [
  { w: "W1 · Day 1–7", t: "DB 스키마 설계 · ERD · 서버 프로토타입", d: "기존 프론트 소스·프로토콜 명세를 열람해 데이터 모델을 확정하고, ERD 작성 후 서버 프로토타입(엔드포인트 골격)을 세웁니다." },
  { w: "W2 · Day 8–14", t: "코어 연동 ① — 데이터 REST API · 인증", d: "주문·설계·서면 등 핵심 REST API로 LocalStorage를 1:1 치환하고, JWT 인증을 붙입니다." },
  { w: "W3 · Day 15–21", t: "코어 연동 ② — S3 업로드 · 보안 · 관리자 API", d: "2GB S3 Presigned 다이렉트 업로드, 코어 보안 다중 방어, 관리자 10탭 대시보드 API·알림을 구현합니다." },
  { w: "W4 · Day 22–30", t: "통합 테스트(파손 제로 QA) · 검수 · 배포", d: "완성 프론트를 붙여 전 화면 파손 제로 QA를 수행하고, 보안 점검·고객 검수 후 AWS 배포·소스코드(GitHub) 인계까지 마칩니다." },
];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률·일정·이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 커밋·완료 항목·체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ShieldAlert, t: "품질·리스크 가시화", d: "지연·리스크를 숨기지 않고 조기에 공유해 함께 대응합니다." },
];

const WEEK_BARS = [40, 58, 72, 81, 92, 100];
const STAGE_BARS = [
  { k: "스키마·ERD", v: 100 },
  { k: "API개발", v: 78 },
  { k: "보안·업로드", v: 55 },
  { k: "QA", v: 22 },
  { k: "배포", v: 0 },
];

const SCOPE_IN = [
  "DB 스키마 설계 + ERD",
  "REST API 25개 — LocalStorage 전면 치환",
  "2GB S3 Presigned 다이렉트 업로드",
  "코어 보안 다중 방어 (UUID·MIME·Rate Limit·트랜잭션 락·마스킹)",
  "JWT 인증 · 관리자 10탭 대시보드 API",
  "비즈뿌리오 알림톡 + SMS Fallback · 실시간/폴링 동기화",
  "AWS 배포 (EC2 / RDS / S3)",
  "백엔드 원본 소스코드 일체 (GitHub 이관)",
];

const SCOPE_OUT = [
  "프론트엔드 개발 (완성본 무손상 활용 — 신규 개발 없음)",
  "기획 · UI/UX 디자인 · 퍼블리싱",
  "프레임워크 전환 (기존 Vanilla JS 유지)",
  "PG 결제 연동",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "만들 범위와 일정을 함께 검토하고 합의합니다." },
  { n: "2단계", t: "데이터 스키마 · API 명세 확정", icon: Database, color: "purple" as const, out: "ERD, REST API 명세서(Swagger)", chk: "데이터 모델과 API 규격을 함께 확정한 뒤 구현에 들어갑니다." },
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
      <ProposalSidebar title="FORMFACTORY 백엔드 구축" />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Server className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">FORMFACTORY</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">백엔드 구축 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · FORMFACTORY 백엔드 신규 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            완성된 프론트엔드에,<br /><span className="gradient-text">무너지지 않는 백엔드를 그대로 이어붙입니다</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“완성된 프론트(Vanilla JS)의 LocalStorage를 REST API·PostgreSQL·AWS S3로 1:1 치환하는 것”</b>으로 이해했습니다.
            진짜 관건은 새 기능이 아니라, <b className="text-ink font-semibold">완성 프론트를 한 곳도 깨뜨리지 않는 무손상 fetch 바인딩과, 2GB 다이렉트 업로드·코어 보안</b>입니다. 그래서 목표는 단 하나 — <b className="text-ink font-semibold">파손 제로</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "30일" },
              { k: "견적", v: "400만원" },
              { k: "스택", v: "Node · PostgreSQL · S3" },
              { k: "핵심", v: "파손 제로" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">백엔드를 <b className="text-ink">4개 모듈</b>로 나눠, 완성된 프론트가 기대하는 데이터 계약을 그대로 채웁니다. <span className="text-accent">REST API · S3 다이렉트 업로드 · 코어 보안 · 관리자/알림</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="브라우저 fetch()부터 S3까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">기존 프론트의 한 번의 요청은 <b className="text-ink">① fetch → ② 인증·검증 → ③ 트랜잭션 → ④ S3 업로드 → ⑤ 동기화</b> 다섯 단계로 흐릅니다. <span className="text-accent">LocalStorage가 하던 일을 이 흐름이 정확히 대체합니다.</span> 각 단계의 상태가 어긋나지 않게 잇는 것이 이 백엔드의 뼈대입니다.</p>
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
      <Section id="stack" eyebrow="Stack & Architecture" title="기술 스택 & 아키텍처" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
        <p className="mt-6 text-sm text-muted">* 산출물인 REST API 명세(Swagger)와 데이터 흐름 예시입니다. 화면(프론트)은 완성본을 그대로 사용하며, 본 과업 범위가 아닙니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">30일 4단계. <b className="text-ink">DB 스키마·ERD를 가장 앞단(W1)에 못박아</b> 후반 재작업과 프론트 파손을 막습니다. 각 단계 종료 시 동작하는 API를 명세와 함께 보여드리고 검수합니다.</p>
        <p className="mb-8 flex items-start gap-2 text-sm text-muted max-w-3xl rounded-[5px] bg-soft p-3"><ClipboardList className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> <span><b className="text-ink">킥오프 선결 조건:</b> 정확한 무손상 치환을 위해 착수 시 <b className="text-ink">완성된 프론트 소스와 기존 프로토콜(LocalStorage 키·데이터 구조) 명세 열람</b>이 필요합니다.</span></p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 비즈뿌리오 알림톡 템플릿은 사전 심사(영업일 소요)가 필요한 외부 종속 요소로, 해당 주차에 버퍼를 포함해 산정했습니다.</p>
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
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 포함 범위</p>
            <ul className="grid gap-y-2.5">
              {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
            </ul>
          </div>
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><ShieldAlert className="h-4 w-4 text-muted" /> 범위 밖 (제외)</p>
            <ul className="grid gap-y-2.5">
              {SCOPE_OUT.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><span className="shrink-0 mt-0.5 text-muted">–</span> {s}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">백엔드 원본 소스코드 일체(GitHub 이관) · ERD · REST API 명세서(Swagger)</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "DB 스키마 설계 · ERD · 서버 프로토타입 (W1)", v: "700,000", n: "프론트 소스·프로토콜 명세 열람 · 데이터 모델 확정 · 엔드포인트 골격" },
            { k: "REST API 25개 — LocalStorage 치환 · 인증", v: "1,200,000", n: "도메인별 25개 엔드포인트 · 트랜잭션 정합성 · JWT 인증" },
            { k: "2GB S3 다이렉트 업로드 · 코어 보안 다중 방어", v: "1,100,000", n: "Presigned 업로드 · UUID·MIME·Rate Limit·트랜잭션 락·마스킹" },
            { k: "관리자 10탭 대시보드 API · 알림 · 폴링 동기화", v: "600,000", n: "집계 조회 API · 비즈뿌리오 알림톡+SMS Fallback · 실시간 동기화" },
            { k: "통합 테스트(파손 제로 QA) · AWS 배포 · 핸드오버", v: "400,000", n: "전 화면 파손 제로 QA · 보안 점검 · EC2/RDS/S3 배포 · 소스 인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">4,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">기획·디자인·퍼블리싱·프론트 개발이 없는 <b className="text-ink">순수 백엔드 공수</b>만 정밀 RFP 기준으로 산정한 금액입니다.</p>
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
          <p>FORMFACTORY · 백엔드(REST API · PostgreSQL · S3) 신규 구축 제안서</p>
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
