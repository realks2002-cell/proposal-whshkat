import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, Database,
  Map, MapPin, SlidersHorizontal, MessageSquare, Upload, FileSpreadsheet, Cloud,
  Bell, BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/screens/k-tourism-safety-map";
import { ProposalSidebar } from "@/components/proposal-sidebar";

export const metadata = { title: "K-관광안심지도 데이터 시각화 웹 구축 제안서", description: "한국관광공사 '유쾌한 참견' 모니터링 데이터(엑셀)를 카카오맵 위에 마커·필터·상세팝업으로 시각화하고, 관리자 엑셀 업로드로 대량 등록·갱신하는 반응형 웹" };

const FEATURES = [
  {
    icon: Map, tag: "01 · 지도 시각화",
    title: "지도 마커 시각화",
    points: [
      "카카오맵 API로 관광지·식당·숙박 모니터링 지점을 마커(핀)로 표시",
      "평가 등급별 색상 마커 — 매우 친절(초록) ~ 매우 불친절(빨강) 한눈에 구분",
      "마커 클러스터링 — 핀이 수백~수천 개여도 축소 시 자동 묶어 끊김 없이 렌더",
      "모바일·PC 반응형 지도 — 터치 제스처(핀치 줌·드래그) 지원",
    ],
  },
  {
    icon: SlidersHorizontal, tag: "02 · 필터 · 검색",
    title: "조건별 필터링",
    points: [
      "평가 등급 5단계(매우 친절~매우 불친절) 다중 선택 필터",
      "지역별(시·도/시·군·구) 필터로 원하는 권역만 지도에 표시",
      "조건 변경 시 지도 마커가 즉시 반영 — 새로고침 없이 실시간",
      "선택한 조건은 URL로 공유 가능(선택 항목 유지)",
    ],
  },
  {
    icon: MessageSquare, tag: "03 · 상세 팝업",
    title: "상세 정보 오버레이",
    points: [
      "마커 클릭 시 해당 장소의 모니터링 점수·평가 등급 표시",
      "현장 모니터링 코멘트(참견 내용)를 함께 노출",
      "지도를 벗어나지 않는 오버레이 — 카드형 팝업으로 바로 확인",
      "장소명·분류(관광지/식당/숙박)·주소 등 기본 정보 정리",
    ],
  },
  {
    icon: Database, tag: "04 · 관리자 백오피스",
    title: "엑셀 업로드 & 데이터 관리",
    points: [
      "관리자 로그인(ID/비밀번호) 후 접근하는 비공개 백오피스",
      "엑셀·구글시트(CSV) 업로드로 수집 데이터를 대량 일괄 등록·갱신(upsert)",
      "주소만 있는 데이터는 카카오 지오코딩으로 위경도 자동 변환",
      "업로드 전 컬럼 매핑·검증 미리보기 + 변환 실패건 수기 보정",
    ],
  },
];

