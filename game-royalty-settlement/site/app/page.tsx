import {
  Check, ArrowRight, Server, XCircle,
  Boxes, Users, Database, Coins,
  Bell, Globe2,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  Upload, Layers, GitMerge, FileText,
  FileSpreadsheet, ClipboardX, ScanEye, Code2, Settings2,
  Timer, GitCompare, UserPlus, FileCheck2, Lock,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { GrsScreens } from "@/components/grs-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const FLOW = [
  { step: "①", k: "수집", v: "채널별 로우 데이터 업로드", icon: Upload, color: "blue" as const },
  { step: "②", k: "표준화", v: "매핑·보완입력·OCR로 표준 항목 변환", icon: Layers, color: "green" as const },
  { step: "③", k: "통합", v: "게임·채널·기간별 매출 통합 조회", icon: GitMerge, color: "purple" as const },
  { step: "④", k: "정산", v: "게임별 로열티 자동 산출·확정", icon: Coins, color: "blue" as const },
  { step: "⑤", k: "보고서", v: "정산 대상별 양식 그대로 출력", icon: FileText, color: "green" as const },
];

const RAW_TIERS = [
  {
    icon: FileSpreadsheet, tag: "1단계 · 난이도 하", title: "엑셀 · CSV 채널",
    lead: "닌텐도·스팀 등 표 형태 파일을 제공하는 채널",
    points: [
      "열 매핑 규칙을 화면에서 한 번 등록 → 다음 분기부터 파일만 올리면 자동 반영",
      "채널이 열 순서·항목명을 바꿔도 매핑만 수정하면 끝, 개발 불필요",
      "업로드 시 합계·건수를 원본과 자동 대조해 어긋나면 화면에서 바로 경고",
    ],
  },
  {
    icon: ClipboardX, tag: "2단계 · 난이도 중", title: "정보가 부족한 채널",
    lead: "단가·통화·정산 대상 등이 파일에 다 담기지 않은 채널",
    points: [
      "부족한 항목은 게임 마스터의 기준 정보로 자동 보완",
      "채워지지 않은 값은 업로드 후 보완 입력 화면에서 담당자가 직접 채움",
      "무엇이 비어 있는지 목록으로 먼저 보여줘 빠뜨리는 일을 방지",
    ],
  },
  {
    icon: ScanEye, tag: "3단계 · 난이도 상", title: "이미지로만 제공되는 채널",
    lead: "표 형태 정산 리포트를 캡처·이미지로만 주는 채널",
    points: [
      "AI Vision OCR이 표를 읽어 자동 추출 → 초안 생성",
      "원본 이미지와 추출 결과를 나란히 놓고 담당자가 확인·수정하는 화면 제공",
      "정산 금액이라 \"100% 자동\"이라 하지 않음 — 다만 처음부터 옮겨 적는 것과 채워진 값을 검토하는 것은 시간이 다름",
      "손글씨가 아닌 인쇄된 리포트라 인식률이 높게 나오는 영역",
    ],
  },
];

const SCOPE_5 = [
  {
    icon: Upload, tag: "2-1 · 판매 데이터 수집", title: "채널별 로우 데이터 업로드",
    points: [
      "5~6개 채널 정산 로우 데이터 파일 업로드 및 파싱",
      "채널별 양식 매핑 규칙 등록·수정 화면",
      "업로드 시 합계·건수 자동 대조 및 경고",
    ],
  },
  {
    icon: LayoutDashboard, tag: "2-2 · 매출 통합 대시보드", title: "게임·채널·기간별 통합 조회",
    points: [
      "게임별·채널별·기간별 판매 수량 및 매출 조회",
      "분기 수집 현황 — 채널별 데이터 수집 완료 여부 한눈에 확인",
      "엑셀 다운로드",
    ],
  },
  {
    icon: Coins, tag: "2-3 · 로열티 정산", title: "게임별 정산 산출·확정",
    points: [
      "게임별 정산 조건(대상·통화·산정 기준) 등록·관리",
      "입금 시점 환율 기준 원화 환산 (사내 ERP 인식 기준과 동일)",
      "분기 단위 자동 계산 → 검토·확정 처리",
      "예외 조정 및 조정 사유 기록",
    ],
  },
  {
    icon: FileText, tag: "2-4 · 로열티 보고서", title: "자동 생성 및 양식 관리",
    points: [
      "정산 대상별 로열티 보고서 자동 생성",
      "정산 대상별 보고 양식 등록·관리",
      "엑셀·PDF 다운로드",
    ],
  },
  {
    icon: Layers, tag: "2-5 · 기준 정보 · 권한", title: "게임 · 채널 마스터, 계정 관리",
    points: [
      "게임 마스터 — 콘솔 게임 수십 종 기본 정보 및 판매 채널 연결",
      "채널 마스터 — 판매 채널 등록 및 수집 계정 정보 관리",
      "계정·권한 — 부서 담당자 계정 및 메뉴 접근 권한 설정",
    ],
  },
];

