import {
  Check, ArrowRight, Layers, Server, Database, Users, MessageSquare,
  ShieldCheck, BadgeCheck, RefreshCw, Lightbulb, TrendingDown, Send,
  ClipboardList, Activity, Palette, ClipboardCheck, LayoutDashboard,
  FileBarChart, CalendarClock, PlayCircle, MapPin, PenLine, FileText,
  Camera, CalendarDays, Cloud, Bell, KeyRound, Save, Boxes, HelpCircle,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { SafetyInspectionScreens } from "@/components/screens/safety-inspection-erp";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const SLUG = "/safety-inspection-3d91c7";

const FEATURES = [
  {
    icon: KeyRound, tag: "01 · 계정 · 권한",
    title: "3단계 권한과 마스터 데이터",
    points: [
      "관리자 · 현장직원 · 고객사 3단계 권한 분리",
      "고객사는 자기 사업장의 완료 보고서만 조회 (데이터 격리)",
      "고객사 → 사업장 → 담당자 마스터 등록",
      "접속 로그 · 조회/다운로드/승인 활동 이력 자동 기록",
    ],
  },
  {
    icon: CalendarDays, tag: "02 · 일정 · 근태",
    title: "방문 배정 캘린더",
    points: [
      "관리자의 현장 방문 일정 배정 · 캘린더 뷰",
      "같은 달력에서 연차 · 휴가 관리",
      "배정 · 변경 시 담당 직원에게 이메일/알림톡 자동 발송",
      "직원별 · 사업장별 일정 필터",
    ],
  },
  {
    icon: MapPin, tag: "03 · 현장 작성",
    title: "휴대폰으로 끝내는 현장 보고서",
    points: [
      "GPS 방문 위치 기록 + 사업장 좌표 반경 판정",
      "사업장 선택 시 주소·담당자 자동 완성",
      "카메라 촬영 → 업로드 시 자동 용량 축소",
      "몇 초 간격 자동 임시저장 (통신 끊겨도 유실 없음)",
      "현장직원 · 고객사 담당자 터치 전자서명",
    ],
  },
  {
    icon: FileText, tag: "04 · 승인 · PDF",
    title: "승인 워크플로와 서식 PDF",
    points: [
      "작성 완료 → 관리자 확인 → 승인 / 반려(사유 기재)",
      "승인 즉시 서식 그대로 PDF 자동 생성 (서명·사진 포함)",
      "화면 캡처가 아닌 서식 위 좌표 오버레이 방식",
      "권한별 보고서 목록 조회 · PDF 다운로드",
    ],
  },
];

const FLOW = [
  { step: "①", k: "일정 배정", v: "관리자가 방문 일정을 배정", icon: CalendarDays, color: "blue" as const },
  { step: "②", k: "알림 발송", v: "담당 직원에게 자동 통지", icon: Bell, color: "green" as const },
  { step: "③", k: "현장 도착·위치 기록", v: "GPS로 방문 위치 확인", icon: MapPin, color: "purple" as const },
  { step: "④", k: "보고서 작성", v: "자동완성·사진·임시저장", icon: Camera, color: "blue" as const },
  { step: "⑤", k: "현장 전자서명", v: "직원·고객사 담당자 서명", icon: PenLine, color: "green" as const },
  { step: "⑥", k: "관리자 승인·반려", v: "확인 후 승인 또는 반려", icon: ClipboardCheck, color: "purple" as const },
  { step: "⑦", k: "PDF 자동 생성", v: "서식 그대로 PDF 변환·보관", icon: FileText, color: "blue" as const },
  { step: "⑧", k: "권한별 조회", v: "고객사는 자기 사업장만 열람", icon: ShieldCheck, color: "green" as const },
];

const STACK = [
  { icon: Layers, k: "화면 · 서버", v: "Next.js (React) — PC·모바일 단일 코드" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL" },
  { icon: PenLine, k: "전자 서명", v: "signature_pad (터치 입력)" },
  { icon: FileText, k: "PDF 생성", v: "pdf-lib (서식 위 좌표 오버레이)" },
  { icon: MapPin, k: "위치 검증", v: "HTML5 Geolocation + 반경 판정" },
  { icon: Bell, k: "알림", v: "이메일(SMTP) · 카카오 알림톡" },
  { icon: Cloud, k: "인프라", v: "클라우드(컨테이너) — 사내 반입 가능 구성" },
];

const TIMELINE = [
  { w: "1단계 · Day 1–8", t: "킥오프 · 요구사항 확정", d: "정기진단·위험성평가 양식 항목 정리 · 자동완성 항목 확정 · 권한 정책 · DB 설계" },
  { w: "2단계 · Day 9–17", t: "화면 설계 · 디자인 시안 확정 ← 되돌리는 지점", d: "전체 화면 목록과 흐름 · 관리자 웹 / 모바일 현장 화면 시안 · 서면 확정 후 개발 착수" },
  { w: "3단계 · Day 18–35", t: "1차(핵심) 기능 개발", d: "로그인·3단계 권한 · 마스터 데이터 · 일정 배정 캘린더 · 보고서 작성 폼(임시저장·자동완성·사진)" },
  { w: "4단계 · Day 36–48", t: "2차 기능 개발", d: "GPS 위치 검증 · 전자서명 · 승인 워크플로 · PDF 자동 생성 · 고객사 조회 · 알림 발송" },
  { w: "5단계 · Day 49–55", t: "통합점검 · UAT", d: "전체 통합 QA · 실제 현장 1~2건을 배정부터 PDF 보관까지 처음부터 끝까지 처리" },
  { w: "6단계 · Day 56–60", t: "최종 검수 · 납품", d: "요구사항 정의서 · 화면 설계서 · 소스코드 · DB 스키마 · 배포/운영 매뉴얼 인계" },
];

const REPORT_POINTS = [
  { icon: LayoutDashboard, t: "실시간 진행 대시보드", d: "개발 항목별 완료 여부와 단계별 진척률을 웹 주소로 열어 드립니다. 회의를 기다리지 않고 언제든 확인하십니다." },
  { icon: FileBarChart, t: "실데이터 기반 보고", d: "임의 수치가 아니라 실제 완료 항목과 체크 결과로 진척을 보고합니다." },
  { icon: CalendarClock, t: "주간 정기 보고", d: "매주 정해진 요일에 (완료/계획/진행률/이슈)를 정리해 보내드립니다." },
  { icon: ClipboardCheck, t: "되돌릴 수 있는 지점", d: "2단계 화면 설계 확정 전에는 수정 비용이 없습니다. 개발 착수 전에 충분히 보시고 확정합니다." },
];

const WEEK_BARS = [38, 55, 70, 82, 93, 100];
const STAGE_BARS = [
  { k: "기획·설계", v: 100 },
  { k: "디자인", v: 100 },
  { k: "개발", v: 61 },
  { k: "QA", v: 18 },
  { k: "배포", v: 0 },
];

const SCOPE_IN = [
  "상세 기획 — 요구사항 정의, 화면 설계, 보고서 서식 구조 설계, 권한 정책, DB 설계",
  "UI·UX 디자인 — 관리자 PC 웹 · 현장 직원 모바일 화면 · 고객사 조회 화면",
  "계정·권한 — 3단계 권한 분리, 마스터 데이터 관리, 접속·활동 로그",
  "일정·근태 — 방문 배정 캘린더, 연차·휴가, 배정 알림 발송",
  "현장 작성 — GPS 위치 기록·검증, 자동완성, 사진 업로드·리사이징, 자동 임시저장",
  "전자 서명 — 현장직원·고객사 담당자 터치 서명",
  "승인 워크플로 — 확인·반려(사유)·승인, 단계별 처리 이력",
  "PDF — 승인 시 서식 그대로 자동 생성·보관, 권한별 조회·다운로드",
  "공통 설정 — 공통 코드, 점검 항목 템플릿, 알림 설정",
  "인프라 구축·배포 — 서버 환경 구성, 도메인·SSL, 백업 정책",
];

const UNDECIDED = [
  {
    icon: Cloud, color: "blue" as const, n: "미정 ①", t: "서버 설치 위치",
    rec: "클라우드 권장",
    d: "현장 직원이 회사 밖에서, 고객사가 외부에서 접속합니다. NAS를 외부에 열려면 포트 개방·고정주소·인증서 관리가 계속 필요하고, 전산 담당자가 없는 환경에서는 이 관리 부담이 실제 위험입니다. 정전·회선 장애 시 원격 대응도 불가합니다.",
    later: "특정 클라우드에 묶이지 않는 컨테이너 구성으로 지어, 이후 사내 반입이 필요하면 재개발 없이 이전만 하면 됩니다.",
  },
  {
    icon: Boxes, color: "purple" as const, n: "미정 ②", t: "메뉴 구조",
    rec: "업무 흐름대로 6개",
    d: "① 대시보드 ② 일정·근태 ③ 현장 점검 ④ 보고서 ⑤ 마스터 ⑥ 설정. 역할별로 보이는 메뉴가 달라, 현장 직원은 ①③ 위주, 고객사는 ④의 완료 보고서만 보입니다.",
    later: "화면 설계 단계(2단계)에서 실무 흐름을 함께 확인하며 조정합니다.",
  },
  {
    icon: FileText, color: "green" as const, n: "미정 ③", t: "기존 자료 이관",
    rec: "이번엔 조회용으로",
    d: "NAS의 과거 문서는 형식과 항목이 제각각일 가능성이 큽니다. 전량 구조화 이관은 파일을 하나씩 확인해야 해서 60일 안의 다른 개발 시간을 잠식합니다.",
    later: "고객사·사업장·날짜·서식 종류만 붙여 검색·열람되게 해 두면, 나중에 범위를 정해 정식 이관해도 기존 데이터와 충돌하지 않습니다.",
  },
  {
    icon: Save, color: "blue" as const, n: "미정 ④", t: "서식 확대(관리자 편집)",
    rec: "화면은 2종 고정 · 구조는 확장형",
    d: "서식 편집기는 그 자체로 작은 프로젝트라, 60일 안에 넣으면 필수 기능의 완성도가 떨어집니다. 대신 DB를 처음부터 '서식 → 섹션 → 항목'이 행으로 저장되는 구조로 설계합니다.",
    later: "서식이 코드가 아니라 데이터로 존재하므로, 나중에 항목을 추가하면 새 서식이 생깁니다. 편집 화면이 필요해지면 그 화면만 얹으면 되고 기존 보고서는 그대로 유지됩니다.",
  },
];

const SUCCESS = [
  { n: "01", t: "현장에서 끝난다", d: "방문지에서 휴대폰만으로 서명까지 완료. 사무실에 돌아와 한글·엑셀로 다시 정리하는 일이 남으면 기능이 다 있어도 성공이 아닙니다." },
  { n: "02", t: "PDF를 손대지 않는다", d: "내려받은 PDF를 다시 편집해야 한다면 실패입니다. 서식·서명·사진이 지금 쓰시는 양식 그대로 자리를 지켜야 합니다." },
  { n: "03", t: "폴더를 열지 않는다", d: "어느 현장이 작성 중인지, 승인 대기인지, 완료인지가 한 화면에서 보여야 합니다." },
  { n: "04", t: "20~30명이 실제로 쓴다", d: "사내 시스템은 '완성'이 아니라 '전환'이 성공입니다. 검수 때 실제 현장 1~2건을 끝까지 처리해 보시고 그 결과로 인수를 판단하시길 권합니다." },
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion + 진행 대시보드" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "수원 방문 가능" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 전체 일정표(마일스톤)", chk: "지금 쓰시는 양식을 함께 보며 항목을 하나씩 정리하고 범위를 합의합니다." },
  { n: "2단계", t: "화면 설계 · 시안 확정", icon: Palette, color: "purple" as const, out: "화면 설계서, 관리자·모바일 디자인 시안", chk: "개발 착수 전이라 자유롭게 수정 요청하실 수 있습니다. 확정은 서면으로 남깁니다." },
  { n: "3단계", t: "1차(핵심) 기능 개발", icon: KeyRound, color: "green" as const, out: "권한·마스터·캘린더·보고서 작성이 동작하는 테스트 주소", chk: "실제 휴대폰으로 보고서를 한 건 작성해 보십니다. 현장 직원이 함께 보시면 가장 좋습니다." },
  { n: "4단계", t: "2차 기능 개발", icon: FileText, color: "blue" as const, out: "GPS·서명·승인·PDF·알림이 붙은 테스트 버전", chk: "실제 서식으로 만든 PDF를 출력해, 지금 기관에 내시는 문서와 나란히 비교합니다." },
  { n: "5단계", t: "통합 점검 · UAT", icon: ClipboardCheck, color: "purple" as const, out: "전체 기능이 연결된 최종 점검 버전, 운영 매뉴얼 초안", chk: "실제 현장 1~2건을 배정부터 승인·PDF 보관까지 끝까지 처리해 보십니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "소스코드·DB 스키마·설계서·운영 매뉴얼", chk: "인수 기준에 따라 최종 확인 후 인계해 드립니다." },
];

const QUESTIONS = [
  { t: "서식 확정 시점", d: "PDF는 확정 서식이 있어야 위치를 잡습니다. 1단계(8일차)까지 확정본을 받을 수 있는지 확인 부탁드립니다. 어려우면 현행 양식으로 먼저 만들고 확정 후 위치만 조정합니다." },
  { t: "서식 한 건의 분량", d: "정기진단·위험성평가가 각각 몇 페이지이고 입력 항목이 몇 개인지에 따라 폼 화면과 PDF 작업량이 달라집니다." },
  { t: "고객사 서명 방식", d: "현장에서 직원 휴대폰에 직접 서명하는지, 나중에 고객사가 자기 계정으로 접속해 서명하는지에 따라 화면 흐름이 달라집니다." },
  { t: "알림 — 이메일 / 알림톡", d: "알림톡은 카카오 채널 개설·발송사 가입·템플릿 심사가 발주사 명의로 필요합니다(건당 소액 과금). 연동은 저희가 하지만 계정 개설은 대행이 불가합니다." },
  { t: "고객사 조회 범위", d: "완료 건만 보시는지, 진행 중도 보시는지. 한 고객사에 사업장이 여럿일 때 전체 계정과 사업장별 계정을 나눌지 확인 부탁드립니다." },
  { t: "현장 위치 판정 기준", d: "기준이 없으시면 500m를 기본값으로 잡고 설정에서 변경 가능하게 만듭니다. 실내·지하는 GPS 오차가 커, 저장을 막기보다 기록 후 관리자에게 표시하는 방식을 권합니다." },
  { t: "NAS 기존 자료 규모", d: "과거 보고서 건수와 전체 용량을 알려주시면 조회용 아카이브 설계와 저장 비용을 정확히 잡습니다." },
  { t: "서버 계정 명의", d: "클라우드로 가면 발주사 명의 계정을 권합니다(소유권이 발주사에 남습니다). 저희 서버를 쓰시면 1년간 호스팅 비용은 저희가 부담합니다." },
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

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

export default function Home() {
  return (
    <main className="min-h-screen lg:pl-60">
      <ProposalSidebar title="산업안전 점검 ERP" />

      <header className="lg:hidden sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><ShieldCheck className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">산업안전 점검 ERP</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href={`${SLUG}/demo`} className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">동작 데모 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 산업안전 대행 업무 ERP 신규 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            엑셀과 NAS 폴더를 닫고 ·<br /><span className="gradient-text">현장에서 서명까지 끝내는 점검 ERP</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“현장 직원이 방문한 자리에서 휴대폰만으로 보고서를 서명까지 끝내고, 승인된 문서가 기관에 그대로 낼 수 있는 서식 PDF로 쌓이는 것”</b>으로 이해했습니다.
            그리고 공고에서 가장 걱정하신 <b className="text-ink font-semibold">“완성 후에야 다른 결과물을 받게 되는 것”</b>을 막기 위해, <b className="text-ink font-semibold">되돌릴 수 있는 지점을 개발 착수 전(2단계)에 명확히 두었습니다.</b>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`${SLUG}/demo`} className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-5 py-3 text-base font-semibold text-white hover:bg-primary-hover transition-colors">
              <PlayCircle className="h-5 w-5" /> 동작 데모 보기
            </a>
            <a href="#estimate" className="inline-flex items-center gap-2 rounded-[5px] border border-line bg-surface px-5 py-3 text-base font-semibold text-ink hover:bg-soft transition-colors">
              견적 보기 <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "60일" },
              { k: "견적", v: "2,000만원" },
              { k: "스택", v: "Next.js · PostgreSQL" },
              { k: "핵심", v: "현장 작성 → 서식 PDF" },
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
      <Section id="features" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">필수 과업을 <b className="text-ink">4개 모듈</b>로 묶었습니다. <span className="text-accent">일정 배정에서 시작해 현장 작성·서명을 거쳐 승인된 PDF로 끝나는 하나의 흐름입니다.</span></p>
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

        <div className="mt-10 rounded-[5px] border border-line bg-surface p-6 max-w-4xl">
          <p className="flex items-center gap-2 text-base font-bold text-ink"><FileText className="h-4 w-4 text-accent" /> 이번 과업에서 기술적으로 가장 중요한 지점 — PDF 생성 방식</p>
          <p className="mt-3 text-base text-muted leading-relaxed">
            화면을 그대로 캡처하는 방식은 만들기 쉽지만 <b className="text-ink">글자가 깨지고 표가 밀려</b> 기관 제출용으로 쓸 수 없습니다.
            저희는 지금 쓰시는 서식을 PDF 원본으로 두고 <b className="text-ink">그 위에 입력값·서명·사진을 정확한 좌표로 얹는 방식</b>으로 만듭니다.
            결과물이 곧 증빙 서류인 과업이므로 처음부터 제대로 된 방식으로 갑니다.
          </p>
        </div>
      </Section>

      {/* 흐름 */}
      <Section id="flow" eyebrow="End-to-End Flow" title="배정부터 보관까지, 하나의 흐름" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">업무는 <b className="text-ink">8단계</b>로 흐릅니다. <span className="text-accent">각 단계가 언제 누구에 의해 처리됐는지 기록이 남아, 폴더를 열지 않아도 진행 상태가 보입니다.</span></p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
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

        <div className="mt-12">
          <h3 className="text-xl font-bold tracking-tight">이 프로젝트가 성공적으로 끝났다고 보는 기준</h3>
          <p className="mt-2 text-base text-muted max-w-3xl leading-relaxed">공고에서 전문가 의견을 요청하셔서 먼저 말씀드립니다. <b className="text-ink">기능 목록을 다 만들었는지가 아니라</b>, 아래 네 가지가 되는지로 판단하시길 권합니다.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            {SUCCESS.map((s) => (
              <div key={s.n} className="rounded-[5px] border border-line bg-surface p-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-extrabold text-primary/30 tabular-nums">{s.n}</span>
                  <h4 className="text-[18px] font-bold">{s.t}</h4>
                </div>
                <p className="mt-2 text-base text-muted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 스택 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 화면 예시" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-3xl">사내에 개발자가 없다고 하셔서, <b className="text-ink">무엇을 왜 골랐는지</b>를 개발 용어를 덜어내고 함께 적었습니다.</p>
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

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {[
            { t: "앱을 만들지 않습니다", d: "하나의 시스템이 PC에서는 관리자 화면으로, 휴대폰에서는 현장용 화면으로 보입니다. 직원들이 앱을 설치할 필요가 없고, 기능이 바뀌어도 스토어 심사 없이 바로 반영됩니다." },
            { t: "데이터가 한 곳에만 있습니다", d: "PC에서 보는 자료와 휴대폰에서 쓴 자료가 같은 데이터라, 두 벌로 관리되는 일이 없습니다." },
            { t: "정확도가 중요한 데이터입니다", d: "보고서·서명·승인 이력은 어긋나면 안 되는 자료라, 데이터 정합성을 지켜 주는 PostgreSQL을 씁니다." },
          ].map((r) => (
            <div key={r.t} className="rounded-[5px] bg-soft p-4">
              <p className="text-base font-bold text-ink">{r.t}</p>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">{r.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <SafetyInspectionScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 2단계(화면 설계·시안 확정)에서 함께 정합니다.</p>
      </Section>

      {/* 미정 항목 의견 */}
      <Section id="scope" eyebrow="Open Questions" title="아직 정하지 않은 범위에 대한 의견" effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">공고에서 의견을 요청하신 네 항목입니다. <b className="text-ink">권고와 이유</b>, 그리고 <b className="text-ink">지금 빼더라도 나중에 붙이는 방법</b>을 함께 적었습니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {UNDECIDED.map((u) => (
            <GlowCard key={u.t} customSize glowColor={u.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><u.icon className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{u.n}</p>
                    <h3 className="text-[18px] font-bold">{u.t}</h3>
                  </div>
                </div>
                <p className="mt-4 inline-block rounded-[5px] bg-primary px-3 py-1 text-sm font-semibold text-white">권고 · {u.rec}</p>
                <p className="mt-3 text-base text-muted leading-relaxed">{u.d}</p>
                <p className="mt-3 rounded-[5px] bg-soft px-3 py-2.5 text-sm text-muted leading-relaxed">
                  <b className="text-ink">나중에 붙이는 방법 · </b>{u.later}
                </p>
              </div>
            </GlowCard>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-bold tracking-tight">작업 범위 & 산출물</h3>
          <div className="mt-6 rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 포함 범위</p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
            </ul>
          </div>
          <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
            산출물: <b className="text-ink">요구사항 정의서 · 화면 설계서 · 전체 소스코드(발주사 소유 저장소) · DB 스키마 · 배포·운영 매뉴얼</b>
          </p>
          <p className="mt-3 rounded-[5px] border border-line p-3 text-sm text-muted leading-relaxed max-w-3xl">
            <b className="text-ink">이번 범위 밖:</b> 모바일 네이티브 앱(웹으로 대체) · 관리자용 서식 편집기 화면(구조는 확장형으로 설계) · NAS 과거 자료의 전량 구조화 이관(조회용 아카이브로 대체) · 외부 시스템 연동
          </p>
        </div>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정에 맞춘 6단계. <b className="text-ink">되돌릴 수 있는 지점은 2단계 끝</b>입니다. 화면 설계와 시안을 확정하기 전까지는 수정 비용이 사실상 없으므로, 이 단계에 충분한 기간을 배정했습니다.</p>
        <div className="relative border-l border-line ml-3">
          {TIMELINE.map((m, i) => (
            <div key={i} className="relative pl-8 pb-8 last:pb-0">
              <span className={`absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full ring-4 ring-bg ${i === 1 ? "bg-accent" : "bg-primary"}`} />
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-sm font-bold text-accent tabular-nums">{m.w}</span>
                <span className="text-[18px] font-bold">{m.t}</span>
              </div>
              <p className="mt-1 text-base text-muted">{m.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> 확정 서식 전달이 늦어지면 4단계(PDF)에 영향이 있어, 1단계에서 서식 확정을 마일스톤으로 함께 잡습니다. 내부 검토로 회신이 늦어져도 다른 작업이 멈추지 않도록 일정을 병렬로 배치했습니다.</p>
      </Section>

      {/* 관리 · 보고 */}
      <Section id="report" eyebrow="Management & Reporting" title="진행 상황을 언제, 어떻게 확인하시게 되는가" effect={<GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [12, 2], [5, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base text-muted mb-8 max-w-xl leading-relaxed">공고에서 가장 중요하게 보신 부분입니다. 핵심은 <b className="text-ink font-semibold">“완성 후에 보는 것”이 아니라 “만들기 전에 보고 되돌리는 것”</b>입니다.</p>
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
            <ReportCircle label="전체 진척률" sub="64% 완료">
              <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 64%, #E8E5F3 64% 100%)" }}>
                <div className="absolute inset-[11px] rounded-full bg-surface grid place-items-center"><span className="text-xl font-extrabold text-ink tabular-nums">64%</span></div>
              </div>
            </ReportCircle>

            <ReportCircle label="작업 상태" sub="완료 52 · 진행 26 · 대기 22">
              <div className="h-24 w-24 rounded-full" style={{ background: "conic-gradient(#1D4ED8 0% 52%, #0F766E 52% 78%, #d43e76 78% 100%)" }} />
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

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 화면 설계 · 디자인 시안 (1~17일)", v: "4,000,000", n: "요구사항 정의 · 서식 항목 정리 · 권한 정책 · DB 설계 · 관리자/모바일 시안 확정" },
            { k: "1차(핵심) 기능 개발 (18~35일)", v: "7,000,000", n: "3단계 권한 · 마스터 데이터 · 일정 배정 캘린더 · 보고서 작성 폼(자동완성·사진·임시저장)" },
            { k: "2차 기능 개발 (36~48일)", v: "6,000,000", n: "GPS 위치 검증 · 전자서명 · 승인 워크플로 · 서식 PDF 자동생성 · 고객사 조회 · 알림" },
            { k: "통합 QA · UAT (49~55일)", v: "1,800,000", n: "전체 통합 점검 · 실제 현장 건 처리 테스트 · 피드백 반영" },
            { k: "최종 검수 · 배포 (56~60일)", v: "1,200,000", n: "서버 환경 구성 · 도메인/SSL · 배포 · 소스코드·매뉴얼 인계" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">20,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          공고 예산 하단인 <b className="text-ink">2,000만원</b>에 맞추고 기간도 <b className="text-ink">60일</b>로 잡았습니다. 범위를 줄여서가 아니라, 현장 GPS 기록·전자서명·PDF 생성·승인 워크플로·다중 역할 권한이 <b className="text-ink">이미 구축해 운영 중인 프로젝트들과 거의 그대로 겹쳐</b> 새로 실험할 부분이 적기 때문입니다.
        </p>
      </Section>

      {/* 협업 */}
      <Section id="collaboration" eyebrow="Collaboration" title="이렇게 소통하고, 단계마다 확인합니다" effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">내부 검토를 거쳐 승인하신다고 하셨으므로, 결정이 필요한 사항은 <b className="text-ink">한꺼번에 몰아서 드리지 않고 단계별로 미리 정리해</b> 드립니다.</p>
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

        <div className="mt-14">
          <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight"><HelpCircle className="h-5 w-5 text-accent" /> 확인이 필요한 부분</h3>
          <p className="mt-2 text-base text-muted max-w-3xl leading-relaxed">공고만으로는 판단이 어려워, 아래 항목은 미팅에서 확인 부탁드립니다. <b className="text-ink">견적과 일정에 영향을 줄 수 있는 순서</b>로 적었습니다.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {QUESTIONS.map((q, i) => (
              <div key={q.t} className="flex gap-3 rounded-[5px] border border-line bg-surface p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-soft text-sm font-bold text-accent tabular-nums">{i + 1}</span>
                <div>
                  <p className="text-base font-bold text-ink">{q.t}</p>
                  <p className="mt-1 text-sm text-muted leading-relaxed">{q.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 유지보수 */}
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가 요청은 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 무료", t: "서버 호스팅 비용 1년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 1년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 무료", t: "유지관리 비용 1년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 1년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "green" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용한 기능을 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "purple" as const, s: "고도화 30% 할인", t: "향후 고도화 필요시 시장 가격 대비 30% 낮은 비용", d: "기능 고도화가 필요할 때 시장 가격 대비 30% 낮은 비용으로 개발합니다." },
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
          <p>산업안전 대행 업무 ERP · 신규 구축 제안서</p>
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
