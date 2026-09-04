import {
  Check, ArrowRight, Layers, Server,
  Boxes, Database, Plug,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  Quote, Cpu, GitBranch, RadioTower, RotateCcw, ListOrdered,
  CloudUpload, Power, HeartPulse, FileDown, Cable,
  PlayCircle, KeyRound, Table2, FileSpreadsheet, Clock, LineChart,
  Ban, Users, GitCompareArrows,
} from "lucide-react";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const CONCERN_EFFECTS = [
  {
    icon: Cpu, color: "blue" as const,
    t: "값이 안 나올 때 원인이 즉시 갈립니다",
    d: "저희 실물 장치에서 코드가 이미 검증된 상태로 발주사 실장치에 붙기 때문에, 값이 이상하면 배선·센서 문제인지 코드 문제인지 바로 구분됩니다. \"뭐가 문제인지 몰라서\" 태우는 시간이 사라집니다.",
  },
  {
    icon: GitBranch, color: "green" as const,
    t: "일정이 하드웨어 조립에 묶이지 않습니다",
    d: "발주사의 부품 선정·조립·배선을 기다리지 않고 소프트웨어를 병렬로 완성합니다. 실장치가 도착하면 이미 동작을 마친 프로그램을 그대로 연결·검증만 하면 됩니다.",
  },
];

const DATA_FLOW_STEPS = [
  { icon: Activity, t: "측정", d: "설정된 주기마다 센서값 읽기" },
  { icon: Database, t: "장치 내 저장", d: "먼저 로컬(SQLite)에 기록" },
  { icon: CloudUpload, t: "서버 전송 시도", d: "저장된 값을 서버로 전송" },
];

const SUCCESS_CRITERIA = [
  { icon: Power, color: "blue" as const, t: "전원만 넣으면 측정 시작", d: "사람이 프로그램을 실행시키지 않아도, 전원이 들어오면 자동으로 측정이 시작됩니다." },
  { icon: RotateCcw, color: "green" as const, t: "끊긴 구간이 복구 후 채워짐", d: "통신이 며칠 끊겨도 연결이 복구되면 빈 구간이 순서대로 다시 채워집니다." },
  { icon: HeartPulse, color: "purple" as const, t: "장치가 죽은 것을 알 수 있음", d: "장치별 마지막 수신 시각을 확인해, 현장에 가지 않아도 이상을 감지할 수 있습니다." },
  { icon: FileDown, color: "blue" as const, t: "원하는 기간을 CSV로 즉시 확인", d: "조건에 맞는 기간을 CSV로 받아 엑셀에서 바로 분석·보고에 쓸 수 있습니다." },
  { icon: ClipboardCheck, color: "green" as const, t: "실운영 후 함께 확인하고 인수", d: "며칠 실제 운영한 뒤 빠진 측정값이 있는지 함께 확인하고, 그 결과로 인수 여부를 판단합니다." },
];

const IMPLEMENTATION = [
  { icon: Cable, tag: "01", t: "센서 값 읽기", points: ["미세먼지 센서(시리얼)·온습도 센서(요청) 방식 차이를 각각 처리", "범위를 벗어난 이상값은 저장 전 검증 로직으로 걸러냄"] },
  { icon: PlayCircle, tag: "02", t: "전원 인가 시 자동 실행", points: ["systemd 서비스로 등록해 부팅과 동시에 수집 프로그램 자동 시작", "프로그램이 멈추면 OS가 자동으로 재시작"] },
  { icon: RefreshCw, tag: "03", t: "끊겨도 안 잃는 저장·재전송", points: ["전송 전 장치 로컬에 먼저 기록", "통신 복구 시 밀린 순서대로 재전송 + 중복 방지"] },
  { icon: Database, tag: "04", t: "서버 적재", points: ["장치 식별자·측정 시각·항목별 값으로 구분 저장", "기간 조회가 빨라지도록 시각 기준 색인 설계"] },
  { icon: Table2, tag: "05", t: "조회·CSV", points: ["기간·항목·장치 조건으로 목록 조회", "엑셀에서 열어도 한글이 깨지지 않는 CSV 내려받기"] },
  { icon: RadioTower, tag: "06", t: "장치 생존 확인", points: ["장치별 마지막 수신 시각 표시", "일정 시간 이상 수신이 없으면 지연으로 구분 표시"] },
  { icon: KeyRound, tag: "07", t: "보안", points: ["장치마다 고유 인증 키를 부여해 서버가 위조 데이터를 거름", "웹 조회 화면은 로그인 후에만 접근 가능"] },
];