const STACK = [
  { icon: Boxes, k: "관리자 웹", v: "Next.js + React", d: "브라우저만 있으면 별도 설치 없이 바로 접속해 쓸 수 있는 화면입니다." },
  { icon: Database, k: "서버 · DB", v: "Node.js(NestJS) + PostgreSQL", d: "정산 금액처럼 숫자가 한 치도 어긋나면 안 되는 데이터를 정확하게 저장·계산하는 조합입니다." },
  { icon: FileSpreadsheet, k: "엑셀 파싱·생성", v: "SheetJS · ExcelJS", d: "채널이 보낸 엑셀 파일을 읽어 들이고, 정산 보고서를 엑셀 양식 그대로 생성하는 라이브러리입니다." },
  { icon: ScanEye, k: "이미지 데이터 판독", v: "AI Vision OCR + 확인 화면", d: "이미지로만 제공되는 채널의 표를 자동으로 읽어 초안을 만들고, 담당자가 원본과 나란히 놓고 확인합니다." },
  { icon: FileText, k: "PDF 보고서", v: "pdf-lib", d: "기존에 쓰시는 보고서 양식 위에 계산된 값을 얹어 채우는 방식으로, 화면 캡처가 아니라 원본 양식 그대로 출력됩니다." },
  { icon: Coins, k: "환율", v: "환율 API + 수기 보정", d: "공개 환율 API로 매일 자동 수집하고, 예외적인 경우 수기로 보정할 수 있습니다." },
  { icon: Server, k: "인프라", v: "표준 컨테이너 구성", d: "특정 클라우드에 종속되지 않는 표준 구성으로 배포합니다. 사내 IT팀이 나중에 인계받아 운영·이관하기 쉽습니다." },
  { icon: Lock, k: "권한 · 보안", v: "역할별 접근 제어", d: "담당자별로 조회만 가능한 권한과 확정까지 가능한 권한을 나눠 부여합니다." },
];

