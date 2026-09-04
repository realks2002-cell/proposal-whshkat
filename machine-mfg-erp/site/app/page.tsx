import {
  Check, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, MessageSquare, Database,
  Plug, Bell, Search,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  PhoneOff, FileX2, SearchX, PackageX, FileSpreadsheet,
  Wallet, MonitorSmartphone, RotateCw, CloudUpload, WifiOff,
  MessagesSquare, MousePointerClick, FileText, ArrowLeftRight, MonitorPlay,
} from "lucide-react";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { AppScreens } from "@/components/app-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const PROBLEMS = [
  { icon: PhoneOff, t: "전화·문자 주문이 기록으로 안 남습니다", d: "소모품 주문을 전화·문자로 받다 보니, 누가 언제 무엇을 주문했는지 담당자 머릿속과 메시지함에만 남습니다. 담당자가 자리를 비우면 확인할 방법이 없습니다." },
  { icon: FileX2, t: "얼마예요에서 데이터를 못 꺼냅니다", d: "견적서·거래명세서는 만들 수 있지만, 쌓인 데이터를 엑셀로 내려받을 수 없어 정리·분석·백업이 전부 막혀 있습니다." },
  { icon: SearchX, t: "검색이 안 됩니다", d: "\"지난달 그 거래처에 뭘 보냈더라\" 같은 질문에 답하려면 문자함과 메모를 뒤져야 합니다. 거래처·품목·기간으로 찾는 검색 자체가 없습니다." },
  { icon: PackageX, t: "재고와 출고가 따로 놉니다", d: "출고를 처리해도 재고 수량이 자동으로 줄지 않아, 실제 재고와 장부상 재고가 계속 어긋납니다." },
];

const FLOW = [
  { step: "①", k: "거래처 관리", v: "거래처 정보 등록·조회", icon: Users, color: "blue" as const },
  { step: "②", k: "품목·단가", v: "품목·거래처별 단가 등록", icon: Database, color: "green" as const },
  { step: "③", k: "주문 접수", v: "전화·문자 주문을 화면에 기록", icon: ClipboardList, color: "purple" as const },
  { step: "④", k: "출고·발송", v: "출고 처리 및 발송 내역 기록", icon: Boxes, color: "blue" as const },
  { step: "⑤", k: "재고", v: "출고 연동 자동 차감", icon: Layers, color: "green" as const },
  { step: "⑥", k: "견적서·명세서", v: "발행 · PDF · 이메일·문자 발송", icon: FileSpreadsheet, color: "purple" as const },
  { step: "⑦", k: "집계·조회", v: "기간·거래처·품목별 통계·검색", icon: BarChart3, color: "blue" as const },
];

const FEATURES = [
  {
    icon: ClipboardList, tag: "01 · 주문 접수",
    title: "전화·문자 주문을 화면에 바로 기록",
    points: [
      "거래처 · 품목 · 수량 · 요청일을 한 화면에서 입력",
      "접수 즉시 이력으로 남아 언제든 다시 검색 가능",
      "담당자가 바뀌어도 주문 내역이 남아 인수인계 걱정 없음",
      "누락·중복 주문을 접수 단계에서 방지",
    ],
  },
  {
    icon: Users, tag: "02 · 거래처별 단가",
    title: "거래처별 단가 자동 적용",
    points: [
      "거래처마다 다른 소모품 단가를 미리 등록",
      "주문 접수 시 해당 거래처 단가가 자동으로 반영",
      "특별단가 · 할인율은 거래처별로 개별 설정",
      "담당자가 매번 단가를 확인하지 않아도 됨",
    ],
  },
  {
    icon: Boxes, tag: "03 · 재고 자동 차감",
    title: "출고 시 재고 자동 차감",
    points: [
      "출고 처리를 하면 해당 품목 재고가 자동으로 줄어듦",
      "재고 부족 품목은 화면에서 바로 확인",
      "발송 내역과 재고 수량이 항상 일치",
      "수기로 재고를 맞춰보는 작업이 사라짐",
    ],
  },
  {
    icon: FileSpreadsheet, tag: "04 · 견적서 · 명세서",
    title: "견적서·거래명세서 발행 및 발송",
    points: [
      "프로그램에서 바로 견적서 · 거래명세서 생성",
      "PDF로 다운로드하거나 이메일 · 문자로 즉시 발송",
      "지금 쓰시는 양식과 항목 구성을 그대로 유지",
      "발행 이력이 거래처 · 주문과 자동으로 연결",
    ],
  },
  {
    icon: BarChart3, tag: "05 · 집계 · 엑셀",
    title: "기간·거래처·품목별 집계와 엑셀 다운로드",
    points: [
      "원하는 기간 · 거래처 · 품목 기준으로 집계 조회",
      "화면에서 바로 엑셀로 다운로드 (얼마예요에서 막혀 있던 기능)",
      "거래처명 · 품목명 · 기간으로 자유롭게 검색",
      "월말 정산 · 세무 자료 준비 시간을 크게 단축",
    ],
  },
  {
    icon: Send, tag: "06 · 발송 내역 추적",
    title: "발송 내역 추적",
    points: [
      "언제 · 어느 거래처에 · 무엇을 · 얼마나 보냈는지 이력 조회",
      "거래처별 발송 이력을 한 화면에서 확인",
      "재발송 · 재확인 요청이 와도 바로 대응",
      "출고 · 견적서 · 명세서 이력과 하나로 연결",
    ],
  },
];

