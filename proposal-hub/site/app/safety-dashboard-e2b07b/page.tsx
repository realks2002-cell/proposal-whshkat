import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, Database,
  Bell, Tags, FileSpreadsheet,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck, Plug,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
 PlayCircle,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/screens/safety-dashboard";
import { ProposalSidebar } from "@/components/proposal-sidebar";

export const metadata = { title: "사내 안전관리 대시보드 웹 전환 제안서", description: "4년간 엑셀 한 파일로 운영해온 사내 안전관리 대시보드(화면 5개·차트 31개)를 로그인 기반 웹 시스템으로 전환하는 신규 구축 제안서." };

const FEATURES = [
  {
    icon: LayoutDashboard, tag: "01 · Module 01",
    title: "대시보드 5화면 · 차트 31개",
    points: [
      "전사 종합 현황 / 자체 위험경보제·준수도평가 / 현장별 불합리 발생 추이 / 위험성평가 교육·발굴 현황 / 작업중지권·개선제안 현황",
      "현장·유형·분류·월·연도 필터 — 필터 변경 시 다중 차트 동시 갱신",
      "일반현장 / 하이테크 현장 구분 보기",
      "PC 우선 반응형 레이아웃(Recharts)",
    ],
  },
  {
    icon: FileSpreadsheet, tag: "02 · Module 02",
    title: "엑셀 업로드 자동 반영",
    points: [
      "30개 현장이 각자 업로드 → 현장코드로 자동 귀속",
      "행 단위 검증 — 표 형식 · 필수값 · 미등록 코드값 체크",
      "행번호 · 컬럼 · 오류 사유가 담긴 오류 리포트 자동 생성",
      "같은 현장 · 같은 기간 재업로드 시 이전 자료 대체 + 업로드 이력·제출 현황 추적",
    ],
  },
  {
    icon: Tags, tag: "03 · Module 03",
    title: "표준코드 · 별칭 매핑 + 직접 입력 11종",
    points: [
      "현장 30개 · 유형 · 분류 표준코드 관리자 편집",
      "공백·부가표기 차이가 있는 이형 표기를 표준코드에 연결하는 별칭 매핑",
      "미매핑 값은 오류 리포트에 노출해 누락 방지",
      "불합리·개선제안·자체위험경보·작업중지 접수(사진 첨부)·발굴 현황 등 11종 직접 입력",
    ],
  },
  {
    icon: ShieldCheck, tag: "04 · Module 04",
    title: "계정 · 권한 3단 + 목표값 · 이관",
    points: [
      "자체 ID/비밀번호 로그인, 열람 임직원 / 현장 입력자(자기 현장만) / 관리자 3단 권한",
      "계정 등록 · 현장 배정 · 비활성화(삭제 대신 이력 보존)",
      "연도별 목표값 관리자 설정 → 대시보드 달성률에 반영",
      "과거 4년치 데이터를 표준코드 기준으로 정리해 초기 적재",
    ],
  },
];

