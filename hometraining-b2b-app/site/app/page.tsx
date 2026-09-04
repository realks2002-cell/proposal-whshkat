import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, MessageSquare, Database,
  CreditCard, Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  Camera, Radar, Target, UserCheck, Smartphone, Fingerprint,
  FileCheck2, Coins, Sparkles,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Boxes, tag: "01 · 그룹 · 미션",
    title: "초대코드 폐쇄형 그룹 & 미션 자동 집계",
    points: [
      "고객사 발급 초대코드로 입장, 소속 확인 후 전용 공간 진입 (일반 사용자 영역과 완전 분리)",
      "주간·격주 주기로 목표 운동 종목·목표량을 관리자가 지정",
      "모션 트래킹 인식 결과 기반 개인별 달성 여부 자동 판정 및 서버 기록",
      "임직원은 미션별 진행률·달성 여부를 앱에서 바로 확인",
    ],
  },
  {
    icon: Activity, tag: "02 · 모션 트래킹",
    title: "안드로이드 정밀 튜닝 + iOS 신규 구현",
    points: [
      "스쿼트 · 글루트브릿지 · 크런치 횟수 카운트, 과속·잘못된 자세 오류 판별",
      "플랭크는 시간 기반 측정 + 어깨–엉덩이–발목 정렬 유지 여부 확인",
      "안드로이드는 기존 판정 로직을 정밀 튜닝해 오카운트 감소",
      "iOS는 신규 구현, 필수 4종을 안드로이드와 동등한 수준으로 라이브 코칭 화면에 통합",
    ],
  },
  {
    icon: UserCheck, tag: "03 · 대리 운동 방지",
    title: "본인인증 · 기기 바인딩 · 생체 잠금 3중 장치",
    points: [
      "PASS · NICE 본인인증으로 계정 주인을 최초 1회 확정",
      "계정–기기 바인딩으로 한 계정은 등록된 기기에서만 사용 (기기 변경은 승인 절차)",
      "앱 실행 시 Face ID · 지문 생체 잠금으로 실행 시점마다 본인 재확인",
      "기존 소셜 로그인과의 인증 흐름 정리",
    ],
  },
  {
    icon: FileBarChart, tag: "04 · 관리자 리포트",
    title: "고객사가 보는 참여 · 달성 리포트",
    points: [
      "그룹별 참여율 · 미션 달성률 집계",
      "4주 파일럿 · 본운영 기간 기준 조회",
      "임직원 약 700명 규모 대응 설계",
      "집계 기준(참여율의 분모 · 미달성자 처리)을 킥오프에서 먼저 확정해 재계산 방지",
    ],
  },
];

const FLOW = [
  { step: "①", k: "카메라 영상", v: "스마트폰 카메라로 운동 동작을 촬영합니다.", icon: Camera, color: "blue" as const },
  { step: "②", k: "ML Kit · 관절 좌표", v: "구글 ML Kit이 어깨·팔꿈치·무릎 등 관절 좌표를 뽑아줍니다. 완성된 AI를 가져다 쓰는 것이지, 새로 만들지 않습니다.", icon: Radar, color: "green" as const },
  { step: "③", k: "판정 규칙 (신규 개발)", v: "좌표로 관절 각도를 계산해 1회를 세는 규칙 — 스쿼트는 무릎 각도, 플랭크는 정렬 유지 시간.", icon: Target, color: "purple" as const },
  { step: "④", k: "서버 기록", v: "판정 결과가 서버에 저장됩니다.", icon: Server, color: "blue" as const },
  { step: "⑤", k: "미션 달성 집계", v: "개인 · 그룹별 달성 여부가 자동으로 반영됩니다.", icon: BarChart3, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "앱", v: "React Native + Expo(SDK 54), TypeScript — 기존 유지" },
  { icon: Server, k: "서버 · 인프라", v: "Node.js + Express + MongoDB, Cloud Run(asia-northeast3) — 기존 유지" },
  { icon: Database, k: "빌드 · 배포", v: "EAS Build + GitHub Actions — 기존 파이프라인 그대로 사용" },
  { icon: Plug, k: "모션 트래킹", v: "Google ML Kit Pose Detection 유지 — iOS 정식 SDK 존재" },
  { icon: CreditCard, k: "본인인증", v: "PASS · NICE 연동 (가입비 · 수수료는 발주사 부담)" },
  { icon: MessageSquare, k: "알림", v: "Firebase Cloud Messaging — 기존 유지" },
];