const WEB_REASONS = [
  { icon: MonitorSmartphone, t: "설치가 필요 없습니다", d: "인터넷이 되는 사무실 어느 PC에서든 브라우저 주소창에 접속만 하면 바로 사용할 수 있습니다." },
  { icon: Users, t: "여러 PC에서 동시에 씁니다", d: "사무실 여러 자리에서 같은 시각에 접속해 같은 데이터를 함께 볼 수 있습니다." },
  { icon: RotateCw, t: "수정 사항이 즉시 반영됩니다", d: "프로그램을 새로 설치하거나 파일을 주고받을 필요 없이, 업데이트가 접속하는 즉시 모든 PC에 반영됩니다." },
  { icon: CloudUpload, t: "자동으로 백업됩니다", d: "데이터가 클라우드 서버에 저장되어 PC 고장 · 분실과 무관하게 안전하게 보관됩니다." },
];

const STACK = [
  { icon: Layers, k: "화면 (프론트엔드)", v: "웹 브라우저에서 바로 쓰는 화면" },
  { icon: Server, k: "데이터 저장 (서버 · DB)", v: "클라우드 서버에 자동 저장 · 백업" },
  { icon: FileSpreadsheet, k: "엑셀 연동", v: "조회 결과를 클릭 한 번에 엑셀로 다운로드" },
  { icon: Send, k: "발행 · 발송", v: "견적서 · 거래명세서 PDF 발급, 이메일 · 문자 발송" },
];

const SCOPE_IN = [
  "거래처 관리 (등록 · 수정 · 검색)",
  "품목 · 단가 관리 (거래처별 단가 포함)",
  "주문 접수 (전화 · 문자 주문 기록)",
  "발송 · 출고 관리",
  "재고 관리 (출고 연동 자동 차감)",
  "견적서 · 거래명세서 발행 + PDF · 이메일 · 문자 발송",
  "기간 · 거래처 · 품목별 집계 · 조회 · 검색",
  "출력 · 엑셀 다운로드",
  "얼마예요 기존 데이터(거래처 · 품목 · 단가) 이전",
  "1년 무상 유지보수",
];

const SCOPE_OUT = [
  { t: "과거 문서 전량 스캔·이전", d: "지금 있는 문서를 전부 옮기는 대신, 실제 업무에서 자주 찾는 최근 데이터부터 우선 이전합니다. 나머지는 필요할 때 그때그때 추가하는 편이 시간 대비 효율적입니다." },
  { t: "문자 자동 발송 (주문 알림 등)", d: "얼마간 프로그램을 직접 써보시면서 어떤 알림이 정말 필요한지 확인한 뒤에 붙이는 것이 낭비가 없습니다." },
  { t: "세밀한 사용자 권한 관리", d: "지금은 소수 인원이 함께 쓰시는 구조라, 실제 조직이 어떻게 운영되는지 지켜본 뒤 필요한 만큼만 설계하는 것이 맞습니다." },
  { t: "회계 프로그램 연동", d: "현재 쓰고 계신 회계 처리 방식과 프로그램을 먼저 확인한 뒤 연동 여부를 정하는 것이 안전합니다." },
];