const FLOW = [
  { step: "①", k: "현장 업로드 · 입력", v: "엑셀 업로드 또는 화면 직접 입력(11종)으로 현장 자료 접수", icon: Layers, color: "blue" as const },
  { step: "②", k: "검증 · 정규화", v: "행 단위 검증 + 표준코드 · 별칭 매핑으로 정규화", icon: Check, color: "green" as const },
  { step: "③", k: "통합 원장 적재", v: "재업로드 시 이전 자료 대체, 현장별 제출 현황 기록", icon: Database, color: "purple" as const },
  { step: "④", k: "서버 집계", v: "집계 정의서 기준으로 서버 집계 쿼리 재구현·산출", icon: Server, color: "blue" as const },
  { step: "⑤", k: "대시보드 갱신", v: "31개 차트 동시 갱신, 필터·목표값 반영", icon: BarChart3, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js(React), 반응형 대시보드 UI" },
  { icon: BarChart3, k: "데이터 시각화", v: "Recharts, 차트 31개 · 다중 필터 동시 갱신" },
  { icon: ShieldCheck, k: "백엔드 · 인증", v: "Node.js, 자체 ID/비밀번호 · 3단 권한" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: FileSpreadsheet, k: "엑셀 처리", v: "SheetJS · ExcelJS (파싱 · 행단위 검증)" },
  { icon: Server, k: "호스팅 · 백업", v: "클라우드 배포, 백업 · 복구 기본 구성" },
];

const TIMELINE = [
  { w: "W1–3 · Day 1–18", t: "킥오프 · 집계 정의서 확정", d: "피벗 역추출로 화면별 집계 정의서 작성, 현장 30개 표준코드 · 별칭 매핑 정리" },
  { w: "W3–4 · Day 19–30", t: "디자인 시안 확정", d: "대시보드 5화면 · 업로드/입력 화면 시안" },
  { w: "W5–8 · Day 31–52", t: "1차(핵심) 기능 개발", d: "인증 · 권한 3단, 대시보드 5화면 · 차트 31개" },
  { w: "W8–10 · Day 53–70", t: "2차 기능 개발", d: "엑셀 업로드 · 검증 · 재업로드, 직접 입력 11종, 기준값 관리" },
  { w: "W11–12 · Day 71–82", t: "데이터 이관 · 대조 검증", d: "과거 4년치 표준코드 기준 이관, 엑셀 수치 대조 검증(31개 차트 전수)" },
  { w: "W12–13 · Day 83–90", t: "UAT · 검수 · 배포 · 핸드오버", d: "고객 UAT · 검수, 배포, 운영 매뉴얼 · 소스코드 인계" },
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
  "상세 기획 — 화면별 집계 정의서 역추출 + 표준코드 · 별칭 매핑 설계",
  "UI/UX 디자인 — 대시보드 5화면 · 입력/업로드 화면 시안",
  "대시보드 5화면 · 차트 31개(전사종합 / 위험경보제·준수도평가 / 현장별 불합리추이 / 위험성평가 교육·발굴 / 작업중지권·개선제안)",
  "엑셀 업로드 자동 반영 — 행단위 검증 · 오류 리포트 · 재업로드 대체 · 업로드 이력",
  "화면 직접 입력 11종(사진 첨부 포함) + 표준코드 · 별칭 매핑 관리",
  "계정 · 권한 3단(열람 / 현장 입력자 / 관리자) + 연도별 목표값 관리",
  "과거 4년치 데이터 표준코드 기준 이관",
  "백엔드 · DB · 클라우드 배포 · 백업복구 · 원본 소스코드 일체",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 집계 정의서 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 화면별 집계 정의서, 전체 일정표(마일스톤)", chk: "피벗에서 역추출한 집계 정의서를 함께 검토하고, 표준코드 기준을 확정합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "대시보드 5화면 · 업로드/입력 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "인증·권한, 대시보드 5화면이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 기능 · 연동 개발", icon: Plug, color: "blue" as const, out: "엑셀 업로드 · 검증 · 직접 입력 11종이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전, 엑셀 수치 대조 검증 리포트", chk: "실제 데이터로 직접 사용해 보시고, 웹 수치와 엑셀 수치를 함께 대조합니다." },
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
      <ProposalSidebar title="안전관리 대시보드" />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">안전관리 대시보드</span>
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
          <Eyebrow>Wishket Proposal · 사내 안전관리 대시보드 웹 전환</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            31개 차트, 숫자 하나 틀리지 않게 ·<br /><span className="gradient-text">엑셀 안전관리 대시보드를 웹으로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“4년간 엑셀 한 파일로 운영해 온 안전관리 대시보드를, 30개 현장이 함께 쓰는 로그인 기반 웹 시스템으로 옮기는 일”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">문서화 없이 수십 개 피벗에 흩어진 계산을 화면별로 역추출해 그대로 옮기고, 검수 기준인 “웹 수치와 현행 엑셀 수치의 완전 일치”를 통과시키는 것</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "90일" },
              { k: "견적", v: "3,000만원" },
              { k: "스택", v: "Next.js · PostgreSQL" },
              { k: "핵심", v: "엑셀 수치 100% 일치" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 기능을 <b className="text-ink">4개 모듈</b>로 나누어, 끊기지 않는 하나의 데이터 흐름으로 연결합니다. <span className="text-accent">표준코드 정규화가 선행되지 않으면 어떤 집계도 맞지 않습니다.</span></p>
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
      <Section id="flow" eyebrow="End-to-End Flow" title="업로드부터 대시보드 갱신까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">단계 ① → ② → ③ → ④ → ⑤</b> 다섯 단계로 흐릅니다. <span className="text-accent">재업로드 시 이전 자료를 정확히 대체하는 것이 30개 현장 운영의 핵심입니다.</span> 각 단계의 상태가 다음 단계로 정확히 이어지도록 설계하는 것이 이 시스템의 뼈대입니다.</p>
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
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정에 맞춘 90일 6단계. <b className="text-ink">집계 정의서 확정을 가장 앞단(W1–3)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 표준코드 확정 · 현장 배정표 제공이 착수 전제라, 자료 수령이 지연되면 해당 주차에 버퍼를 둡니다.</p>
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

            <ReportCircle label="주별 진행" sub="W1 → W13 누적">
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
          산출물: <b className="text-ink">화면 설계서 · 집계 정의서 · 디자인 원본(Figma) · 데이터 스키마 · 원본 소스코드 일체 · 구축 가이드 · 운영 매뉴얼</b>.
        </p>
        <p className="mt-3 rounded-[5px] border border-line bg-bg p-3 text-sm text-muted leading-relaxed max-w-3xl">
          제외 범위: 설비 · 센서 연동, 외부 시스템 연동, SSO, 대형 사이니지 레이아웃, 대용량 부하 설계
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 설계 · 집계 정의서 · 디자인 시안 (W1–4)", v: "4,000,000", n: "화면별 집계 정의서 역추출 · 표준코드 매핑 설계 · 디자인 시안" },
            { k: "1차(핵심) 기능 개발 (W5–8)", v: "10,000,000", n: "인증 · 권한 3단, 대시보드 5화면 · 차트 31개" },
            { k: "2차 기능 개발 (W8–10)", v: "9,000,000", n: "엑셀 업로드 · 검증 · 재업로드, 직접 입력 11종, 기준값 관리" },
            { k: "데이터 이관 · 엑셀 수치 대조 검증 (W11–12)", v: "4,000,000", n: "과거 4년치 이관, 31개 차트 전수 대조 검증" },
            { k: "백엔드 · 보안 · 통합 QA · UAT · 배포 (W12–13)", v: "3,000,000", n: "통합 QA · 고객 UAT · 검수 · 배포 · 인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">30,000,000원</span>
          </div>
        </div>

        <a href="/safety-dashboard-e2b07b/demo" className="mt-6 flex items-center gap-4 rounded-[5px] border border-line bg-surface p-5 max-w-3xl hover:border-primary transition-colors group">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[5px] bg-primary/15 text-primary"><PlayCircle className="h-6 w-6" /></span>
          <div>
            <p className="text-base font-bold text-ink">동작 데모 체험하기</p>
            <p className="mt-0.5 text-sm text-muted">필터·엑셀 업로드 검증을 직접 눌러보실 수 있습니다.</p>
          </div>
          <ArrowRight className="ml-auto h-5 w-5 text-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
        </a>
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
          <p>안전관리 대시보드 웹 전환 · 신규 구축 제안서</p>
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