const TIMELINE = [
  { w: "Day 1–5", t: "킥오프 · 요구사항 확정", d: "기존 소스 · 인수인계 문서 인계, 검수 기준 확정" },
  { w: "Day 6–12", t: "설계 · 화면 시안 확정", d: "되돌릴 수 있는 마지막 지점 — 이후 변경은 추가 건으로 분류됩니다" },
  { w: "Day 13–30", t: "1차 개발", d: "초대코드 그룹 · 미션 · 달성 자동 집계 · 생체 잠금" },
  { w: "Day 31–48", t: "2차 개발", d: "모션 트래킹(안드로이드 튜닝 → iOS 구현) · 기기 바인딩 · 본인인증 연동" },
  { w: "Day 49–55", t: "통합 검증", d: "iOS · 안드로이드 실기기 QA, 검수 기준 대조" },
  { w: "Day 56–60", t: "스토어 배포 · 인수인계", d: "스토어 배포 반영, 배포 · 운영 매뉴얼 전달" },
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
  "운영 중인 앱 · 서버 소스 인수 및 인수인계 문서 반영",
  "초대코드 발급 · 관리, 그룹 전용 공간 분리",
  "주간 · 격주 미션 설정 및 달성 자동 집계",
  "모션 트래킹 — 안드로이드 정확도 개선 + iOS 신규 구현(필수 4종)",
  "관리자용 참여 리포트 — 그룹별 참여율 · 달성률, 4주 파일럿 기준 조회",
  "생체 잠금(Face ID · 지문) + 계정–기기 바인딩",
  "본인인증(PASS · NICE) 연동 + 기존 소셜 로그인 흐름 정리",
  "iOS · 안드로이드 실기기 검증 및 스토어 배포",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "만들 범위와 일정을 함께 검토하고 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "주요 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: Boxes, color: "green" as const, out: "1차 핵심 기능이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 기능 · 연동 개발", icon: Plug, color: "blue" as const, out: "2차 기능 · 외부 연동이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "실제 데이터로 직접 사용해 보시고, 발견된 항목을 함께 정리합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "운영 환경 배포본, 사용 안내", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

const COST_CONTROL = [
  { icon: FileCheck2, t: "기능 목록을 문서로 고정", d: "킥오프에서 만들 기능 목록을 문서로 확정합니다. 그 문서에 없는 요청은 전부 '추가 건'으로 분류합니다." },
  { icon: ShieldAlert, t: "승인 전에는 착수하지 않음", d: "추가 요구가 나오면 공수 · 금액 · 일정 영향을 담은 견적서를 먼저 서면으로 드립니다. 승인 전에는 작업을 시작하지 않습니다." },
  { icon: Coins, t: "추가 단가를 미리 공개", d: "추가 작업은 1일 350,000원, 반일 단위로 산정합니다. 나중에 협상하지 않습니다." },
  { icon: Sparkles, t: "비용 없이 처리하는 3가지", d: "화면 문구 · 색상 · 배치 수정 / 합의된 기능의 버그 / 저희가 잘못 만든 부분은 추가 비용 없이 처리합니다." },
];

const IDENTITY_LAYERS = [
  { icon: UserCheck, tag: "STEP 1 · 최초 1회", t: "본인인증 (PASS · NICE)", d: "계정을 만드는 시점에 계정 주인이 누구인지 확정합니다.", color: "blue" as const },
  { icon: Smartphone, tag: "STEP 2 · 상시", t: "계정–기기 바인딩", d: "그 계정은 등록된 기기에서만 사용됩니다. 기기를 바꾸려면 승인 절차를 거칩니다.", color: "green" as const },
  { icon: Fingerprint, tag: "STEP 3 · 실행마다", t: "생체 잠금 (Face ID · 지문)", d: "운동을 시작하는 시점마다 그 기기의 주인이 맞는지 다시 확인합니다.", color: "purple" as const },
];

const ESTIMATE_BASE = [
  { k: "기획 · 화면설계 및 디자인", v: "1,300,000" },
  { k: "초대코드 그룹 · 전용 공간 · 미션 설정 · 달성 자동 집계", v: "3,300,000" },
  { k: "관리자용 참여 리포트", v: "900,000" },
  { k: "생체 잠금(Face ID · 지문)", v: "400,000" },
  { k: "실기기 검증 · 스토어 배포 · 인수인계 문서", v: "700,000" },
];

const ESTIMATE_SEPARATE = [
  { k: "① 모션 트래킹 · 안드로이드 정확도 개선", n: "약 8일", v: "1,500,000" },
  { k: "① 모션 트래킹 · iOS 신규 구현 및 라이브 코칭 통합", n: "약 14일", v: "2,000,000" },
  { k: "② 계정–기기 바인딩", n: "약 4일", v: "800,000" },
  { k: "③ 본인인증(PASS · NICE) 연동", n: "약 5일", v: "1,100,000" },
];

const PAYMENT_SCHEDULE = [
  { t: "착수", p: "25%", v: "3,000,000" },
  { t: "설계 · 디자인 확정", p: "25%", v: "3,000,000" },
  { t: "1차 기능 완성", p: "30%", v: "3,600,000" },
  { t: "최종 검수", p: "20%", v: "2,400,000" },
];

const LINE1 = "정밀한 기획이 없어도, 개발관련 지식이 없어도...";
const LINE2 = "저희와 함께라면 가능합니다!!!";

function mixHex(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [r1, g1, b1] = p(a), [r2, g2, b2] = p(b);
  const c = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, "0");
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
}