const STACK_ROWS = [
  { icon: Cpu, k: "장치", v: "Raspberry Pi 4/5 + Python", sub: "센서 연동·자동 반복 측정" },
  { icon: Database, k: "장치 내 저장", v: "SQLite", sub: "파일 하나로 동작 — 별도 DB 설치·관리 부담 없음" },
  { icon: RefreshCw, k: "자동 구동", v: "systemd", sub: "전원 인가 자동 실행 + 멈추면 자가 재시작" },
  { icon: Layers, k: "서버·웹", v: "Next.js", sub: "API 서버와 조회 화면을 한 코드베이스로 관리" },
  { icon: Server, k: "데이터베이스", v: "PostgreSQL (Supabase)", sub: "기간 제한 없는 측정 이력 누적" },
];

const STACK_REASONS = [
  { t: "SQLite — 끊겨도 잃지 않음", d: "장치 내부에 파일 하나로 동작해 별도 설치·관리 부담이 없고, 통신이 끊겨도 로컬에 안전하게 쌓입니다." },
  { t: "systemd — 사람 손이 필요 없음", d: "전원만 넣으면 자동으로 측정이 시작되고, 프로그램이 죽어도 OS가 스스로 재시작합니다." },
  { t: "Supabase — 발주사 명의로 그대로 이전", d: "계정을 발주사 명의로 생성해 데이터베이스·서버 환경을 그대로 넘겨드릴 수 있습니다. 공고에서 요청하신 부분입니다." },
  { t: "Next.js — 하나의 코드베이스", d: "데이터 수신 서버(API)와 로우 데이터 열람 웹 화면을 같은 코드베이스로 관리해, 유지보수 지점이 하나로 단순해집니다." },
];

const PORTFOLIO = [
  {
    icon: GitCompareArrows, color: "blue" as const, t: "Us-mil — 외부 API 주기 수집·모니터링",
    d: "외부 공공 API를 Cron 배치로 주기 수집하고, 실패 시 재시도·Sync 로그로 수집 상태를 모니터링합니다. 다중 필터 검색과 Excel 5천 건 내보내기까지 — 이번 프로젝트의 \"주기 수집 → 재시도 → 이력 조회 → CSV/Excel\" 구조와 거의 동일합니다.",
  },
  {
    icon: FileSpreadsheet, color: "green" as const, t: "예성 — 대용량 이력 데이터·엑셀 처리",
    d: "PostgreSQL 32테이블·127 마이그레이션 규모의 이력 데이터를 설계하고, ExcelJS로 대량 데이터를 뽑아내며, 실시간 상태 추적과 이탈(이상) 감지를 운영 중입니다.",
  },
  {
    icon: HeartPulse, color: "purple" as const, t: "휴멘드 — 실시간 상태 전이·재알림",
    d: "pending→arrived→noshow 같은 실시간 상태 전이 모니터링과 Cron 기반 재알림을 실제 서비스에 적용했습니다. 장치 생존 확인(마지막 수신 시각 추적) 로직에 그대로 활용되는 경험입니다.",
  },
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
  { k: "개발(자체 장비)", v: 60 },
  { k: "서버·DB", v: 40 },
  { k: "웹 조회", v: 15 },
  { k: "실장치 연동", v: 0 },
];