const TIMELINE = [
  { w: "W1 · Day 1–7", t: "업무 청취 · 요구사항 확정 · 화면 설계 · 디자인 시안", d: "실제 업무 순서를 따라가며 요구사항을 정리하고, 기능 · 화면 목록 문서와 디자인 시안을 확정합니다." },
  { w: "W2–3 · Day 8–21", t: "거래처 · 품목단가 · 주문 접수 개발", d: "거래처 관리, 품목·단가(거래처별 단가 포함), 주문 접수 화면을 개발합니다." },
  { w: "W4–5 · Day 22–35", t: "출고 · 재고관리(자동 차감) 개발", d: "발송·출고 처리와 연동한 재고 자동 차감 로직을 개발합니다." },
  { w: "W6–7 · Day 36–49", t: "견적서 · 명세서 발행/발송 + 집계 · 엑셀 다운로드 개발", d: "PDF 발행, 이메일·문자 발송, 기간·거래처·품목별 집계·검색·엑셀 다운로드를 개발합니다." },
  { w: "W8 · Day 50–56", t: "얼마예요 데이터 이전 + 통합 QA", d: "기존 거래처·품목·단가 데이터를 이전하고 전체 기능을 통합 점검합니다." },
  { w: "W9–10 · Day 57–70", t: "UAT · 최종 검수 · 배포 · 교육 · 핸드오버", d: "실제 데이터로 직접 사용해 보시며 피드백을 반영하고, 최종 검수 후 배포·운영 교육·인계를 진행합니다." },
];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률·일정·이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 커밋·완료 항목·체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ShieldAlert, t: "품질·리스크 가시화", d: "지연·리스크를 숨기지 않고 조기에 공유해 함께 대응합니다." },
];

const WEEK_BARS = [38, 55, 70, 82, 93, 100];
const STAGE_BARS = [
  { k: "기획·설계", v: 100 },
  { k: "디자인", v: 100 },
  { k: "개발", v: 58 },
  { k: "QA", v: 18 },
  { k: "배포", v: 0 },
];

