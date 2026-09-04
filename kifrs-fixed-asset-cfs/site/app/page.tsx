import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, MessageSquare, Database,
  CreditCard, Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FEATURES = [
  {
    icon: Database, tag: "01 · Master",
    title: "마스터 · 회계정책 관리",
    points: [
      "법인 마스터 — 14개 법인 코드·통화·회계연도 (USD·TWD·CNY·SGD·JPY·CZK 6개 통화)",
      "회계정책 마스터 — 법인별 내용연수·잔존가액률·상각 개시 시점을 화면에서 등록",
      "환율 마스터 — 분기 기말환율·평균환율을 통화별·기간별 관리",
      "정책 변경 시 적용 시점을 함께 지정해 마감된 과거에 소급되지 않음",
    ],
  },
  {
    icon: Boxes, tag: "02 · Fixed Asset",
    title: "고정자산 등록 · 감가상각",
    points: [
      "자산 등록·수정·상세, 취득부터 현재까지의 상각·변경·처분 이력 한 화면",
      "정액법 자동 상각 — 법인별 정책을 그대로 반영해 월별 산출",
      "엑셀 일괄 업로드 — 필수항목·분류코드·일자형식·자산번호 중복·부서배분 100% 검증",
      "폐기·처분 단건/일괄, 처분 시점 장부가액 기준 처분손익 자동 산출",
    ],
  },
  {
    icon: ShieldCheck, tag: "03 · Close & Reconcile",
    title: "월별 마감 · 검증 · 대사",
    points: [
      "순차 마감 — 직전월 마감 완료 후에만 차월 진행 가능",
      "마감 시점 계산 결과를 스냅샷으로 고정, 이후 변경에도 과거 숫자 불변",
      "마감 재오픈은 권한자만, 해제·재마감 이력 전부 기록",
      "롤포워드 자동 검산 + 원본 자산까지 내려가는 드릴다운 대사",
    ],
  },
  {
    icon: BarChart3, tag: "04 · Consolidation",
    title: "연결결산 (CFS)",
    points: [
      "14개 법인 연결 합산 및 전체·개별 법인 선택 조회",
      "Local 통화 → KRW 환산 (BS 기말환율 · 손익 평균환율, 적용 환율·기준일 동시 기록)",
      "유·무형자산 BS 롤포워드 — 기초+취득−처분−상각=기말",
      "K-IFRS 연결 주석 자동 산출 · Local ↔ K-IFRS 이중장부 비교",
    ],
  },
];