// 글자를 한 자씩 흩어진 상태에서 모래처럼 내려앉게 한다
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
      {ch === " " ? " " : ch}
    </span>
  ));
}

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
            <span className="text-base font-bold tracking-tight">홈트 B2B 고도화</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">고도화 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 홈트레이닝 앱 임직원 전용 기능 고도화</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            아이폰에서도,<br /><span className="gradient-text">똑같이 세어집니다</span>
          </h1>
          <p className="mt-6 text-lg text-ink font-semibold max-w-3xl leading-relaxed">
            임직원 700명 전용 공간부터 iOS 모션 인식까지 — 기존 앱을 그대로 살려 60일 안에.
          </p>
          <p className="mt-4 text-base text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">"운영 중인 홈트레이닝 앱과 서버를 그대로 이어받아, 대기업 고객사 임직원 700명 전용 기능을 60일 안에 얹는 것"</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">iOS에서 안드로이드와 똑같은 수준으로 동작을 세는 것</b>과 <b className="text-ink font-semibold">착수 후 금액이 늘어나지 않는 구조</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 견적", v: "12,000,000원" },
              { k: "작업 기간", v: "60일" },
              { k: "대상 규모", v: "임직원 약 700명" },
              { k: "판정 기준", v: "iOS · 안드로이드 동일" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 max-w-3xl">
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

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="7가지 범위를 4개 모듈로" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고에 명시된 7가지 과업을 <b className="text-ink">4개 모듈</b>로 묶어, 기존 앱·서버 위에 자연스럽게 얹습니다. <span className="text-accent">신규 앱 · 신규 웹 서비스는 만들지 않습니다.</span></p>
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

      {/* iOS 모션 인식 원리 */}
      <Section id="flow" eyebrow="How It Works" title="아이폰에서도 셀 수 있는 이유" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">개발 지식이 없어도 이해하실 수 있도록, 인식 과정을 <b className="text-ink">다섯 단계</b>로 나눠 그대로 보여드립니다. 관절 위치를 뽑는 <b className="text-ink">인공지능은 이미 완성된 것을 가져다 쓰고</b>, 저희가 새로 만드는 것은 그 좌표로 횟수를 세는 <b className="text-ink">규칙</b>뿐입니다.</p>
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
        <div className="mt-8 rounded-[5px] border border-line bg-soft p-5 max-w-3xl">
          <p className="text-sm font-bold text-ink mb-2 flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> 결정적 근거</p>
          <p className="text-sm text-muted leading-relaxed">현재 앱은 위 ③ 판정 규칙이 이미 별도 TypeScript 모듈로 분리되어 있습니다(인수인계 기술스택 문서에 명시). 안드로이드에서 검증된 규칙이 이미 코드로 존재한다는 뜻입니다. <b className="text-ink font-semibold">iOS 작업은 백지에서 새로 만드는 게 아니라, iOS에서 좌표를 뽑아 이미 있는 규칙에 연결하는 일</b>입니다.</p>
        </div>
      </Section>

      {/* 대리 운동 방지 3중 장치 */}
      <Section id="identity-lock" eyebrow="Anti-Proxy Design" title="대리 운동을 막는 3중 장치" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">모션 인식은 <b className="text-ink">동작을 수행했는지만 판정</b>하고, 그 동작을 한 사람이 누구인지는 확인하지 못합니다. 이 사실을 그대로 인정하고, <b className="text-ink">신원 확인은 아래 3중 장치가 전담</b>하도록 설계했습니다.</p>
        <div className="grid sm:grid-cols-3 gap-5">
          {IDENTITY_LAYERS.map((l) => (
            <GlowCard key={l.t} customSize glowColor={l.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><l.icon className="h-5 w-5" /></span>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{l.tag}</p>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{l.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{l.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[5px] bg-soft p-5 max-w-4xl">
          <span className="text-sm font-semibold text-ink">본인인증</span><span className="text-accent font-bold">+</span>
          <span className="text-sm font-semibold text-ink">기기 바인딩</span><span className="text-accent font-bold">+</span>
          <span className="text-sm font-semibold text-ink">생체 잠금</span><span className="text-accent font-bold">=</span>
          <span className="text-sm font-bold text-primary">"이 기록은 이 사람이 이 기기에서 했다"</span>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">세 개가 함께 묶여야 성립합니다. 하나라도 빠지면 구멍이 생깁니다.</p>
      </Section>

      {/* 기술 스택 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 화면 예시" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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

        <div className="mt-6 rounded-[5px] bg-soft p-5 max-w-3xl">
          <p className="text-sm font-bold text-ink mb-2">스택을 바꾸지 않는 이유</p>
          <p className="text-sm text-muted leading-relaxed">이 앱은 이미 운영 중이고 두 스토어에 정식 출시되어 있습니다. 스택을 바꾸면 이번 과업과 무관한 위험이 새로 생깁니다. 예산과 기간은 새 기능에 쓰는 것이 맞다고 판단해 React Native · Node.js · MongoDB · Cloud Run · ML Kit을 전부 그대로 유지하는 것을 권합니다.</p>
        </div>
        <div className="mt-4 rounded-[5px] border border-line bg-bg p-5 max-w-3xl">
          <p className="text-sm font-bold text-ink mb-2">모션 트래킹 방식 — ML Kit 유지 권고</p>
          <p className="text-sm text-muted leading-relaxed">iOS에도 ML Kit 정식 SDK가 있어 안드로이드와 <b className="text-ink font-semibold">같은 관절 정의</b>를 쓸 수 있고, 그래야 두 기기의 판정 결과가 같아집니다. Apple Vision 프레임워크로 갈아타면 관절 정의가 달라져 두 기기를 맞추는 일이 오히려 커집니다.</p>
        </div>

        <div className="mt-10">
          <AppScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 신규 화면은 기존 앱의 디자인 체계를 따르며, 세부 시안은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 미확정 2항목 의견 */}
      <Section id="scope-decisions" eyebrow="Open Questions" title="아직 정하지 않은 2가지 — 저희 의견" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고에서 아직 정하지 못했다고 밝히신 2가지에 대해, 전문가로서의 의견을 먼저 드립니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          <GlowCard customSize glowColor="blue" className="w-full">
            <div>
              <span className="inline-flex items-center rounded-full bg-primary/15 px-3 py-1 text-[12px] font-semibold text-primary">포함 권장</span>
              <h3 className="mt-3 text-[18px] font-bold">관리자용 참여 리포트</h3>
              <ul className="mt-3 space-y-2">
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 대기업 고객사에 공급하는 B2B 프로그램의 실질 결과물은 "임직원이 얼마나 참여했는가"입니다.</li>
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 없으면 4주 파일럿이 끝났을 때 고객사에 제출할 것이 없습니다.</li>
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 데이터는 운영 중 계속 쌓이므로 화면은 나중에 붙일 수 있지만, <b className="text-ink font-semibold">집계 기준(참여율의 분모, 미달성자 처리)은 지금 정해야</b> 나중에 과거 데이터를 다시 계산하지 않습니다.</li>
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 이번 견적에 관리자용 참여 리포트를 포함했습니다.</li>
              </ul>
            </div>
          </GlowCard>
          <GlowCard customSize glowColor="green" className="w-full">
            <div>
              <span className="inline-flex items-center rounded-full bg-accent/15 px-3 py-1 text-[12px] font-semibold text-accent">절충안 권장</span>
              <h3 className="mt-3 text-[18px] font-bold">iOS 플랭크 판정 방식</h3>
              <ul className="mt-3 space-y-2">
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 시간만 재면 폰만 세워두고 다른 일을 해도 달성 처리됩니다.</li>
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 안드로이드와 완전히 동일한 자세 판정(세부 오류 분류)까지 넣으면 비용이 늘어납니다.</li>
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> <b className="text-ink font-semibold">"어깨–엉덩이–발목이 일직선 범위일 때만 시간이 흐르고, 무너지면 멈춘다"</b> 정도만 넣어도 대부분의 허점을 막을 수 있습니다.</li>
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 이 절충안을 이번 견적(iOS 신규 구현 항목)에 포함했습니다. 세부 오류 판별은 파일럿 결과를 보고 2차로 판단하는 편을 권합니다.</li>
                <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 확인 필요: 실제 사용 환경(조명 · 거치 각도)에 따라 정확도 편차가 있을 수 있어 킥오프에서 검증 조건을 함께 정합니다.</li>
              </ul>
            </div>
          </GlowCard>
        </div>
      </Section>

      {/* 검수 합격 기준 */}
      <Section id="acceptance" eyebrow="Acceptance Criteria" title="검수 합격 기준 — 숫자로 먼저 정합니다" effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">"정밀 튜닝", "프로덕션 수준"이라는 표현에는 합격선이 없습니다. 끝없는 튜닝을 막기 위해, 합격 기준을 저희가 먼저 숫자로 제시합니다.</p>
        <div className="rounded-[5px] border border-line bg-surface p-6">
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Target className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 종목별 지정 자세로 30회 반복 시 카운트 오차 ±1회 이내</li>
            <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Target className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 지정한 오류 동작(과속 · 반쪽 동작) 시나리오에서 오카운트 없음</li>
            <li className="flex gap-2.5 text-base text-muted leading-relaxed"><Smartphone className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> iOS · 안드로이드 동일 조건 촬영 시 두 기기 카운트 차이 1회 이내</li>
            <li className="flex gap-2.5 text-base text-muted leading-relaxed"><ClipboardCheck className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 검증 기기 · 조명 · 촬영 거리 조건은 킥오프에서 함께 확정</li>
          </ul>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-4 text-sm text-ink leading-relaxed max-w-3xl">
          <b className="font-semibold">마지막 인수 기준:</b> 임직원 1명이 초대코드 입력부터 미션 달성, 관리자 리포트 반영까지 실제로 한 바퀴 돌려보고 인수 여부를 판단합니다.
        </p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정에 맞춘 6단계. <b className="text-ink">2단계(설계 · 시안 확정)를 되돌릴 수 있는 마지막 지점으로 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> Google Play · App Store 심사 기간은 스토어 배포 단계(Day 56~60)에 버퍼로 포함되어 있습니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">계약 후가 더 중요합니다. 대표님 한 분이 요구사항 확정과 검수를 모두 맡으시는 만큼, 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드리고, 매주 정기 보고로 <b className="text-ink font-semibold">"지금 어디까지 됐는지"</b>를 항상 확인하실 수 있게 합니다.</p>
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
      <Section id="scope" eyebrow="Scope" title="작업 범위 & 산출물" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-surface p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 포함 범위</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">수정 · 추가된 전체 소스코드(발주사 소유 저장소 반영) · iOS 모션 트래킹 모듈 구조 및 종목별 판정 로직 정의 문서 · 스토어 배포 가능한 빌드(기존 파이프라인 반영) · 변경 사항 기준 배포 · 운영 매뉴얼</b>.
        </p>
        <p className="mt-2 text-sm text-muted leading-relaxed max-w-3xl">신규 웹 서비스 · 신규 앱 개발은 포함하지 않습니다 — 운영 중인 앱과 서버 기반의 고도화입니다.</p>
      </Section>

      {/* 금액이 늘어나지 않는 구조 */}
      <Section id="cost-control" eyebrow="Cost Control" title="금액이 늘어나지 않는 구조" effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">"착수한 뒤에 금액이 예상 밖으로 늘어나는 상황을 가장 우려한다"고 밝혀주셨습니다. 그래서 이번 견적은 처음부터 <b className="text-ink">늘어나지 않는 구조</b>로 설계했습니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COST_CONTROL.map((c) => { const Icon = c.icon; return (
            <div key={c.t} className="rounded-[5px] border border-line bg-surface p-4">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-3 text-base font-bold">{c.t}</h3>
              <p className="mt-1 text-sm text-muted leading-relaxed">{c.d}</p>
            </div>
          );})}
        </div>
        <div className="mt-6 rounded-[5px] border border-accent/30 bg-accent/10 p-5 max-w-3xl">
          <p className="flex items-center gap-2 text-base font-bold text-ink"><ShieldCheck className="h-5 w-5 text-accent" /> 모션 인식 정확도 튜닝은 몇 번을 반복해도 추가 비용을 청구하지 않습니다.</p>
        </div>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고에서 구분을 요청하신 대로, <b className="text-ink">본 견적</b>과 <b className="text-ink">별도 구분 항목(모션 트래킹 · 기기 바인딩 · 본인인증)</b>을 나누어 표기합니다.</p>
        <div className="grid lg:grid-cols-2 gap-6 max-w-5xl">
          <div className="rounded-[5px] border border-line bg-bg overflow-hidden">
            <div className="px-6 py-3 bg-soft border-b border-line">
              <p className="text-sm font-bold text-ink">본 견적</p>
              <p className="text-xs text-muted mt-0.5">그룹 · 미션 · 리포트 · 생체 잠금 등</p>
            </div>
            {ESTIMATE_BASE.map((e) => (
              <div key={e.k} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
                <p className="text-sm text-ink">{e.k}</p>
                <span className="text-sm font-bold tabular-nums text-primary shrink-0">{e.v}원</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-6 py-3 bg-soft/60">
              <span className="text-sm font-bold">소계</span>
              <span className="text-sm font-bold text-ink tabular-nums">6,600,000원</span>
            </div>
          </div>

          <div className="rounded-[5px] border border-line bg-bg overflow-hidden">
            <div className="px-6 py-3 bg-soft border-b border-line">
              <p className="text-sm font-bold text-ink">별도 구분 항목</p>
              <p className="text-xs text-muted mt-0.5">공고 요청에 따라 본 견적과 구분 표기</p>
            </div>
            {ESTIMATE_SEPARATE.map((e) => (
              <div key={e.k} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
                <div>
                  <p className="text-sm text-ink">{e.k}</p>
                  <p className="text-xs text-muted mt-0.5">{e.n}</p>
                </div>
                <span className="text-sm font-bold tabular-nums text-primary shrink-0">{e.v}원</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-6 py-3 bg-soft/60">
              <span className="text-sm font-bold">소계</span>
              <span className="text-sm font-bold text-ink tabular-nums">5,400,000원</span>
            </div>
          </div>
        </div>

        <div className="mt-6 max-w-5xl rounded-[5px] bg-soft p-5 flex items-center justify-between">
          <span className="text-base font-bold">총 금액 (본 견적 + 별도 구분 항목)</span>
          <span className="text-xl font-semibold gradient-text tabular-nums">12,000,000원</span>
        </div>

        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          별도 구분 항목의 작업일수(약 31일)는 <b className="text-ink font-semibold">60일 전체 일정 안에서 진행되는 작업일수</b>이며, 60일에 추가로 더해지는 기간이 아닙니다. 본인인증 기관(PASS · NICE) 가입비 · 건당 수수료는 발주사가 직접 계약 · 부담하며, 본 견적에는 연동 개발비만 포함됩니다.
        </p>

        <div className="mt-10 max-w-5xl">
          <p className="mb-3 text-sm font-bold text-ink">지급 조건</p>
          <div className="grid sm:grid-cols-4 gap-3">
            {PAYMENT_SCHEDULE.map((p) => (
              <div key={p.t} className="rounded-[5px] border border-line bg-bg p-4">
                <p className="text-[12px] text-muted">{p.t}</p>
                <p className="mt-1 text-base font-bold text-ink">{p.p}</p>
                <p className="text-sm text-muted tabular-nums">{p.v}원</p>
              </div>
            ))}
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
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가 요청은 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 1년 무료", t: "서버 호스팅 비용 1년 무료", d: "이미 운영 중인 Cloud Run 인프라를 그대로 쓰시므로 추가 부담이 없습니다. 저희가 새로 올리는 서버 자원이 있다면 1년간 저희가 부담합니다." },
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

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>홈트레이닝 앱 임직원 전용 기능 고도화 · 고도화 제안서</p>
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