const TIMELINE = [
  { w: "W1 · Day 1–7", t: "킥오프 · 저장 구조·측정 주기 확정", d: "요구사항 확정 · DB 스키마·측정값 저장 구조 설계 · 측정 주기 확정. 이 지점 이후 변경은 재작업 비용이 커지는 되돌리기 어려운 분기점입니다.", parallel: "발주사: 부품 최종 선정·구매 시작" },
  { w: "W2 · Day 8–14", t: "라즈베리파이 수집 프로그램 개발", d: "저희 비용으로 마련한 동일 부품(Raspberry Pi 5 + PMS7003 + BME280)으로 센서 연동·자동 실행·재전송 로직 개발", parallel: "발주사: 하드웨어 조립·배선 진행 (서로 기다리지 않음)" },
  { w: "W3 · Day 15–24", t: "데이터 수신 서버 · API · DB 구축", d: "측정값 수신·적재, 장치 식별자 기준 구분 저장, 기간 제한 없는 이력 누적 구조 구현", parallel: "발주사: 하드웨어 조립 계속" },
  { w: "W4 · Day 25–32", t: "웹 조회 화면 개발", d: "기간·항목·장치 조건 목록 조회, CSV 다운로드, 장치 상태 확인, 기본 그래프", parallel: "발주사: 조립 완료 목표" },
  { w: "W5 · Day 33–40", t: "통합 테스트 · 발주사 실장치 연동", d: "자체 장비로 검증을 마친 프로그램을 발주사 실제 장치에 연결해 현장 데이터로 재검증", parallel: "발주사: 도로 현장 설치" },
  { w: "W6 · Day 41–45", t: "실운영 검증 · 문서화 · 이관", d: "며칠 실제 운영 후 빠진 측정값 여부 함께 확인 · 매뉴얼·저장 구조 정의서 작성 · 계정·소스코드 인계", parallel: "" },
];

const DELIVERABLES = [
  "전체 소스코드 (발주사 소유 저장소)",
  "DB 스키마",
  "측정값 저장 구조 정의서",
  "설치·구동·배포 매뉴얼",
];