const FLOW = [
  { step: "①", k: "동시 입력 — 서로 밀어내지 않게", v: "자산 1건이 하나의 완결된 저장 단위. 같은 자산 동시 수정은 버전 충돌로 감지해 덮어쓰기 차단. 엑셀 업로드는 전부 성공 또는 전부 취소.", icon: Users, color: "blue" as const },
  { step: "②", k: "마감 — 그 달의 값을 고정", v: "조회할 때마다 다시 계산하지 않습니다. 월 마감 시점에 기초·당월상각·누계·기말을 확정값으로 저장해, 이후 어떤 변경에도 마감된 달은 바뀌지 않습니다.", icon: ShieldCheck, color: "green" as const },
  { step: "③", k: "연결 — 마감된 값만 읽는다", v: "입력 중인 데이터를 실시간으로 끌어오지 않습니다. 상단에 “14개 법인 중 12개 마감 완료”를 항상 표시해 미마감 상태의 숫자를 결산에 쓰는 사고를 막습니다.", icon: Database, color: "purple" as const },
  { step: "④", k: "검산 — 시스템이 스스로 확인", v: "기초+취득−처분−상각=기말이 법인별·자산분류별로 원 단위까지 맞는지 자동 검산하고, 어긋나면 어디에서 얼마가 틀어졌는지 표시합니다.", icon: BarChart3, color: "blue" as const },
  { step: "⑤", k: "이관 — 옮긴 결과를 증명", v: "시험 이관으로 오류를 걸러낸 뒤, 법인별 자산 건수·취득가액·상각누계·기말 장부가액이 원본과 원 단위까지 일치하는 대사표를 만들어 승인받고 확정합니다.", icon: ClipboardCheck, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "화면 · 서버", v: "Next.js (React) — 20~25개 화면을 한 기술로 묶어 구조를 단순하게" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL — 동시 저장에도 어긋나지 않고, 금액을 정확한 십진수로 저장" },
  { icon: ShieldCheck, k: "인증 · 권한", v: "아이디·비밀번호, 암호화 저장, 5회 오류 시 잠금, 4단계 권한 + 법인별 통제" },
  { icon: FileBarChart, k: "엑셀 처리", v: "ExcelJS — 병합 셀·다중 시트·서식 파일까지, 들어오고 나가는 모든 엑셀" },
  { icon: MessageSquare, k: "다국어", v: "한국어·영어·중국어를 코드가 아닌 번역 사전으로 분리 관리" },
  { icon: Server, k: "인프라", v: "클라우드 서버리스 — 월말·분기말에 몰려 쓰는 패턴에 맞춰 월 운영비 최소화" },
];

const TIMELINE = [
  { w: "1단계 · Day 1–20", t: "킥오프 · 요구사항 확정", d: "요구사항 정의서, 회계정책·상각 규칙 정의서(숫자 예시 포함), 데이터 이관 매핑표 초안. 보유하신 기능정의서와 14개 법인 자산 리스트를 함께 보며 법인별 정책 차이를 표로 확정합니다." },
  { w: "2단계 · Day 21–40", t: "화면 설계 · 디자인 확정  ← 되돌리는 지점", d: "화면 설계서(20~25개 화면), 화면 디자인, DB 설계서. 개발 착수 전이라 이 단계까지는 수정 비용이 사실상 없습니다. 서면 확정 후 개발에 들어갑니다." },
  { w: "3단계 · Day 41–75", t: "1차 개발 — 자산이 들어오게", d: "로그인·4단계 권한·감사로그, 마스터 전체, 자산 등록·조회·이력, 엑셀 일괄 업로드와 검증, 감가상각 자동 계산, 다국어 전환. 실제 법인 리스트를 직접 올려 보십니다." },
  { w: "4단계 · Day 76–100", t: "2차 개발 — 마감과 연결결산", d: "폐기·처분, 월별 순차 마감·재오픈, 검증·대사, 연결 합산, 통화 환산, BS 롤포워드, K-IFRS 연결 주석, 이중장부 비교. 과거 기간 실제 데이터로 지금 결산 자료와 대조합니다." },
  { w: "5단계 · Day 101–113", t: "데이터 이관 · 통합 점검 · UAT", d: "14개 법인 이관 완료본과 이관 전후 대사표, 운영 매뉴얼 초안. 실제 법인 담당자가 한 달치를 직접 등록하고 본사에서 마감·연결까지 돌려 보십니다." },
  { w: "6단계 · Day 114–120", t: "최종 검수 · 납품", d: "요구사항 정의서 · 화면 설계서 · 전체 소스코드(발주사 저장소) · DB 스키마 · 배포·운영 매뉴얼 인계." },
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
  "상세 기획 — 요구사항 정의 · 화면설계서 20~25종 · DB 설계",
  "회계정책 · 상각 규칙 정의서 (숫자 예시까지 맞춘 확정본)",
  "UI/UX 디자인 — 반응형 웹, 3개 국어(한·영·중) 레이아웃 고려",
  "공통·인증 — 4단계 권한, 법인별·메뉴별 접근 통제, 감사 로그, 다국어",
  "마스터 — 법인 · 사용자·권한 · 계정과목 · 환율 · 회계정책",
  "고정자산 — 등록·조회·이력, 정액법 자동 상각, 폐기·처분, 엑셀 일괄 업로드",
  "마감·검증 — 월별 순차 마감, 재오픈 통제, raw 대사, 전 화면 엑셀 다운로드",
  "연결결산 — 14개 법인 합산, 통화 환산, BS 롤포워드, K-IFRS 연결 주석, 이중장부 비교",
  "데이터 이관 — 14개 법인 양식 매핑 · 시험 이관 · 이관 전후 대사표",
  "클라우드 서버리스 인프라 구성 · 배포 · 통합 QA · UAT 지원 · 원본 소스코드 일체",
];

const SUCCESS = [
  { icon: ClipboardCheck, t: "이미 정답을 아시는 기간의 숫자가 맞는다", d: "직전 분기 또는 직전 연도 실제 데이터를 넣어 지금 손으로 만드신 결산 자료와 대조하십시오. 법인별 취득가액·상각누계·기말 장부가액이 맞으면 신뢰할 수 있고, 틀리면 어디가 다른지 그 자리에서 드러납니다. 이 대조를 인수 조건에 넣으시길 권합니다." },
  { icon: FileBarChart, t: "BS 롤포워드를 그대로 감사에 낼 수 있다", d: "이 값을 결산 조정에 그대로 쓰신다고 하셨습니다. “화면에 보인다”로는 부족하고, 내려받은 자료가 그대로 감사 자료로 쓰일 수 있어야 합니다. 검산이 자동으로 맞고 각 숫자의 근거를 되짚을 수 있어야 성공입니다." },
  { icon: RefreshCw, t: "회계정책이 바뀌어도 개발자를 부르지 않는다", d: "법인별 내용연수·잔존가액률·상각 개시 시점, 환율, 계정과목이 전부 화면에서 관리됩니다. 법인이 15번째로 늘어도 담당자께서 직접 추가하실 수 있어야 합니다. 이게 안 되면 이 시스템은 몇 년 못 갑니다." },
  { icon: Users, t: "14개 법인 담당자가 실제로 쓰기 시작한다", d: "사내 시스템은 “완성”이 아니라 “전환”이 성공입니다. 해외 법인 담당자가 영어·중국어 화면에서 막힘없이 입력할 수 있어야 합니다. UAT 때 실제 담당자가 한 달치를 직접 등록해 보시고 그 결과로 인수를 판단하시길 제안드립니다." },
];

const UNDECIDED = [
  {
    icon: Boxes, color: "blue" as const, badge: "포함 권고", tone: "rec",
    t: "건설 중인 자산",
    why: "기능 하나가 아니라 자산의 상태 개념입니다. 나중에 붙이려면 이미 쌓인 자산 데이터 구조를 바꾸고 마감된 과거와의 관계를 다시 정리해야 합니다.",
    how: "상각 대상에서 제외한 채 취득원가를 누적하고, 본계정 대체 시점에 대체일·계정과목·금액을 기록하며 정상 자산으로 전환합니다. 대체 이력이 남아 롤포워드에서 “대체로 들어온 금액”이 별도로 보입니다.",
    cost: "+ 300만원 · 120일 내 흡수",
  },
  {
    icon: ShieldCheck, color: "green" as const, badge: "포함 권고", tone: "rec",
    t: "외부 감사인 조회 계정",
    why: "비용 대비 효과가 가장 큽니다. 나중에 붙이려면 권한 체계 전반을 다시 손봐야 하지만, 지금은 권한 유형 하나를 추가하는 수준입니다.",
    how: "조회 전용 권한을 항목별로 제어하고, 계정 유효기간을 설정해 감사 기간이 지나면 자동 비활성화합니다. 조회 가능 기간·법인 범위를 제한하고, 감사인의 모든 조회·다운로드를 별도 로그로 남깁니다.",
    cost: "+ 200만원 · 120일 내 흡수",
  },
  {
    icon: MessageSquare, color: "purple" as const, badge: "제외 권고", tone: "out",
    t: "사용자 지원 챗봇",
    why: "사용자 30명이 월말·분기말에 정해진 절차를 반복하는 시스템입니다. 궁금한 것은 대부분 “이 항목에 뭘 넣나”인데, 그건 챗봇보다 화면 안의 도움말이 훨씬 빠르고 정확합니다.",
    how: "대신 입력 항목마다 도움말을 달고, 월 마감·엑셀 업로드·처분 처리 같은 절차는 화면에서 단계를 안내합니다. 매뉴얼을 잘 만들어 두면 나중에 챗봇을 붙일 때 그대로 학습 자료가 됩니다.",
    cost: "넣을 경우 + 600만원 · 기간 2주 추가",
  },
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 (안성 방문 가능)" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "만들 범위와 일정을 함께 검토하고 합의합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "주요 화면 시안", chk: "시안을 보시고 색·레이아웃·흐름을 확정한 뒤 개발에 들어갑니다." },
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
      <ProposalSidebar />

      {/* mobile nav (사이드바는 lg↑에서만 노출) */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">K-IFRS 고정자산·연결결산</span>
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
          <Eyebrow>Wishket Proposal · 해외 14개 법인 · K-IFRS 연결결산</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            해외 14개 법인 고정자산·감가상각 관리 및<br /><span className="gradient-text">K-IFRS 연결결산 시스템</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            화면 20~25개에 사용자 30명 규모라 시스템 자체가 큰 것은 아닙니다. 이 프로젝트의 난이도는 크기가 아니라 <b className="text-ink font-semibold">정확성</b>에 있습니다.
            고정자산은 한 번 등록한 값이 매월 누적으로 상각되는 구조라, 초기 데이터나 계산 시점이 한 번 어긋나면 그 뒤 <b className="text-ink font-semibold">모든 기간의 숫자가 틀어지고 그것이 외부 회계감사에 그대로 올라갑니다.</b>
          </p>
          <div className="mt-8 rounded-[5px] border border-accent/30 bg-accent/5 p-5 max-w-3xl">
            <p className="text-base text-ink leading-relaxed">
              <b className="font-semibold">회계 판단은 담당자께서, 계산과 시스템화는 저희가</b> 맡는 구조로 설계했습니다.
              법인별 내용연수, 상각 개시 시점, GAAP 조정 규칙, 주석 양식을 저희가 임의로 정하지 않고 전부 화면에서 등록하는 값으로 만듭니다.
              정책이 코드 안에 박히면 정책이 바뀔 때마다 저희를 부르셔야 하고, 무엇보다 회계적 판단을 개발사가 대신하는 것은 위험합니다.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "120일" },
              { k: "견적", v: "70,000,000원" },
              { k: "규모", v: "14개 법인 · 6개 통화" },
              { k: "화면", v: "20~25개 · 3개 국어" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">공고의 2-1~2-5 요구사항을 <b className="text-ink">4개 모듈</b>로 묶어, 자산 등록부터 연결 주석까지 끊기지 않는 하나의 데이터 흐름으로 연결합니다. <span className="text-accent">정책·규칙은 코드가 아니라 화면에서 관리되는 데이터로 존재합니다.</span></p>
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
      <Section id="flow" eyebrow="Data Integrity" title="숫자가 어긋나지 않게 만드는 5개 방어선" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">가장 우려하신 지점이 <b className="text-ink">“14개 법인이 동시에 입력할 때의 유실”</b>과 <b className="text-ink">“연결결산으로 넘어가는 과정의 오류”</b>였습니다. <span className="text-accent">저희는 이 문제를 한 가지 방법으로 막지 않고, 데이터가 지나가는 지점마다 다른 방식으로 다섯 번 막습니다.</span> 한 번 어긋나면 이후 모든 기간이 틀어지는 구조이므로, 어긋난 채로 다음 단계에 넘어가지 못하게 만드는 것이 설계의 뼈대입니다.</p>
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
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 — 무엇을 왜 골랐는가" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 — 6단계 120일" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정에 맞춘 5단계. <b className="text-ink">데이터 모델 설계를 가장 앞단(W1)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 2단계(화면 설계·디자인 확정)까지는 수정 비용이 사실상 없습니다. 내부 품의에 시간이 걸려도 다른 작업이 멈추지 않도록 일정을 병렬로 잡고, 결정이 필요한 사항은 미리 나눠 정리해 드립니다.</p>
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

      {/* 성공 기준 */}
      <Section id="success" eyebrow="Definition of Done" title="이 프로젝트가 성공적으로 끝났다고 보는 기준" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 4], [12, 2], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">전문가 의견을 요청하셔서 말씀드립니다. <b className="text-ink">기능 개수가 아니라 아래 네 가지</b>로 판단하시기를 권합니다.</p>
        <div className="grid sm:grid-cols-2 gap-5">
          {SUCCESS.map((f, i) => (
            <div key={f.t} className="rounded-[5px] border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                <span className="text-[12px] font-semibold uppercase tracking-wider text-accent">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-[18px] font-bold leading-snug">{f.t}</h3>
              <p className="mt-2 text-base text-muted leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-[5px] border border-line bg-soft p-5 max-w-4xl">
          <p className="text-base text-muted leading-relaxed">
            <b className="text-ink">반대로 기대하지 않으시는 게 맞는 것</b>도 말씀드립니다. 각국 로컬 GAAP과 K-IFRS의 차이를 시스템이 스스로 판단해 조정분개를 만들어내는 것은 회계적 판단의 영역이라 시스템이 대신할 수 없습니다.
            저희가 만드는 것은 <b className="text-ink">판단을 담는 그릇</b>입니다 — 담당자께서 조정 규칙을 등록하시면 시스템이 그 규칙대로 전 법인·전 기간에 일관되게 적용하고, 결과를 Local 장부와 나란히 비교해 보여드립니다.
            이 경계를 처음에 분명히 해두는 것이 프로젝트를 지킵니다.
          </p>
        </div>
      </Section>

      {/* 미확정 범위 의견 */}
      <Section id="undecided" eyebrow="Open Items" title="아직 정하지 않은 범위에 대한 의견" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 1], [13, 4], [6, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">세 항목 각각에 대해 저희 권고와 이유, 그리고 이번에 빼더라도 나중에 붙이는 방법을 함께 적었습니다.</p>
        <div className="grid lg:grid-cols-3 gap-5">
          {UNDECIDED.map((u) => (
            <div key={u.t} className="flex flex-col rounded-[5px] border border-line bg-surface p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><u.icon className="h-5 w-5" /></span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${u.tone === "rec" ? "bg-primary/10 text-primary" : "bg-muted/15 text-muted"}`}>{u.badge}</span>
              </div>
              <h3 className="mt-4 text-[18px] font-bold">{u.t}</h3>
              <p className="mt-3 text-base text-muted leading-relaxed"><b className="text-ink font-semibold">왜 —</b> {u.why}</p>
              <p className="mt-3 text-base text-muted leading-relaxed"><b className="text-ink font-semibold">방식 —</b> {u.how}</p>
              <p className="mt-4 rounded-[5px] bg-soft px-3 py-2 text-sm font-semibold text-ink tabular-nums">{u.cost}</p>
            </div>
          ))}
        </div>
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
          산출물: <b className="text-ink">요구사항 정의서 · 화면 설계서 · 전체 소스코드(발주사 소유 저장소) · DB 스키마 · 배포·운영 매뉴얼</b>. 클라우드 계정도 발주사 명의로 개설해 드립니다.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적 — 구성별 M/M 산정 근거" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">본 견적 <b className="text-ink">7,000만원 / 120일</b>. 아래는 구성별 M/M과 산정 근거이며, 미확정 항목과 월간 유지보수는 본 견적과 <b className="text-ink">별도 항목</b>으로 분리했습니다.</p>

        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-4xl">
          {[
            { k: "기획 · 화면설계", mm: "1.5", v: "9,000,000", n: "요구사항 정의, 화면설계서 20~25종, DB 설계, 회계정책·상각규칙 정의" },
            { k: "UI · UX 디자인", mm: "1.0", v: "6,000,000", n: "반응형 웹 20~25개 화면, 3개 국어 레이아웃 고려" },
            { k: "프론트엔드", mm: "3.0", v: "18,000,000", n: "화면 구현, 대량 데이터 표·필터·엑셀 연동, 다국어 전환" },
            { k: "백엔드 · API", mm: "3.5", v: "21,000,000", n: "상각 엔진, 마감·스냅샷, 연결 합산·환산, 롤포워드·주석, 권한·감사로그" },
            { k: "데이터 이관", mm: "0.5", v: "3,000,000", n: "14개 법인 양식 매핑, 시험 이관, 이관 전후 대사표 작성" },
            { k: "테스트 · QA", mm: "1.0", v: "6,000,000", n: "통합시험, 계산 검증(과거 기간 대조), UAT 지원·검수 대응" },
            { k: "PM", mm: "1.0", v: "7,000,000", n: "일정·범위 관리, 주간 보고, 미팅" },
          ].map((e) => (
            <div key={e.k} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
              <div className="min-w-0">
                <p className="text-base text-ink">{e.k} <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted tabular-nums">{e.mm} M/M</span></p>
                <p className="text-sm text-muted mt-1 leading-relaxed">{e.n}</p>
              </div>
              <span className="text-base font-bold tabular-nums text-primary shrink-0">{e.v}원</span>
            </div>
          ))}
          <div className="flex items-center justify-between px-6 py-5 bg-soft">
            <span className="text-base font-bold">합계 <span className="ml-2 text-sm font-semibold text-muted tabular-nums">11.5 M/M</span></span>
            <span className="text-[18px] font-semibold gradient-text tabular-nums">70,000,000원</span>
          </div>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Plug className="h-4 w-4 text-accent" /> 미확정 항목 별도 견적</p>
            <div className="space-y-3">
              {[
                { k: "건설 중인 자산", mm: "0.5", v: "3,000,000", n: "120일 내 흡수 · 포함 권고" },
                { k: "외부 감사인 조회 계정", mm: "0.3", v: "2,000,000", n: "120일 내 흡수 · 포함 권고" },
                { k: "사용자 지원 챗봇", mm: "1.0", v: "6,000,000", n: "기간 2주 추가 · 제외 권고" },
              ].map((e) => (
                <div key={e.k} className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-base text-ink">{e.k} <span className="ml-1.5 text-[11px] font-semibold text-muted tabular-nums">{e.mm} M/M</span></p>
                    <p className="text-sm text-muted mt-0.5">{e.n}</p>
                  </div>
                  <span className="text-base font-bold tabular-nums text-primary shrink-0">+{e.v}원</span>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed">
              1·2번을 모두 포함하실 경우 <b className="text-ink">7,500만원</b>이며 기간은 <b className="text-ink">120일 그대로</b>입니다. 두 항목 모두 기존 구조 위에 얹는 성격이라 별도 일정이 붙지 않습니다.
            </p>
          </div>

          <div className="rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><ShieldCheck className="h-4 w-4 text-accent" /> 월간 유지보수 · 운영 <span className="text-sm font-normal text-muted">(구축비와 별도)</span></p>
            <p className="text-[31px] font-bold gradient-text tabular-nums leading-tight">월 600,000원</p>
            <ul className="mt-4 space-y-2">
              {[
                "정기 점검 · 보안 패치 · 백업 확인",
                "장애 발생 시 대응",
                "월 8시간 이내 소규모 수정·문의 대응 (문구 변경, 조회 조건 추가 등)",
              ].map((t) => <li key={t} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {t}</li>)}
            </ul>
            <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed">
              클라우드 사용료는 실비이며 발주사 명의 계정으로 직접 청구됩니다 (서버리스 구성 기준 <b className="text-ink">월 5~15만원</b> 예상). 대규모 기능 추가는 별도 산정합니다.
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted leading-relaxed max-w-4xl">
          ※ 위 금액과 M/M은 공고 내용을 기준으로 산정한 것으로, 1단계에서 기능정의서와 실제 자산 리스트를 확인한 뒤 조정이 필요하면 그 근거와 함께 말씀드리겠습니다.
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
          <p>해외법인 K-IFRS 고정자산·감가상각 관리 및 연결결산 웹 시스템 · 신규 구축 제안서</p>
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