const DISCOVERY = [
  { n: "01", icon: MessagesSquare, color: "blue" as const, t: "하루 업무 순서를 그대로 따라가며 듣습니다", d: "미팅에서 전화를 받는 순간부터 출고까지, 실제 업무가 어떤 순서로 흘러가는지 그대로 따라가며 정리합니다." },
  { n: "02", icon: FileText, color: "green" as const, t: "지금 쓰시는 엑셀·견적서 실물을 화면 설계 재료로 씁니다", d: "새로 상상해서 화면을 그리지 않고, 실제 쓰시는 엑셀·양식 그대로를 기준으로 화면을 설계합니다." },
  { n: "03", icon: ClipboardCheck, color: "purple" as const, t: "1주 안에 기능·화면 목록을 문서로 확정합니다", d: "미팅에서 말로 오간 요구사항을 문서로 정리해 다시 확인받은 뒤 개발에 들어갑니다." },
  { n: "04", icon: ArrowLeftRight, color: "blue" as const, t: "추가 요구는 \"같은 규모 기능과 교환\" 하면 비용이 없습니다", d: "진행 중 새로 필요한 기능이 생기면, 비슷한 규모의 다른 기능과 맞바꾸는 경우 추가 비용 없이 반영합니다. 범위가 순수하게 늘어나는 경우에만 별도로 협의합니다." },
  { n: "05", icon: MonitorPlay, color: "green" as const, t: "2주마다 실제로 동작하는 화면으로 확인하실 수 있습니다", d: "문서나 말이 아니라 직접 클릭해보시는 화면으로 \"이게 맞다 / 아니다\"를 그때그때 판단하실 수 있게 합니다." },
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

const ESTIMATE_ITEMS = [
  { k: "업무 청취 · 요구사항 확정 · 화면 설계 · 디자인 시안 (W1)", v: "2,000,000", n: "실제 업무 순서 청취 · 기능·화면 목록 문서화 · 시안" },
  { k: "거래처 · 품목단가 · 주문 접수 개발", v: "5,500,000", n: "거래처 관리, 거래처별 단가, 주문 접수" },
  { k: "출고 · 재고관리(자동 차감) 개발", v: "4,000,000", n: "발송·출고 처리, 재고 자동 차감" },
  { k: "견적서 · 명세서 발행/발송 + 집계 · 엑셀 다운로드", v: "5,500,000", n: "PDF 발행, 이메일·문자 발송, 집계·검색·엑셀" },
  { k: "얼마예요 데이터 이전 + 통합 QA", v: "2,500,000", n: "거래처·품목·단가 데이터 이전, 통합 점검" },
  { k: "UAT · 최종 검수 · 배포 · 교육 · 핸드오버", v: "2,500,000", n: "사용자 테스트, 배포, 운영 교육, 인계" },
];

const PORTFOLIO = [
  { icon: Server, color: "blue" as const, t: "Us-mil · 미 정부조달 입찰정보 수집 · 분석 B2B SaaS", d: "외부에서 들어온 대량 데이터를 쌓고, 기간 · 분류 · 금액 등 여러 조건으로 검색해 월별 추이와 분포를 집계하며, 조회 결과를 엑셀로 내려받는 시스템입니다. 이번 과업의 \"거래처별 · 품목별 집계, 기간별 조회 · 검색, 엑셀 다운로드\"와 같은 성격의 작업입니다." },
  { icon: Plug, color: "green" as const, t: "예성 · 건설 노무 · 현장관리 종합 플랫폼", d: "발주 건을 등록해 상태를 단계별로 추적하고 발주서를 자동 생성하며, 계약서를 템플릿으로 만들어 전자서명 후 PDF로 발행하고 대량 엑셀 파일을 자동 생성 · 일괄 다운로드하도록 구축했습니다. 주문 상태관리와 견적서 · 거래명세서 발행에 직접 대응합니다." },
  { icon: Database, color: "purple" as const, t: "행복안심동행 · 돌봄 O2O 매칭 · 결제 플랫폼", d: "대상에 따라 다른 단가를 적용하는 동적 가격 관리와 20개가 넘는 관리자 화면, 문자 자동발송을 구축했습니다. 이번 과업의 \"거래처별로 다른 단가\"와 \"문자 발송\" 요구에 대응합니다." },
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
      {ch === " " ? "\u00A0" : ch}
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
            <span className="text-base font-bold tracking-tight">거래처·주문 관리</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 기계 제조사 맞춤형 관리 프로그램</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            엑셀과 흩어진 기록을 ·<br /><span className="gradient-text">하나의 업무 시스템으로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">"전화·문자로 흩어져 있던 소모품 주문과 얼마예요에 갇힌 데이터를, 거래처부터 견적서까지 하나로 이어지는 관리 프로그램으로 옮기는 것"</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">지금까지 미리 정해두지 못한 요구사항을 미팅과 실제 업무를 통해 정확히 듣고, 진행 중 추가되는 요구까지 흔들림 없이 반영하는 것</b>입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "70일" },
              { k: "견적", v: "2,200만원" },
              { k: "스택", v: "웹 기반 프로그램" },
              { k: "핵심", v: "요구사항 정의력" },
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
                0%   { opacity: 0; transform: translate3d(var(--dx), var(--dy), 0); }
                60%  { opacity: 1; }
                100% { opacity: 1; transform: translate3d(0, 0, 0); }
              }
              .sand { display: inline-block; will-change: transform, opacity; backface-visibility: hidden; animation: sandIn 900ms cubic-bezier(0.22, 1, 0.36, 1) both; }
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

      {/* 현재 상황 */}
      <Section id="problem" eyebrow="Current Situation" title="지금 이런 상황이실 겁니다" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">'얼마예요'로 견적서 · 거래명세서는 만들고 계시지만, <b className="text-ink">그 이후가 채워지지 않고 있습니다.</b> 공고를 보고 정리한 현재 상황입니다.</p>
        <div className="grid sm:grid-cols-2 gap-5">
          {PROBLEMS.map((p) => (
            <GlowCard key={p.t} customSize glowColor="purple" className="w-full">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><p.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-bold tracking-tight">{p.t}</h3>
                <p className="mt-2 text-base text-muted leading-relaxed">{p.d}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 해결 구조 */}
      <Section id="flow" eyebrow="Solution Structure" title="거래처부터 집계까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">지금 따로 놀고 있는 <b className="text-ink">거래처 · 품목 · 주문 · 재고 · 견적서</b>를 한 흐름으로 잇습니다. 각 단계가 다음 단계로 정확히 이어지도록 설계하는 것이 이 시스템의 뼈대입니다.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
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

      {/* 핵심 기능 */}
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 기능을 <b className="text-ink">6개 모듈</b>로 나누어, 지금 흩어진 업무를 끊기지 않는 하나의 데이터 흐름으로 연결합니다.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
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

      {/* 기술 스택 — 비개발자용 설명 */}
      <Section id="stack" eyebrow="Why Web" title="웹 프로그램으로 만드는 이유" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">사내에 전산 담당자가 없어도 부담 없이 쓰실 수 있도록, 별도 설치가 필요 없는 <b className="text-ink">웹 프로그램</b>으로 만듭니다.</p>
        <div className="grid sm:grid-cols-2 gap-5">
          {WEB_REASONS.map((r) => (
            <div key={r.t} className="rounded-[5px] border border-line bg-surface p-4">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><r.icon className="h-5 w-5" /></span>
              <h3 className="mt-3 text-base font-bold">{r.t}</h3>
              <p className="mt-1 text-sm text-muted leading-relaxed">{r.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 rounded-[5px] bg-soft p-3 text-sm text-muted max-w-3xl leading-relaxed">
          <WifiOff className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
          다만 인터넷 연결이 필요합니다. 정전이나 인터넷 장애가 생기면 그 시간 동안은 접속이 어려울 수 있다는 점은 미리 말씀드립니다.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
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

      {/* 범위: 1차 포함 / 뒤로 미룰 것 */}
      <Section id="scope" eyebrow="Scope" title="1차에 넣을 것 / 뒤로 미룰 것" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-surface p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 1차 포함 범위</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>

        <div className="mt-8">
          <p className="mb-4 text-base font-bold text-ink">뒤로 미루는 것과 그 이유</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {SCOPE_OUT.map((s) => (
              <div key={s.t} className="rounded-[5px] border border-dashed border-line bg-bg p-4">
                <h3 className="text-base font-semibold text-ink">{s.t}</h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">화면 설계서 · 디자인 시안 · 데이터 스키마 · 원본 소스코드 일체 · 운영 매뉴얼</b>.
        </p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤 (70일)" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정에 맞춘 6단계. <b className="text-ink">업무 청취와 요구사항 확정을 가장 앞단(W1)에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 진행 중 추가되는 요구사항은 아래 "요구사항을 함께 정해 가는 방법"의 교환 원칙에 따라 반영하며, 순수 범위 증가분에 한해 일정을 재협의합니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" muted border effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">계약 후가 더 중요합니다. 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드리고, 매주 정기 보고로 <b className="text-ink font-semibold">"지금 어디까지 됐는지"</b>를 항상 확인하실 수 있게 합니다.</p>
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
            <ReportCircle label="전체 진척률" sub="62% 완료">
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 62%, #E8E5F3 62% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">62%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 50 · 진행 28 · 대기 22">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 50%, #0F766E 50% 78%, #d43e76 78% 100%)" }} />
            </ReportCircle>

            <ReportCircle label="주별 진행" sub="W1 → W10 누적">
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

      {/* 요구사항을 함께 정해 가는 방법 — 승부 섹션 */}
      <Section id="discovery" eyebrow="How We Define Requirements" title="요구사항을 함께 정해 가는 방법" highlight effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          "미팅에서 설명하는 업무 내용과 진행 중 추가되는 요구를 충분히 이해하고 반영해 주는 파트너인지"가 가장 중요하다고 말씀하셨습니다.
          그래서 요구사항을 <b className="text-ink">한 번에 다 받아 적고 끝내지 않고</b>, 아래 방식으로 함께 정해 나갑니다.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DISCOVERY.map((s) => { const Icon = s.icon; return (
            <GlowCard key={s.n} customSize glowColor={s.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><Icon className="h-5 w-5" /></span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-accent">{s.n}</span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold leading-snug">{s.t}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{s.d}</p>
              </div>
            </GlowCard>
          );})}
        </div>
      </Section>

      {/* 협업 · 소통 + 단계별 고객 확인 */}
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
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">22,000,000원</span>
          </div>
        </div>
        <p className="mt-4 flex items-start gap-2 text-sm text-muted max-w-3xl"><Wallet className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 위 견적은 "1차에 넣을 것"으로 정리한 범위 기준이며, 순수 범위 증가가 발생하는 추가 요구는 별도 협의합니다.</p>
      </Section>

      {/* 유사 프로젝트 */}
      <Section id="portfolio" eyebrow="Similar Work" title="유사 프로젝트" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">이번 과업의 뼈대인 <b className="text-ink">"거래처 → 품목·단가 → 주문 → 재고 → 정산"</b> 흐름을 실제로 구축해 본 경험을 말씀드립니다.</p>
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
            70일 뒤, 전화·문자로 흩어지던 주문이<br />하나의 화면에서 관리됩니다
          </h2>
          <p className="mt-4 text-base text-muted max-w-xl mx-auto leading-relaxed">
            정해지지 않은 요구사항은 미팅에서 함께 정하고, 진행 중 추가되는 요구도 원칙을 갖고 반영해 드립니다. 궁금하신 점은 언제든 편하게 문의해 주세요.
          </p>
          <a href="#estimate" className="mt-8 inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary-hover transition-colors">
            견적 다시 보기 <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>거래처 · 품목 · 주문 · 재고 · 견적서 통합 관리 프로그램 · 신규 구축 제안서</p>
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
