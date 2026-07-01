import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, Database,
  Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Boxes, tag: "01 · Fix",
    title: "헬퍼 등록 오류 수정",
    points: [
      "회원가입·프로필 입력 중 화면 전환 오류 지점 재현·특정",
      "등록 클릭 시 프로필 데이터가 서버에 저장되도록 저장 로직 복구",
      "요청/응답 정합성·프론트 상태 전이 수정",
      "실패 시 서버 에러코드별 정확한 사유 안내 예외처리",
    ],
  },
  {
    icon: Layers, tag: "02 · Fix",
    title: "카테고리 기능 정상화",
    points: [
      "테스트용 하드코딩 카테고리 강제 삭제",
      "실서비스용 카테고리 DB 재정의·실데이터 시딩",
      "사용자/관리자 화면에 정상 연결",
      "관리자 웹에서 추가·수정·삭제(CRUD) 연동 구현",
    ],
  },
  {
    icon: Database, tag: "03 · Fix",
    title: "관리자 매칭 기록 실시간 갱신",
    points: [
      "테스트 서버 DB 연동을 운영 DB로 단일화",
      "서버 분리로 생긴 데이터 불일치 제거",
      "사용자 웹 매칭 기록을 실시간 수신",
      "관리자 목록에 즉시 반영되는 단일 DB 구조 확립",
    ],
  },
  {
    icon: BadgeCheck, tag: "04 · Fix",
    title: "거래 완료·리뷰 복구",
    points: [
      "헬퍼·유저 양측 화면에 거래 완료 버튼 구현",
      "매칭 상태값을 '완료'로 전환해 플로우 마감",
      "유실된 리뷰 작성·조회 팝업 UI 복구",
      "거래완료 건에 한해 별점+텍스트 리뷰 저장",
    ],
  },
];

const FLOW = [
  { step: "①", k: "헬퍼 등록", v: "프로필 저장 정상화", icon: Layers, color: "blue" as const },
  { step: "②", k: "요청·매칭", v: "카테고리 기반 매칭", icon: Boxes, color: "green" as const },
  { step: "③", k: "매칭 성사", v: "관리자 실시간 기록", icon: Database, color: "purple" as const },
  { step: "④", k: "거래 완료", v: "양측 확인·상태 전환", icon: Server, color: "blue" as const },
  { step: "⑤", k: "상호 리뷰", v: "별점+텍스트 저장", icon: BarChart3, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "React.js — 사용자 웹·관리자 웹" },
  { icon: Server, k: "백엔드", v: "Node.js — 기존 구조·컨벤션 유지" },
  { icon: Database, k: "데이터베이스", v: "MySQL — 단일 DB 구조 확립" },
  { icon: Server, k: "인프라", v: "AWS — RDS/EC2 기존 환경 유지" },
  { icon: ShieldCheck, k: "작업 방식", v: "최소 침습 수정 — 기존 코드 존중" },
  { icon: ClipboardList, k: "산출물", v: "최신 소스코드 + 수정 내역 보고서" },
];