const FLOW = [
  { step: "①", k: "엑셀/CSV 업로드", v: "관리자가 수집 데이터 파일 업로드", icon: Upload, color: "blue" as const },
  { step: "②", k: "컬럼 매핑·검증", v: "표준 양식과 대조 후 오류 미리보기", icon: ClipboardCheck, color: "green" as const },
  { step: "③", k: "지오코딩", v: "주소 → 위경도 자동 변환", icon: MapPin, color: "purple" as const },
  { step: "④", k: "DB 저장·인덱싱", v: "일괄 등록·갱신 + 위치 인덱스", icon: Database, color: "blue" as const },
  { step: "⑤", k: "지도 마커 시각화", v: "국민이 지도에서 즉시 열람", icon: Map, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js (React) + Tailwind" },
  { icon: Map, k: "지도 API", v: "카카오맵 (클러스터링·지오코딩)" },
  { icon: Server, k: "백엔드 · 인증", v: "Supabase (관리자 ID/PW)" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL (위경도 인덱스)" },
  { icon: FileSpreadsheet, k: "데이터 처리", v: "SheetJS (엑셀/CSV 파싱)" },
  { icon: Cloud, k: "배포 · 인프라", v: "Vercel (반응형 최적화)" },
];

const TIMELINE = [
  { w: "W1 · Day 1–7", t: "상세 기획 · 데이터 스키마 · 디자인 시안", d: "엑셀 표준 양식 확정(등급·지역·주소/좌표·코멘트) · 지도/필터/상세팝업/관리자 화면 시안 확정" },
  { w: "W2 · Day 8–14", t: "지도 API 연동 & UI 구성", d: "카카오맵 연동 · 마커 렌더링 · 기본 지도 화면과 반응형 레이아웃 구성 (공고 2주차 목표)" },
  { w: "W3–4 · Day 15–28", t: "필터링 & 상세 팝업 개발", d: "등급·지역 필터 · 마커 클러스터링 · 마커 클릭 상세 오버레이(점수·코멘트) 개발 (공고 4주차 목표)" },
  { w: "W5 · Day 29–35", t: "관리자 · 엑셀 업로드 연동", d: "관리자 로그인 · 엑셀/CSV 대량 업로드 · 지오코딩 · 일괄 등록·갱신 (공고 6주차 목표)" },
  { w: "W6 · Day 36–45", t: "통합 QA · UAT · 검수 · 배포 · 핸드오버", d: "전체 통합 QA · 반응형 점검 · 고객 UAT·검수 · 배포 · 관리자 매뉴얼·소스코드 인계" },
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
  "상세 기획 — 전체 화면 설계 + 데이터 스키마(등급·지역·좌표·코멘트)",
  "UI/UX 디자인 — 지도·필터·상세 팝업·관리자 화면 시안",
  "카카오맵 연동 · 마커 시각화 · 마커 클러스터링",
  "등급·지역 조건 필터링 & 상세 정보 팝업(오버레이)",
  "관리자 로그인 + 엑셀/CSV 대량 업로드(지오코딩·검증·upsert)",
  "모바일·PC 반응형 웹 최적화",
  "백엔드 · DB · 보안 · 배포 · 원본 소스코드 일체",
  "관리자(데이터 업로드) 매뉴얼",
];

const SCOPE_OUT = [
  "일반 사용자의 직접 제보 기능 (내년도 고도화 과제 — 이번 범위 제외)",
  "관리자의 제보 검수 기능 (제보 기능과 함께 제외)",
  "모니터링 데이터 자체의 수집·평가(당사에서 엑셀로 제공)",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤), 엑셀 표준 양식", chk: "만들 범위·일정과 함께 엑셀 컬럼 구조를 검토하고 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "지도·필터·상세 팝업·관리자 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차 — 지도 연동 · 시각화", icon: Map, color: "green" as const, out: "지도에 마커·필터·상세팝업이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 — 관리자 엑셀 업로드", icon: Upload, color: "blue" as const, out: "관리자 로그인 + 엑셀 업로드로 데이터가 지도에 반영되는 버전", chk: "실제 제공 데이터로 업로드를 함께 시연하고 피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전(반응형 포함)", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 환경 배포본, 소스코드 원본, 관리자 매뉴얼", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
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
      <ProposalSidebar title="K-관광안심지도" />

      {/* mobile nav */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Map className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">K-관광안심지도</span>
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
          <Eyebrow>Wishket Proposal · 한국관광공사 '유쾌한 참견' K-관광안심지도 1차 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            모니터링 데이터를 지도 위에 ·<br /><span className="gradient-text">국민이 한눈에 보는 K-관광안심지도</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“당사가 수집한 관광 모니터링 결과(엑셀)를, 국민이 지도에서 등급·지역으로 걸러 보고 개별 장소의 점수·코멘트까지 확인하게 만드는 것”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">관리자 엑셀이 지도에 정확·안정적으로 얹히는 데이터 정합성과 주소→좌표 처리</b>입니다. 그래서 데이터 스키마와 지오코딩을 일정 앞단에 못박고 시작합니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "45일" },
              { k: "견적", v: "4,000,000원" },
              { k: "스택", v: "카카오맵 · Supabase" },
              { k: "핵심", v: "지도 시각화 + 엑셀 업로드" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 기능을 <b className="text-ink">4개 모듈</b>로 나눕니다. <span className="text-accent">국민이 보는 공개 지도(시각화·필터·팝업)와 관리자가 쓰는 백오피스(엑셀 업로드)가 하나의 데이터로 연결됩니다.</span></p>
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

      {/* 흐름 */}
      <Section id="flow" eyebrow="End-to-End Flow" title="엑셀 한 장에서 지도까지, 하나의 데이터 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">업로드 ① → ② → ③ → ④ → ⑤ 시각화</b> 다섯 단계로 흐릅니다. 관리자가 파일을 올리면 검증·좌표변환을 거쳐 국민에게 지도로 보이는 것 — 이 파이프라인의 정합성이 이 시스템의 뼈대입니다.</p>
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
        <p className="text-base text-muted mb-8 max-w-3xl">공고에서 열어두신 범위 안에서, 45일 일정과 이번 과업 특성에 가장 효율적인 조합으로 골랐습니다. <b className="text-ink">Supabase 관리형 백엔드</b>로 별도 서버 구축·운영 부담을 없애고, <b className="text-ink">카카오맵의 지오코딩·클러스터링</b>을 표준 기능으로 활용합니다.</p>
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
        <p className="mt-6 text-sm text-muted">* 지도 시각화 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고의 희망 마일스톤(2주차 지도 · 4주차 필터·팝업 · 6주차 엑셀 업로드)에 그대로 맞췄습니다. <b className="text-ink">데이터 스키마를 가장 앞단(W1)에 못박아</b> 후반 재작업을 막습니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 제공 엑셀에 좌표가 없고 주소만 있는 경우 지오코딩 실패건 보정에 버퍼를 포함합니다. 데이터 표준 양식은 킥오프(W1)에서 함께 확정합니다.</p>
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
        <div className="mt-4 rounded-[5px] border border-line bg-surface p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><ShieldAlert className="h-4 w-4 text-muted" /> 제외 범위 (공고 명시 · 참고용)</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_OUT.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><span className="mt-0.5 shrink-0 text-muted">–</span> {s}</li>)}
          </ul>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">소스 코드 원본 일체 · 관리자(데이터 업로드) 매뉴얼 · 화면 설계서 · 데이터 스키마 · 배포 환경</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 설계 · 데이터 스키마 · 디자인 시안 (W1)", v: "600,000", n: "전체 화면 기획 · 데이터 모델 설계 · 엑셀 표준 양식 · 시안" },
            { k: "지도 연동 · 마커 시각화 (1차)", v: "900,000", n: "카카오맵 연동 · 마커 렌더링 · 클러스터링 · 반응형 지도" },
            { k: "등급·지역 필터 · 상세 팝업", v: "800,000", n: "다중 필터 · 실시간 반영 · 마커 클릭 오버레이(점수·코멘트)" },
            { k: "관리자 로그인 · 엑셀 업로드 · 지오코딩", v: "1,000,000", n: "백오피스 · CSV/엑셀 대량 upsert · 주소→좌표 변환 · 검증" },
            { k: "백엔드 · 보안 · 반응형 · 통합 QA · UAT · 배포", v: "700,000", n: "인증·권한 · 반응형 마감 · 통합 QA · 검수 · 배포·핸드오버" },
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
        <p className="mt-4 text-sm text-muted max-w-3xl">* 공고 예산(500만원) 대비 낮춘 제안가입니다. 위시켓 활동 초기라 고객 평가를 쌓기 위한 것으로, 개발 완성도는 그대로 지켜 드립니다.</p>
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
          <p>K-관광안심지도 · 데이터 시각화 웹 구축 제안서</p>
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