const TIMELINE = [
  { w: "1~30일", t: "기획 · 정산 규칙 확정", d: "요구사항 정의서, 로열티 산정 규칙 정의서, 전체 일정표 산출. 채널 5~6곳의 실제 로우 데이터 샘플을 받아 채널별 난이도(엑셀/보완입력/이미지)를 확정합니다. 공고에서 기획에 1개월을 전제하셨으므로 그대로 반영했습니다." },
  { w: "31~45일", t: "화면 설계 · 디자인 시안 확정", d: "화면 설계서, 관리자 웹 디자인 시안. 개발 착수 전 마지막으로 되돌릴 수 있는 지점입니다 — 확정 전까지 수정 비용이 사실상 없습니다." },
  { w: "46~66일", t: "1차 기능 개발", d: "채널 업로드·양식 매핑, 매출 통합 대시보드, 게임·채널 마스터, 계정·권한이 동작하는 테스트 버전. 화상 미팅으로 데모를 시연하고 피드백을 반영합니다." },
  { w: "67~80일", t: "2차 기능 개발", d: "게임별 정산 조건, 환율 적용, 분기 정산 산출·확정, 예외 조정, 보고서 생성·양식 관리, 엑셀·PDF 출력이 붙은 테스트 버전. 같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { w: "81~87일", t: "통합 점검 · 사용자 테스트(UAT)", d: "지난 분기 실제 데이터를 그대로 넣어 기존 정산 보고서와 숫자를 직접 대조합니다. 시연용 데이터가 아니라 실제 업무로 확인하는 방식입니다." },
  { w: "88~90일", t: "최종 검수 · 납품", d: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

const DELIVERABLES = ["요구사항 정의서", "화면 설계서", "로열티 산정 규칙 정의서", "전체 소스코드(발주사 소유 저장소)", "DB 스키마", "배포 · 운영 매뉴얼"];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "진척률·일정·이슈를 언제든 열어 보실 수 있는 보드를 상시 제공합니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 완료 항목·체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ShieldAlert, t: "품질·리스크 가시화", d: "지연·리스크를 숨기지 않고 조기에 공유해 함께 대응합니다." },
];

const WEEK_BARS = [22, 38, 55, 70, 85, 100];
const STAGE_BARS = [
  { k: "기획·설계", v: 100 },
  { k: "디자인", v: 60 },
  { k: "개발", v: 20 },
  { k: "QA", v: 0 },
  { k: "배포", v: 0 },
];

const SCOPE_IN = [
  "상세 기획 — 요구사항 정의, 화면설계, 로열티 산정 규칙·정산 정책 정의, DB 설계",
  "UI/UX 디자인 — 관리자 웹 화면",
  "판매 데이터 수집 — 로우 데이터 업로드·파싱, 채널별 양식 매핑",
  "매출 통합 대시보드 — 게임·채널·기간별 조회, 분기 수집 현황, 엑셀 다운로드",
  "로열티 정산 — 정산 조건 관리, 환율 적용, 분기 산출·확정, 예외 조정",
  "로열티 보고서 — 자동 생성, 양식 관리, 엑셀·PDF 다운로드",
  "기준 정보 · 권한 — 게임 마스터, 채널 마스터, 계정·권한 관리",
  "인프라 구축·배포 — 서버 환경 구성과 배포",
];

const SCOPE_OUT = [
  "모바일 앱",
  "봇을 통한 채널 자동 로그인·수집 (1차 제외 · 2차 확장 검토)",
  "과거 분기 정산 데이터 이관",
  "사내 ERP와의 직접 연동",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항·정산 규칙 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 로열티 산정 규칙 정의서, 전체 일정표", chk: "현재 쓰시는 정산 보고서·게임별 정산 기준을 함께 놓고 항목을 정리하고, 채널 샘플로 난이도를 확정합니다." },
  { n: "2단계", t: "화면 설계 · 디자인 시안 확정", icon: Palette, color: "purple" as const, out: "화면 설계서, 관리자 웹 디자인 시안", chk: "화면을 순서대로 보시며 실제 업무 흐름과 맞는지 확인합니다. 확정 전까지 자유롭게 수정 요청하실 수 있습니다." },
  { n: "3단계", t: "1차 기능 개발", icon: Boxes, color: "green" as const, out: "채널 업로드·양식 매핑, 매출 통합 대시보드가 동작하는 테스트 버전", chk: "화상 미팅으로 데모를 시연하고, 직접 만져 보신 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "2차 기능 개발", icon: ClipboardCheck, color: "blue" as const, out: "로열티 정산·보고서 생성이 붙은 테스트 버전", chk: "같은 방식으로 데모·피드백을 한 번 더 거칩니다." },
  { n: "5단계", t: "통합 점검 · 사용자 테스트(UAT)", icon: GitCompare, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전", chk: "지난 분기 실제 데이터를 넣어 기존 보고서와 숫자를 직접 대조합니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "전체 소스코드(발주사 소유 저장소), DB 스키마, 배포·운영 매뉴얼", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

const UNDECIDED = [
  {
    icon: Upload, color: "blue" as const, n: "① 판매 데이터 수집 방식",
    q: "봇 자동 수집 vs 담당자 업로드",
    a: "1차는 담당자 업로드를 권장합니다. 봇 자동 로그인은 채널 파트너 포털의 2단계 인증·캡차에 막히고, 사이트가 개편될 때마다 멈춥니다. 분기에 한 번 쓰는 기능을 위해 상시 관리 부담을 지는 것은 수지가 맞지 않고, 봇이 멈춘 것을 정산 마감 직전에 알게 되면 오히려 일정이 위험해집니다.",
    note: "수집 단계와 처리 단계를 분리해 설계하므로, 나중에 특정 채널만 자동 수집을 붙이실 때 그 채널 앞단에만 얹으면 되고 이후 로직은 그대로 씁니다. 대신 업로드 자체는 아주 가볍게 만듭니다 — 여러 파일 한 번에 끌어다 놓기, 채널 자동 인식, 중복 업로드 차단.",
  },
  {
    icon: Layers, color: "purple" as const, n: "② 로우 데이터 표준화 범위",
    q: "어디까지 자동, 어디부터 사람 확인",
    a: "채널별로 \"자동 + 사람 확인\"의 경계를 채널 등록 화면에서 설정하는 것을 권장합니다. 엑셀 채널은 완전 자동, 정보가 부족한 채널은 보완 입력, 이미지 채널은 추출 후 확인으로 나눕니다.",
    note: "이미지로만 제공하던 채널이 나중에 엑셀을 제공하기 시작하면 매핑 규칙만 등록해 1단계로 옮기시면 됩니다. 데이터 구조는 그대로 유지됩니다.",
  },
  {
    icon: Coins, color: "green" as const, n: "③ 게임별 정산 기준 통일",
    q: "하나의 규칙으로 통일 vs 유형화",
    a: "통일하지 말고 \"조건을 데이터로\" 두는 것을 권장합니다. 자주 쓰는 산정 유형 몇 가지(매출 대비 비율, 수량 기준, 단계별 요율, 선급금 차감 후 지급)를 미리 만들어 두고, 게임마다 유형을 고르고 숫자만 채우게 합니다. 어떤 유형에도 안 맞는 게임은 예외 조정 기능으로 수기 조정과 사유 기록을 남깁니다.",
    note: "새 산정 방식이 필요해지면 유형을 하나 추가하는 것으로 끝나고, 이미 쌓인 과거 정산 기록은 건드리지 않습니다.",
  },
];

const SUCCESS_4 = [
  { icon: Timer, t: "분기 2주 → 하루 이틀", d: "화면이 몇 개 만들어졌는지가 아니라, 실제 업무 시간이 줄었는지가 유일한 기준입니다." },
  { icon: GitCompare, t: "사람 계산값과 시스템 값 일치", d: "첫 분기는 기존 방식과 병행 운영해 두 결과를 대조하고, 그 결과로 인수 여부를 판단하시는 것을 제안드립니다." },
  { icon: UserPlus, t: "새 게임 · 채널 추가 시 개발자를 부르지 않음", d: "담당자가 화면에서 직접 등록하면 다음 분기부터 반영되는 것이 성공입니다." },
  { icon: FileCheck2, t: "보고서를 손대지 않고 그대로 발송", d: "내려받은 파일을 다시 편집해야 한다면 실패이고, 정산 대상별 양식 그대로 나와야 성공입니다." },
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
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Coins className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">게임 로열티 정산</span>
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
          <Eyebrow>Wishket Proposal · 게임 로열티 정산·보고서 자동화 시스템 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            분기 2주를 ·<br /><span className="gradient-text">하루 이틀로</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            채널별로 흩어진 매출을 한 곳에 모으고, <b className="text-ink font-semibold">게임별 로열티 산출과 보고서 출력까지 한 줄기로 잇는</b> 사내 정산 시스템입니다.
            지금은 채널 사이트를 하나씩 돌며 데이터를 내려받고 환율을 맞춰가며 보고서를 만드는 데 <b className="text-ink font-semibold">매 분기 2주</b>가 걸립니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "90일" },
              { k: "견적", v: "1,700만원" },
              { k: "스택", v: "Next.js · PostgreSQL" },
              { k: "핵심", v: "차이를 설정으로" },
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

      {/* 과업 이해 */}
      <Section id="understanding" eyebrow="Our Understanding" title="이 프로젝트를 이렇게 이해했습니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          이번 과업의 핵심은 <b className="text-ink font-semibold">&ldquo;채널별 로우 데이터 → 표준 매출 → 게임별 로열티 → 보고서&rdquo;</b>가 끊기지 않고 한 줄기로 이어지는 파이프라인을 만드는 일이라고 이해했습니다.
          지금은 이 과정을 사람이 손으로 이어 붙이느라 분기마다 2주가 걸리지만, 목표는 하루 이틀입니다.
          이 파이프라인이 가장 자주 깨지는 지점은 <span className="text-accent font-semibold">채널이 늘거나 양식이 바뀔 때마다 개발자를 다시 불러야 하는 구조</span>입니다.
        </p>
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

      {/* 핵심 원칙 */}
      <Section id="principle" eyebrow="Core Principle" title="이 제안을 관통하는 원칙" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-10 max-w-3xl leading-relaxed">
          <b className="text-ink font-semibold">제각각인 것을 통일하지 않습니다. 차이를 코드가 아니라 설정 데이터로 옮깁니다.</b> 공고에서 &ldquo;계속 늘어간다&rdquo;고 하신 부분에 대한 저희의 답입니다.
        </p>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-muted"><Code2 className="h-4.5 w-4.5" /></span>
              <h3 className="text-[17px] font-bold text-ink">차이를 코드에 박는 방식</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {[
                "채널·게임이 늘 때마다 개발 요청이 발생",
                "예외가 하나씩 쌓일수록 코드가 손대기 어려워짐",
                "다음 분기, 그다음 분기까지 계속 저희를 불러야 함",
              ].map((p) => (
                <li key={p} className="flex gap-2.5 text-sm text-muted leading-relaxed"><XCircle className="h-4 w-4 shrink-0 mt-0.5 text-muted" /> {p}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[5px] border border-line bg-bg p-6">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><Settings2 className="h-4.5 w-4.5" /></span>
              <h3 className="text-[17px] font-bold text-ink">차이를 설정으로 두는 방식</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {[
                "담당자가 화면에서 매핑·정산조건·보고양식을 직접 등록",
                "다음 분기부터 별도 개발 없이 자동 반영",
                "게임·채널이 늘어도 화면 등록만으로 대응",
              ].map((p) => (
                <li key={p} className="flex gap-2.5 text-sm text-ink leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {p}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 로우 데이터를 어떻게 다루는가 */}
      <Section id="rawdata" eyebrow="Most Important" title="로우 데이터를 어떻게 다루는가" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-10 max-w-3xl leading-relaxed">
          공고에서 가장 중요하게 보신 부분이라 가장 공들여 준비했습니다. 채널을 난이도 3단계로 나눠 각각 다른 방식으로 처리합니다.
        </p>
        <div className="grid lg:grid-cols-3 gap-5">
          {RAW_TIERS.map((f) => (
            <GlowCard key={f.title} customSize glowColor="purple" className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><f.icon className="h-6 w-6" /></span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>
                    <h3 className="text-lg font-bold tracking-tight">{f.title}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted">{f.lead}</p>
                <ul className="mt-4 space-y-2.5">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-sm text-muted leading-relaxed">
                      <Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          ))}
        </div>

        <div className="mt-6 rounded-[5px] border border-line bg-soft p-5">
          <p className="flex items-center gap-2 text-base font-bold text-ink"><FileCheck2 className="h-4 w-4 text-accent" /> 공통 안전장치</p>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            어떤 경로로 들어온 데이터든 최종적으로는 같은 표준 형태로 저장되고, <b className="text-ink">원본 파일은 그대로 보관</b>해 나중에 근거를 되짚을 수 있게 합니다. 정산은 &ldquo;왜 이 숫자가 나왔는지&rdquo;를 설명할 수 있어야 하기 때문입니다.
          </p>
        </div>

        <div className="mt-4 rounded-[5px] border border-line bg-bg p-5">
          <p className="text-sm text-ink leading-relaxed">
            저희는 <b className="text-ink font-semibold">예성(건설 노무·현장관리 플랫폼)</b> 프로젝트에서 영수증 이미지를 AI Vision으로 읽어 상점명·금액·날짜를 자동 추출하는 기능을 실제로 구축·운영 중입니다. 이 경험이 3단계 이미지 채널 처리에 그대로 이어집니다.
          </p>
        </div>
      </Section>

      {/* 구축 범위 */}
      <Section id="features" eyebrow="Build Scope" title="구축 범위" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">상세 기획부터 UI/UX 디자인, 관리자 웹·API·DB 신규 구축, 인프라 배포까지 <b className="text-ink">5개 영역</b>으로 나눠 진행합니다. 모바일 앱은 범위에 포함되지 않습니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {SCOPE_5.map((f) => (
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

      {/* 미확정 범위 의견 */}
      <Section id="undecided" eyebrow="Open Decisions" title="아직 정하지 않은 3가지, 이렇게 보고 있습니다" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-10 max-w-3xl leading-relaxed">공고에서 직접 의견을 요청하신 세 가지 항목입니다. <b className="text-ink">1차는 좁게 시작하고, 나중에 데이터 구조를 다시 짜지 않고 확장할 수 있도록</b> 설계 여지를 남겨두는 방향을 제안드립니다.</p>
        <div className="space-y-5">
          {UNDECIDED.map((u) => (
            <GlowCard key={u.n} customSize glowColor={u.color} className="w-full">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><u.icon className="h-5 w-5" /></span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-accent">{u.n}</span>
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">{u.q}</span>
                </div>
                <p className="mt-4 text-base text-ink leading-relaxed">{u.a}</p>
                <p className="mt-3 rounded-[5px] bg-soft px-4 py-3 text-sm text-muted leading-relaxed">{u.note}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 성공 기준 */}
      <Section id="success" eyebrow="Definition of Done" title="이 프로젝트가 성공적으로 끝났다고 보는 기준" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl leading-relaxed">
          공고에서 전문가 의견을 요청하셔서, 저희가 생각하는 완료 기준을 먼저 말씀드립니다. <b className="text-ink font-semibold">기능을 다 만들었는지가 아니라 아래 네 가지가 실제로 되는지</b>로 판단하시는 것을 권합니다.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          {SUCCESS_4.map((k) => (
            <div key={k.t} className="rounded-[5px] border border-line bg-bg p-5">
              <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-primary/15 text-primary"><k.icon className="h-5 w-5" /></span>
              <h3 className="mt-3 text-[17px] font-bold">{k.t}</h3>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">{k.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 기술 스택 + 화면 예시 */}
      <Section id="stack" eyebrow="Stack & Screens" title="기술 스택 & 화면 예시" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-3xl">사내에 개발 담당이 없으신 점을 고려해, 각 기술을 <b className="text-ink">비개발자가 이해할 수 있는 한 줄 설명</b>과 함께 정리했습니다. 발주사에 전사 ERP를 관리하는 사내 IT팀이 계셔 나중에 이관 가능성이 있으므로, 특정 클라우드나 서비스에 묶이지 않는 <b className="text-ink">표준 구성</b>을 우선했습니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {STACK.map((s) => (
            <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent shrink-0"><s.icon className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="text-[12px] text-muted">{s.k}</p>
                  <p className="text-base font-semibold truncate">{s.v}</p>
                </div>
              </div>
              <p className="mt-2.5 text-sm text-muted leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-start gap-2.5 rounded-[5px] bg-soft p-4 text-sm text-muted leading-relaxed max-w-3xl">
          <Globe2 className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
          소스코드와 DB는 발주사 소유로 남습니다. 표준 컨테이너 구성이라 사내 IT팀이 나중에 인계받아 운영·이관하기 쉽고, 특정 업체의 서비스에 묶이지 않습니다.
        </div>

        <div className="mt-12">
          <GrsScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다. 관리자 웹 전용 화면이며 모바일 앱은 범위에 포함되지 않습니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤 (90일)" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">기획·정산규칙 확정 → 화면설계·시안 → 1차 개발 → 2차 개발 → 통합점검·UAT → 검수·납품, 6단계로 진행합니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
        <div className="mt-8 rounded-[5px] border border-line bg-surface p-5">
          <p className="mb-3 text-sm font-bold text-ink">최종 산출물 6종</p>
          <div className="flex flex-wrap gap-2">
            {DELIVERABLES.map((d) => (
              <span key={d} className="flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-sm text-muted"><Check className="h-3.5 w-3.5 text-accent" />{d}</span>
            ))}
          </div>
        </div>
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 기획에 1개월을 배정한 것은 공고에서 그렇게 전제하셨기 때문이며, 5단계에서는 지난 분기 실제 데이터로 기존 보고서와 숫자를 직접 대조합니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="이렇게 관리하고, 이렇게 보고합니다" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">부서 담당자 한 분이 요구사항 확정과 검수를 맡으시고 내부에 별도 보고·결재 라인이 있다고 하셨으므로, 진행 상황을 <b className="text-ink font-semibold">실데이터로 투명하게</b> 보여드려 내부 보고에 그대로 쓰실 수 있게 합니다.</p>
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
            <ReportCircle label="전체 진척률" sub="예시 화면">
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 38%, #E8E5F3 38% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">38%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 · 진행 · 대기">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 28%, #0F766E 28% 55%, #d43e76 55% 100%)" }} />
            </ReportCircle>

            <ReportCircle label="일자별 진행" sub="Day 1 → Day 90 누적">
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
        <div className="mt-5 rounded-[5px] border border-line bg-bg p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><XCircle className="h-4 w-4 text-muted" /> 1차 범위 제외</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_OUT.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><XCircle className="h-4 w-4 shrink-0 mt-0.5 text-muted" /> {s}</li>)}
          </ul>
          <p className="mt-4 text-sm text-muted leading-relaxed">모바일 앱은 공고에서 명시적으로 제외하셨습니다. 봇 자동 수집은 미확정 범위 의견에서 설명드린 이유로 1차에서 제외하고, 수집·처리 단계를 분리 설계해 나중에 채널별로 확장할 수 있게 합니다. 과거 정산 이력 이관과 사내 ERP 직접 연동은 별도 확인·협의가 필요한 항목입니다.</p>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">요구사항 정의서 · 화면 설계서 · 로열티 산정 규칙 정의서 · 전체 소스코드(발주사 소유 저장소) · DB 스키마 · 배포/운영 매뉴얼</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 정산 규칙 정의 · 화면 설계", v: "4,500,000", n: "요구사항 정의서 · 로열티 산정 규칙 정의서 · 화면 설계서 · 디자인 시안" },
            { k: "1차 개발 — 채널 업로드 · 양식 매핑 · 매출 통합 대시보드", v: "5,000,000", n: "판매 데이터 수집, 게임·채널 마스터, 계정·권한" },
            { k: "2차 개발 — 로열티 정산 · 보고서 생성", v: "5,000,000", n: "정산 조건·환율 적용·분기 산출/확정·예외 조정, 보고서 자동 생성·양식 관리" },
            { k: "통합 점검 · UAT · 인프라 구축 · 검수 · 납품", v: "2,500,000", n: "서버 환경 구성·배포, 통합 QA, 실데이터 대조, 최종 인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">17,000,000원</span>
          </div>
        </div>
      </Section>

      {/* 협업 · 소통 */}
      <Section id="collaboration" eyebrow="Collaboration" title="이렇게 소통하고, 단계마다 확인합니다" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">프로젝트 진행 중 아래 방식으로 소통하며, 막연한 진행이 아니라 단계마다 결과물을 직접 보여드리고 확인받은 뒤 다음으로 넘어갑니다. 사내 IT팀이 미팅에 동석하신다고 하셨으니, 서버 구성·보안·인계 관련 사항은 그 자리에서 함께 확인하겠습니다.</p>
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
          <p className="mt-2 text-base text-muted max-w-3xl leading-relaxed">되돌릴 수 있는 지점은 2단계 끝입니다. 화면 설계와 디자인 시안을 확정하기 전까지는 수정 비용이 사실상 없습니다.</p>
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
        <p className="mt-6 text-sm text-muted">* 진행 중에는 매주 정해진 요일에 (이번 주 완료 / 다음 주 계획 / 진행률 / 이슈)를 정리해 보내드리고, 진행 현황 대시보드를 웹 주소로 열어 드려 회의를 기다리지 않고 언제든 확인하실 수 있습니다.</p>
      </Section>

      {/* 유지보수 약속 */}
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가 요청은 무상으로 지원해 드립니다." },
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
          <p>게임 로열티 정산·보고서 자동화 시스템 · 신규 구축 제안서</p>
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