const TIMELINE = [
  { w: "W1 · Day 1–4", t: "코드 인수 · 4개 이슈 근본 원인 진단", d: "3종 소스코드·DB 접근, 환경 세팅, 4개 오류 재현·원인 진단 리포트" },
  { w: "W1–2 · Day 5–8", t: "1차 수정 — 헬퍼 등록 · 카테고리", d: "헬퍼 등록 저장 로직·예외처리 복구 + 카테고리 하드코딩 제거·관리자 CRUD" },
  { w: "W2 · Day 9–11", t: "DB 경로 단일화 · 매칭 실시간", d: "관리자 DB 연동 운영 DB로 통일 + 매칭 기록 실시간 반영·불일치 정리" },
  { w: "W2–3 · Day 12–13", t: "거래 완료 · 리뷰 복구", d: "양측 거래완료 버튼·상태 전환 + 리뷰 팝업 UI 복구·별점/텍스트 저장" },
  { w: "W3 · Day 14–15", t: "통합 회귀 검증 · UAT · 납품", d: "전체 사이클 회귀 검증 · 고객 UAT · 최신 소스코드 + 수정 내역 보고서 인계" },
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
  "기존 3종 소스코드(백엔드·사용자 웹·관리자 웹) 구조 분석·오류 원인 진단",
  "헬퍼 등록 오류 수정 — 저장 로직·예외처리 복구",
  "카테고리 정상화 — 하드코딩 제거·DB 재정의·관리자 CRUD",
  "관리자 매칭 기록 실시간 갱신 — DB 연동 경로 단일화",
  "거래 완료 처리 — 양측 버튼·상태값 전환",
  "리뷰 기능 복구 — 팝업 UI·별점/텍스트 저장",
  "전체 사이클 통합 회귀 검증 · UAT",
  "수정 완료 전체 최신 소스코드 + 에러 원인·수정 내역 보고서",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 코드 인수", icon: ClipboardList, color: "blue" as const, out: "착수 정의서, 전체 일정표", chk: "소스코드·DB·환경을 세팅하고 4개 이슈 재현 상태를 함께 확인합니다." },
  { n: "2단계", t: "원인 진단 리포트 공유", icon: Activity, color: "purple" as const, out: "4개 이슈 근본 원인 진단서", chk: "원인과 수정 방향을 함께 검토하고 합의한 뒤 착수합니다." },
  { n: "3단계", t: "1차 수정 시연 (등록·카테고리)", icon: Boxes, color: "green" as const, out: "수정 반영된 테스트 주소(스테이징)", chk: "화상 데모로 직접 조작해 보시고 피드백을 반영합니다." },
  { n: "4단계", t: "2차 수정 시연 (DB·매칭·거래·리뷰)", icon: Plug, color: "blue" as const, out: "2차 수정이 반영된 스테이징", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 회귀 검증 · UAT", icon: ClipboardCheck, color: "purple" as const, out: "전체 사이클이 연결된 최종 점검 버전", chk: "헬퍼 등록→매칭→거래완료→리뷰→관리자 확인을 실데이터로 직접 사용해 보십니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "최신 소스코드 + 수정 내역 보고서", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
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
            <span className="text-base font-bold tracking-tight">매칭 플랫폼 정상화</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">기능 수정·안정화 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 매칭 플랫폼 MVP 기능 수정·안정화</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            운영 중인 매칭 플랫폼의<br /><span className="gradient-text">오류를 진단하고 전체 사이클을 안정화합니다</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“보유 중인 3종 소스코드(백엔드·사용자 웹·관리자 웹)를 분석해 4가지 오류를 근본 원인부터 해결하고, 헬퍼 등록 → 매칭 → 거래 완료 → 리뷰까지 전체 사이클이 완벽히 정상 동작하도록 안정화”</b>하는 것으로 이해했습니다.
            진짜 관건은 새 기능 추가가 아니라, <b className="text-ink font-semibold">테스트/운영 DB 이원화로 흩어진 데이터 흐름을 하나로 모으고, 매칭 → 거래완료 → 리뷰의 상태 전이를 정확히 잇는 정합성</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "15일" },
              { k: "견적", v: "300만원" },
              { k: "스택", v: "React · Node · MySQL · AWS" },
              { k: "핵심", v: "전체 사이클 정상화" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>
          <div className="mt-20">
            <a href="/demo" className="inline-flex items-center gap-1.5 rounded-[5px] bg-red-700 px-5 py-3 text-sm font-bold text-white hover:bg-red-800 transition-colors">
              정상화된 사이클 데모 체험 <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-2.5 text-sm font-medium text-ink">결과물의 이해를 돕기 위해, 화면 구성과 데모를 직접 시연해 보실 수 있습니다.</p>
          </div>
        </div>
      </section>

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl"><b className="text-ink">4개 오류</b>를 각각 독립 모듈로 잡되, <span className="text-accent">헬퍼 등록 → 매칭 → 거래완료 → 리뷰로 이어지는 하나의 사이클로 다시 연결합니다.</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="등록부터 리뷰까지, 다시 하나의 흐름으로" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">헬퍼 등록 → 요청·매칭 → 매칭 성사 → 거래 완료 → 상호 리뷰</b> 다섯 단계로 흐릅니다. <span className="text-accent">이 다섯 단계의 상태가 정확히 다음으로 이어지도록 잇는 것</span>이 이번 안정화의 뼈대입니다.</p>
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
        <p className="mt-6 text-sm text-muted">* 기존 스택·구조를 유지한 최소 침습 수정 원칙으로 진행합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정에 맞춘 5단계. <b className="text-ink">가장 먼저 원인 진단(W1)에 시간을 배정해</b>, 증상만 덮는 임시방편이 아니라 근본 원인부터 해결합니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> * 운영 DB 접근·데이터 이관이 필요할 경우, 해당 주차에 클라이언트 승인·백업 시간을 버퍼로 포함합니다.</p>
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
          산출물: <b className="text-ink">수정 완료된 전체 최신 소스코드 + 에러 원인·세부 수정 내역 보고서</b>.
        </p>
        <p className="mt-3 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          가정·전제: <b className="text-ink">기존 소스코드·DB·서버(AWS) 접근 권한이 제공되며, 운영 DB 데이터 이관이 필요할 경우 백업·이관 시간과 클라이언트 승인이 확보되는 것을 전제</b>로 합니다. 신규 기능 추가·전면 리뉴얼은 범위에서 제외됩니다.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "코드 분석 · 4개 이슈 근본 원인 진단", v: "500,000", n: "백엔드·사용자 웹·관리자 웹 3종 구조 분석" },
            { k: "헬퍼 등록 오류 수정 · 예외처리", v: "500,000", n: "저장 로직 복구 · 실패 사유 안내" },
            { k: "카테고리 정상화 · 관리자 CRUD", v: "550,000", n: "하드코딩 제거 · DB 재정의 · 추가/수정/삭제" },
            { k: "DB 경로 단일화 · 매칭 실시간 반영", v: "700,000", n: "테스트→운영 DB 통일 · 관리자 실시간 목록" },
            { k: "거래완료·리뷰 복구 · 통합 회귀검증 · 보고서", v: "750,000", n: "상태 전환 · 별점/텍스트 · 전체 사이클 검증" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">3,000,000원</span>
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
          <p>매칭 플랫폼 정상화 · 기능 수정·안정화 제안서</p>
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