const EXCLUSIONS = [
  "하드웨어 구매·조립·배선 (발주사 범위)",
  "장치에 부착되는 LED 창·터치 패널",
  "외부 고객을 대상으로 한 서비스 기능",
  "별도 UI·UX 디자인 작업 (목록 확인 수준의 화면까지)",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "측정 항목·장치 구성·범위를 함께 검토하고 합의합니다." },
  { n: "2단계", t: "저장 구조 · 측정 주기 확정", icon: Database, color: "purple" as const, out: "DB 스키마 초안, 측정 주기 설정값", chk: "되돌리기 어려운 지점이므로, 저장 구조와 측정 주기를 여기서 명확히 확정합니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "저희 자체 장비로 값이 쌓이는 것을 보여드리는 테스트 장치", chk: "화상 미팅으로 실제 측정값이 서버에 쌓이는 것을 시연합니다." },
  { n: "4단계", t: "2차 기능 개발 (웹 조회)", icon: Plug, color: "blue" as const, out: "목록 조회·CSV·그래프가 붙은 테스트 버전", chk: "직접 조건을 걸어 조회해 보시고 피드백을 반영합니다." },
  { n: "5단계", t: "통합 점검 · 실장치 연동(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "발주사 실제 장치로 연동한 최종 점검 버전", chk: "도로 현장 데이터로 직접 확인하시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 환경 배포본, 소스코드, 사용 안내", chk: "며칠 실운영 후 빠진 측정값이 있는지 함께 확인하고 인수 여부를 판단합니다." },
];

const ESTIMATE_ITEMS = [
  { k: "장치 수집 프로그램", v: "2,000,000", n: "센서 연동 · 자동 실행(systemd) · 전송 실패 시 임시 보관·재전송" },
  { k: "데이터 수신 서버 · API · DB", v: "2,000,000", n: "측정값 수신·적재 · 장치 식별자 구분 저장 · 기간 색인 설계" },
  { k: "웹 조회 화면 · CSV · 그래프", v: "1,500,000", n: "기간·항목·장치 조건 조회 · CSV 다운로드 · 장치 상태 확인 · 기본 시계열 그래프" },
  { k: "테스트 · 배포 · 문서화 · 이관", v: "1,500,000", n: "통합 테스트 · 발주사 명의 서버 배포 · 매뉴얼·저장 구조 정의서 · 소스코드 인계" },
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

const LINE1 = "정밀한 기획이 없어도, 개발관련 지식이 없어도...";
const LINE2 = "저희와 함께라면 가능합니다!!!";

function mixHex(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [r1, g1, b1] = p(a), [r2, g2, b2] = p(b);
  const c = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, "0");
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
}

function sand(text: string, offset: number, grad?: [string, string]) {
  const chars = [...text];
  return chars.map((ch, i) => (
    <span
      key={i}
      className="sand"
      style={{
        animationDelay: `${offset + i * 34}ms`,
        color: grad ? mixHex(grad[0], grad[1], chars.length > 1 ? i / (chars.length - 1) : 0) : undefined,
        ["--dx" as string]: `${((i * 37) % 15) - 7}px`,
        ["--dy" as string]: `${((i * 53) % 13) - 4}px`,
      } as React.CSSProperties}
    >
      {ch === " " ? " " : ch}
    </span>
  ));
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
            <span className="text-base font-bold tracking-tight">도로 미세먼지 IoT</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
          <Eyebrow>Wishket Proposal · 도로 미세먼지 측정 장치 데이터 수집·저장 시스템</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            측정값 한 줄도<br /><span className="gradient-text">잃지 않습니다</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            도로 위 장치가 멈춰도, 통신이 끊겨도 — <b className="text-ink font-semibold">성능을 증명할 데이터는 남습니다</b>.
            이 시스템은 특허로 등록한 측정 방법이 실제로 작동함을 증명하는 <b className="text-ink font-semibold">검증 장비</b>입니다. 화려한 기능보다 측정값이 하나도 빠지지 않고 쌓이는 것이 유일한 성공 조건입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "45일" },
              { k: "견적", v: "700만원" },
              { k: "스택", v: "Raspberry Pi + Next.js" },
              { k: "핵심", v: "데이터 무손실" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-3xl">
            <style>{`
              @keyframes sandIn {
                0%   { opacity: 0; filter: blur(7px); transform: translate3d(var(--dx), var(--dy), 0) scale(0.92); }
                60%  { opacity: 1; }
                100% { opacity: 1; filter: blur(0); transform: translate3d(0, 0, 0) scale(1); }
              }
              .sand { display: inline-block; animation: sandIn 900ms cubic-bezier(0.22, 1, 0.36, 1) both; }
              @media (prefers-reduced-motion: reduce) {
                .sand { animation: none; }
              }
            `}</style>
            <p className="text-xl sm:text-[25px] font-black tracking-tight leading-[1.45]">
              <span className="block text-accent">{sand(LINE1, 0)}</span>
              <span className="block">{sand(LINE2, LINE1.length * 34 + 260, ["#1D4ED8", "#0F766E"])}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 과업 이해 */}
      <Section id="understanding" eyebrow="Understanding" title="과업 이해" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          이 시스템은 외부 고객에게 내놓는 일반적인 서비스가 아니라, <b className="text-ink font-semibold">특허로 등록한 측정 방법이 실제 장치로도 작동함을 증명하는 검증 장비</b>라고 이해했습니다.
          도로에 세운 포집 제품의 성능을, 현장에 가지 않고도 데이터로 확인하는 것이 이번 단계의 목표입니다.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="rounded-[5px] border border-line bg-surface p-5">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">일반 서비스였다면</p>
            <p className="mt-2 text-base text-ink leading-relaxed">화면 개수, 디자인 완성도, 부가 기능이 우선순위였을 것입니다.</p>
          </div>
          <div className="rounded-[5px] border border-primary/30 bg-primary/5 p-5">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">검증 장비이기 때문에</p>
            <p className="mt-2 text-base text-ink leading-relaxed"><b>측정값이 하나도 빠지지 않고 쌓이는 것</b>이 유일한 성공 조건입니다. 그래서 이 제안서도 화면보다 저장 구조의 신뢰성에 가장 많은 분량을 할애했습니다.</p>
          </div>
        </div>
      </Section>

      {/* 승부처 1 — 발주사 가장 걱정하는 것에 대한 답 */}
      <Section id="concern" eyebrow="핵심 승부처 · Concern → Answer" title="일정을 맞추지 못할까 봐 걱정되신다면" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-70 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />} highlight>
        <div className="rounded-[5px] border-l-4 border-accent bg-surface p-6 max-w-3xl mb-8">
          <p className="flex items-start gap-3 text-base italic text-ink leading-relaxed">
            <Quote className="h-5 w-5 shrink-0 mt-0.5 text-accent" />
            “일정을 맞추지 못하는 상황이 가장 우려되는 부분입니다.” — 공고 원문
          </p>
        </div>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          IoT 프로젝트가 늦어지는 진짜 이유는 개발이 느려서가 아니라, <b className="text-ink font-semibold">하드웨어와 소프트웨어가 만나는 지점에서 원인을 못 찾아 시간을 태우기 때문</b>입니다.
          값이 이상하게 나오면 그게 배선 문제인지, 센서 불량인지, 코드 버그인지 구분이 안 돼 며칠씩 흘러가는 경우가 많습니다.
        </p>
        <div className="rounded-[5px] bg-soft p-5 max-w-3xl mb-8">
          <p className="text-base text-ink leading-relaxed">
            그래서 저희는 <b>착수 즉시 동일 부품(Raspberry Pi 5 + PMS7003 + BME280)을 저희 비용으로 갖춰</b> 실물로 개발합니다.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {CONCERN_EFFECTS.map((c) => (
            <GlowCard key={c.t} customSize glowColor={c.color} className="w-full">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><c.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-bold tracking-tight">{c.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{c.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 승부처 2 — 데이터를 잃지 않는 구조 */}
      <Section id="data-integrity" eyebrow="핵심 승부처 · Data Integrity" title="데이터를 잃지 않는 구조" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-70 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />} highlight>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          핵심 원칙은 하나입니다. <b className="text-ink font-semibold">보내고 나서 저장하는 게 아니라, 저장하고 나서 보낸다.</b> 순서를 바꾸는 것만으로 통신이 며칠 끊겨도 복구 후 빈 구간이 채워지는 구조가 됩니다.
        </p>

        <div className="rounded-[5px] border border-line bg-surface p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {DATA_FLOW_STEPS.map((s, i) => (
              <div key={s.t} className="flex items-center gap-3">
                <div className="flex-1 rounded-[5px] border border-line bg-bg p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><s.icon className="h-5 w-5" /></span>
                  <p className="mt-3 text-base font-bold">{s.t}</p>
                  <p className="mt-1 text-sm text-muted">{s.d}</p>
                </div>
                {i < DATA_FLOW_STEPS.length - 1 && (
                  <ArrowRight className="hidden sm:block h-5 w-5 shrink-0 text-muted" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 grid sm:grid-cols-2 gap-3">
            <div className="rounded-[5px] border border-accent/30 bg-accent/5 p-4">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                <p className="text-base font-bold text-ink">전송 성공</p>
              </div>
              <p className="mt-1 text-sm text-muted">서버에 "보냄" 표시가 남습니다.</p>
            </div>
            <div className="rounded-[5px] border border-primary/30 bg-primary/5 p-4">
              <div className="flex items-center gap-2">
                <ListOrdered className="h-4 w-4 text-primary" />
                <p className="text-base font-bold text-ink">전송 실패</p>
              </div>
              <p className="mt-1 text-sm text-muted">장치에 계속 쌓이다가, 연결이 복구되면 <b className="text-ink">밀린 것부터 순서대로</b> 재전송됩니다.</p>
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><RotateCcw className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 재전송 과정에서는 이미 도착한 값이 중복 저장되지 않도록 장치별·시각별로 구분해 처리합니다.</p>
      </Section>

      {/* 아직 정하지 않은 범위 */}
      <Section id="open-scope" eyebrow="Open Scope · 전문가 의견" title="아직 정하지 않은 범위에 대한 의견" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">공고에서 확정하지 못했다고 하신 두 항목에 대해, 저희 의견을 말씀드립니다.</p>

        <div className="space-y-6">
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><Clock className="h-5 w-5" /></span>
              <h3 className="text-lg font-bold">① 측정 주기 — 촘촘히 쌓고, 볼 때 묶어서 보기를 권합니다</h3>
            </div>
            <p className="mt-4 text-base text-muted leading-relaxed max-w-3xl">
              촘촘히 쌓으면 시간당 평균은 언제든 나중에 계산할 수 있지만, 1시간에 한 번만 저장하면 그 사이 구간은 <b className="text-ink font-semibold">영원히 알 수 없습니다</b>.
              도로 미세먼지는 차량 통행에 따라 순간적으로 치솟기 때문에, 1시간 평균만 남기면 포집 제품이 그 피크를 얼마나 잡았는지가 통계에 묻혀 버립니다.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 max-w-xl">
              {[
                { k: "10초 주기", v: "하루 8,640행" },
                { k: "1년 누적", v: "약 315만 행" },
                { k: "저장 용량", v: "수백 MB 수준" },
              ].map((n) => (
                <div key={n.k} className="rounded-[5px] bg-soft p-3 text-center">
                  <p className="text-[12px] text-muted">{n.k}</p>
                  <p className="mt-1 text-base font-bold text-ink tabular-nums">{n.v}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-base text-ink leading-relaxed max-w-3xl">
              <b>권고:</b> 장치는 10~60초 주기로 원본을 그대로 적재하고, 화면에서는 1분·10분·1시간 단위로 묶어 조회합니다. 주기는 <b>코드 수정 없이 설정값으로</b> 바꿀 수 있게 만듭니다.
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted"><ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 다만 장치가 배터리 전원이라면 측정 주기가 소비 전력과 직결되므로, 전원 방식을 먼저 확인이 필요합니다.</p>
          </div>

          <div className="rounded-[5px] border border-line bg-surface p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><LineChart className="h-5 w-5" /></span>
              <h3 className="text-lg font-bold">② 웹 대시보드 — 이번엔 기본 그래프까지만</h3>
            </div>
            <p className="mt-4 text-base text-muted leading-relaxed max-w-3xl">
              숫자 목록만으로는 "포집 제품 켰을 때/껐을 때 차이"가 눈에 잘 들어오지 않습니다. 시계열 선 그래프 하나만 있어도 보고·발표 자료로 그대로 쓸 수 있습니다.
              다만 본격적인 대시보드는 데이터가 어느 정도 쌓여 무엇을 보고 싶은지가 분명해진 뒤에 만드는 편이 낫습니다.
            </p>
            <p className="mt-3 text-base text-ink leading-relaxed max-w-3xl">
              <b>권고:</b> 이번 범위에는 선 그래프 1종 + 항목 토글 + 기간 선택까지만 포함합니다.
            </p>
            <div className="mt-4 rounded-[5px] bg-soft p-4 max-w-3xl">
              <p className="text-base text-ink leading-relaxed"><b className="text-accent">나중에 붙이는 건 쉽습니다</b> — 저장 구조만 제대로 잡으면 화면 작업일 뿐입니다. 그래서 이번 단계의 진짜 핵심은 화면이 아니라 <b>되돌리기 어려운 저장 구조 설계</b>입니다.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* 성공 기준 */}
      <Section id="success" eyebrow="Definition of Done" title="이 프로젝트의 성공 기준" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">전문가로서, 아래 5가지가 확인되면 이 프로젝트는 성공적으로 마무리되었다고 봅니다.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SUCCESS_CRITERIA.map((s, i) => (
            <GlowCard key={s.t} customSize glowColor={s.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><s.icon className="h-5 w-5" /></span>
                  <span className="text-2xl font-extrabold text-primary/30">{i + 1}</span>
                </div>
                <h3 className="mt-4 text-[16px] font-bold leading-snug">{s.t}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{s.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 구현 방식 */}
      <Section id="implementation" eyebrow="How We Build It" title="구현 방식" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">개발자가 없는 발주사께서 이해하실 수 있도록, 7가지 구현 방식을 쉬운 말로 정리했습니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {IMPLEMENTATION.map((f) => (
            <GlowCard key={f.t} customSize glowColor="purple" className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><f.icon className="h-6 w-6" /></span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>
                    <h3 className="text-lg font-bold tracking-tight">{f.t}</h3>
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

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="45일 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          저희 소프트웨어 개발과 <b className="text-ink">발주사의 하드웨어 조립이 병렬로</b> 진행됩니다. <b className="text-ink">2단계(저장 구조·측정 주기 확정)</b> 끝이 되돌리기 어려운 분기점이며, 그 이후로는 계획대로 순서를 밟습니다.
        </p>
        <div className="relative border-l border-line ml-3">
          {TIMELINE.map((m, i) => (
            <div key={i} className="relative pl-8 pb-8 last:pb-0">
              <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full bg-primary ring-4 ring-bg" />
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-sm font-bold text-accent tabular-nums">{m.w}</span>
                <span className="text-[18px] font-bold">{m.t}</span>
              </div>
              <p className="mt-1 text-base text-muted max-w-2xl">{m.d}</p>
              {m.parallel && (
                <p className="mt-2 inline-flex items-center gap-2 rounded-[5px] bg-soft px-3 py-1.5 text-sm text-muted">
                  <GitBranch className="h-3.5 w-3.5 text-accent" /> 병렬 진행 — {m.parallel}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* 관리 · 보고 (정본 유지, 일정 뒤 · 범위 앞) */}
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

            <ReportCircle label="항목별 완료율" sub="설계 → 실장치 연동">
              <div className="w-full px-6 space-y-1.5">
                {STAGE_BARS.map((s) => (
                  <div key={s.k} className="flex items-center gap-2">
                    <span className="w-14 shrink-0 text-[9px] text-muted text-right leading-none">{s.k}</span>
                    <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden"><div style={{ width: `${s.v}%` }} className="h-full rounded-full bg-accent" /></div>
                  </div>
                ))}
              </div>
            </ReportCircle>
          </div>
        </div>
        <p className="mt-8 text-sm text-muted">* 위 수치는 실제 제공되는 진행 리포트의 예시 화면이며, 특정 고객 데이터가 아닙니다.</p>
      </Section>

      {/* 산출물 */}
      <Section id="deliverables" eyebrow="Deliverables" title="산출물" effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-surface p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 기본 산출물</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {DELIVERABLES.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>
        <div className="mt-4 rounded-[5px] border border-accent/30 bg-accent/5 p-6">
          <p className="flex items-center gap-2 text-base font-bold text-ink"><Lightbulb className="h-4 w-4 text-accent" /> 추가로 제공하는 것 — 센서 자가진단 도구</p>
          <p className="mt-2 text-base text-muted leading-relaxed">개발자 없이도 담당자가 센서 연결 상태를 직접 확인할 수 있는 자가진단 도구를 함께 드립니다. 값이 안 나올 때, 저희를 부르지 않고도 배선·전원 문제인지 먼저 확인하실 수 있습니다.</p>
        </div>
      </Section>

      {/* 범위 제외 */}
      <Section id="exclusions" eyebrow="Out of Scope" title="범위 제외" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">범위를 흐릿하게 두지 않는 것이 서로에 대한 신뢰라고 생각합니다. 아래 항목은 이번 견적·일정에 포함하지 않습니다.</p>
        <div className="rounded-[5px] border border-line bg-bg p-6 max-w-3xl">
          <ul className="space-y-2.5">
            {EXCLUSIONS.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Ban className="h-4 w-4 shrink-0 mt-0.5 text-muted" /> {s}</li>)}
          </ul>
        </div>
      </Section>

      {/* 기술 스택 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 화면 예시" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid sm:grid-cols-2 gap-3">
          {STACK_ROWS.map((s) => (
            <div key={s.k} className="flex items-center gap-3 rounded-[5px] border border-line bg-surface p-4">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><s.icon className="h-5 w-5" /></span>
              <div>
                <p className="text-[12px] text-muted">{s.k}</p>
                <p className="text-base font-semibold">{s.v}</p>
                <p className="text-[12px] text-muted mt-0.5">{s.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {STACK_REASONS.map((r) => (
            <div key={r.t} className="rounded-[5px] bg-soft p-4">
              <p className="text-base font-bold text-ink">{r.t}</p>
              <p className="mt-1 text-sm text-muted leading-relaxed">{r.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <AppScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 로우 데이터 열람 화면 예시입니다. 세부 화면은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 유사 프로젝트 */}
      <Section id="portfolio" eyebrow="Similar Work" title="유사 프로젝트" muted border effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">라즈베리파이 하드웨어 실적을 내세우기보다, 이번 과업의 뼈대인 <b className="text-ink">"주기 수집 → 실패 시 재시도 → 이력 누적 → 조회·엑셀"</b> 구조를 실제로 운영해 본 경험을 말씀드립니다.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {PORTFOLIO.map((p) => (
            <GlowCard key={p.t} customSize glowColor={p.color} className="w-full">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><p.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-bold tracking-tight">{p.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{p.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
        <p className="mt-6 rounded-[5px] bg-soft p-4 text-base text-ink leading-relaxed max-w-3xl">
          이번 프로젝트에서 <b className="text-accent">새로 실험할 것이 적다는 점</b>이 45일이라는 일정을 지킬 수 있는 근거입니다.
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

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {ESTIMATE_ITEMS.map((e) => (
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">7,000,000원</span>
          </div>
        </div>
      </Section>

      {/* 유지보수 약속 */}
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가 요청은 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 1년 무료", t: "서버 호스팅 비용 1년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 1년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 1년 무료", t: "유지관리 비용 1년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 1년간 무료로 제공합니다." },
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

      {/* CTA */}
      <section id="cta" className="relative overflow-hidden border-t border-line">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 text-center">
          <Eyebrow>Let&apos;s Start</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight max-w-2xl mx-auto">
            45일 뒤, 도로 위 장치가 보내오는<br />데이터로 성능을 증명하세요
          </h2>
          <p className="mt-4 text-base text-muted max-w-xl mx-auto leading-relaxed">
            저장 구조부터 되돌리기 어려운 지점까지, 확인해야 할 것을 먼저 짚어 드렸습니다. 궁금하신 점은 언제든 편하게 문의해 주세요.
          </p>
          <a href="#estimate" className="mt-8 inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary-hover transition-colors">
            견적 다시 보기 <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>도로 미세먼지 측정 장치 데이터 수집·저장 시스템 · 신규 구축 제안서</p>
          <p>본 문서는 제안용이며, 세부 사항은 협의 후 확정됩니다.</p>
        </div>
      </footer>
    </main>
  );
}

function Section({ id, eyebrow, title, children, muted, border, effect, highlight }: {
  id: string; eyebrow: string; title: string; children: React.ReactNode; muted?: boolean; border?: boolean; effect?: React.ReactNode; highlight?: boolean;
}) {
  return (
    <section id={id} className={`relative overflow-hidden scroll-mt-16 lg:scroll-mt-8 ${muted ? "bg-white/55 backdrop-blur-sm" : ""} ${border ? "border-y border-line" : ""} ${highlight ? "border-y-2 border-primary/25 bg-primary/[0.03]" : ""}`}>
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
