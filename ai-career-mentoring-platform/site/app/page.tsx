import {
  Check, ArrowRight, Layers, Server,
  Compass, Route, Calendar, Video,
  Users, Bot, Smartphone, Database,
  CreditCard, Wallet, UserCheck, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";

const FEATURES = [
  {
    icon: Compass, tag: "01 · AI Diagnosis",
    title: "5단계 자가진단 & 커리어 로드맵",
    points: [
      "가치관·흥미·성격·행동·강점 5단계 문항 풀이 UI (진행률·이어풀기)",
      "Claude API로 진단 결과를 분석해 맞춤형 IT 커리어 로드맵 자동 생성",
      "진단 리포트 PDF 생성 + 마이페이지 히스토리·재진단 비교",
      "진단 결과 기반 적합 현업 멘토 자동 매칭 및 추천 리스트 노출",
    ],
  },
  {
    icon: Calendar, tag: "02 · Booking & Video",
    title: "멘토링 예약 · 결제 · 화상 연동",
    points: [
      "멘토 프로필 등록 + 캘린더 기반 가능 일정 설정 (타임존·중복예약 방지)",
      "멘티 예약 → PortOne 연동 결제 → 예약 확정의 단일 상태 흐름",
      "예약 완료 시 Zoom API로 화상 회의실 자동 생성·양측 링크 안내",
      "리마인드·변경·취소 알림톡 발송 연동",
    ],
  },
  {
    icon: Wallet, tag: "03 · Settlement & Programs",
    title: "정산 · 리뷰 · 교육/세미나",
    points: [
      "멘토링 완료 후 리뷰 작성 + 수수료 차감 정산 계산 로직",
      "IT 역량·자격·교육·세미나 프로그램 리스트/상세·신청·결제",
      "참여 내역 관리 + 공지·FAQ·1:1 문의 게시판",
      "정산 주기·환불·노쇼 규칙을 정책으로 명문화 (분쟁 예방)",
    ],
  },
  {
    icon: Users, tag: "04 · Admin Backoffice",
    title: "최고 관리자 백오피스",
    points: [
      "전체 회원(멘티/멘토) 관리 및 멘토 권한 승인 처리",
      "플랫폼 전체 결제 내역·환불 처리·멘토 정산 대시보드",
      "자가진단 문항 관리 + 교육/세미나 콘텐츠 등록",
      "결제·정산·외부 연동(Claude·Zoom) 상태 모니터링",
    ],
  },
];

const FLOW = [
  { step: "①", k: "진단", v: "5단계 문항 풀이", icon: Compass, color: "purple" as const },
  { step: "②", k: "로드맵", v: "Claude 결과 분석", icon: Route, color: "blue" as const },
  { step: "③", k: "매칭", v: "적합 멘토 추천", icon: UserCheck, color: "green" as const },
  { step: "④", k: "상담", v: "예약·결제·Zoom", icon: Video, color: "purple" as const },
  { step: "⑤", k: "정산", v: "리뷰·수수료 정산", icon: Wallet, color: "blue" as const },
];

const STACK = [
  { icon: Smartphone, k: "모바일 앱", v: "Flutter (iOS · Android)" },
  { icon: Layers, k: "반응형 웹", v: "React.js" },
  { icon: Server, k: "백엔드 API", v: "Node.js · Express" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: Bot, k: "AI 진단·로드맵", v: "Anthropic Claude API" },
  { icon: CreditCard, k: "결제 · 화상", v: "PortOne · Zoom API" },
];

const TIMELINE = [
  { w: "M1 · Day 1–20", t: "상세 기획 · DB 스키마 설계 · 디자인 시안", d: "멘티 웹/앱 · 멘토 페이지 · 백오피스 전체 화면 기획 · 회원/예약/결제/정산 데이터 모델 설계 · 디자인 시안 확정" },
  { w: "M2 · Day 21–44", t: "AI 5단계 진단 + Claude 로드맵 + 자동매칭", d: "5단계 문항 UI · Claude 분석·로드맵 생성 · 리포트 PDF·히스토리 · 진단 결과 기반 멘토 자동 매칭" },
  { w: "M3 · Day 45–66", t: "예약 · PortOne 결제 · Zoom 화상 연동", d: "멘토 캘린더·예약 · 결제 처리 · Zoom 회의실 자동 생성·링크 안내 · 예약/결제/화상 상태 정합성 처리" },
  { w: "M4 · Day 67–86", t: "정산 · 리뷰 · 교육/세미나 · 백오피스", d: "수수료 차감 정산 · 리뷰 · 프로그램 신청·결제 · 알림톡 · 회원/멘토승인·결제/환불·정산 백오피스" },
  { w: "M5 · Day 87–100", t: "통합 QA · 앱 빌드·스토어 심사 · 배포 · 핸드오버", d: "웹·앱 통합 QA · 개인정보·결제 보안 점검 · iOS/Android 빌드·스토어 등록 · 배포 · 매뉴얼·소스코드 인계" },
];

const SCOPE_IN = [
  "상세 기획 — 멘티 웹/앱·멘토·백오피스 전체 화면 설계 + DB 스키마",
  "UI/UX 디자인 — 멘티 웹/앱·멘토 페이지·백오피스 (시안 포함)",
  "AI 5단계 진단 + Claude 로드맵 + 리포트 PDF + 멘토 자동매칭",
  "멘토 캘린더·예약 + PortOne 결제 + Zoom 화상 자동생성",
  "리뷰 + 수수료 정산 로직 + 교육/세미나 신청·결제 + 알림톡",
  "최고 관리자 백오피스 — 회원·멘토승인·결제/환불·정산·문항·콘텐츠",
  "Node.js/Express API + PostgreSQL + 개인정보 암호화·결제 보안",
  "배포(웹·iOS/Android 스토어) + 매뉴얼 + 원본 소스코드 일체",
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
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Compass className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">AI 커리어 멘토링 플랫폼</span>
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
          <Eyebrow>Wishket Proposal · AI 커리어 진단 · 멘토링 매칭 플랫폼</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            AI 기반 IT 커리어 진단 ·<br /><span className="gradient-text">멘토링 매칭 플랫폼 구축</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“5단계 자가진단으로 사용자를 이해하고, Claude가 그 결과를 맞춤 커리어 로드맵으로 풀어준 뒤, 적합한 현업 멘토와의 1:1 화상 상담을 예약·결제·정산까지 한 흐름으로 잇는 것”</b>으로 이해했습니다.
            진짜 관건은 진단의 화려함이 아니라, <b className="text-ink font-semibold">진단 → 매칭 → 결제 → 화상 → 정산으로 이어지는 상태가 결제·Zoom·정산 시스템에 걸쳐 끊김 없이 정합성을 유지하는 것</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "100일" },
              { k: "견적", v: "27,000,000원" },
              { k: "스택", v: "React · Flutter · Node" },
              { k: "핵심", v: "진단→정산 원스톱" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">진단부터 정산까지 이어지는 <b className="text-ink">4개 모듈</b>을, 끊기지 않는 하나의 데이터 흐름으로 연결합니다.</p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="진단부터 정산까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">사용자 한 명의 여정은 <b className="text-ink">진단 → 로드맵 → 매칭 → 상담 → 정산</b> 다섯 단계로 흐릅니다. 각 단계의 상태가 다음 단계로 정확히 이어지도록 설계하는 것이 이 플랫폼의 뼈대입니다.</p>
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
        <p className="mt-6 text-sm text-muted">* 디자인 파일 기준 주요 8개 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정(100일)에 맞춘 5단계. <b className="text-ink">데이터 모델 설계를 가장 앞단(M1)에 못박아</b> 결제·정산 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> iOS/Android 스토어 심사는 플랫폼사 일정에 따라 변동될 수 있어, M5에 심사 버퍼를 포함했습니다.</p>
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
          산출물: <b className="text-ink">화면 설계서 · 디자인 원본(Figma) · DB 스키마 · 원본 소스코드 일체(웹·앱·서버) · 구축 가이드 · 관리자/운영 매뉴얼</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "상세 기획 · DB 스키마 설계 · 디자인 시안 (M1)", v: "4,000,000", n: "웹/앱·멘토·백오피스 화면 기획 · 데이터 모델 설계 · 시안" },
            { k: "AI 5단계 진단 + Claude 로드맵 + PDF + 자동매칭", v: "6,000,000", n: "문항 UI · Claude 분석·로드맵 · 리포트·히스토리 · 멘토 매칭" },
            { k: "예약 + PortOne 결제 + Zoom 화상 연동", v: "6,000,000", n: "캘린더·예약 · 결제 · 회의실 자동생성 · 상태 정합성" },
            { k: "정산 · 리뷰 · 교육/세미나 · 알림톡", v: "4,500,000", n: "수수료 정산 · 리뷰 · 프로그램 신청·결제 · 알림 발송" },
            { k: "백오피스 + Node/Express·PostgreSQL · 보안 · QA · 배포", v: "6,500,000", n: "관리자 전체 · API·DB · 개인정보/결제 보안 · 통합 QA·배포" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">27,000,000원</span>
          </div>
        </div>
      </Section>

      {/* 유지보수 약속 */}
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
          <p>AI 기반 IT 커리어 진단 · 멘토링 매칭 플랫폼 · 신규 구축 제안서</p>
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
