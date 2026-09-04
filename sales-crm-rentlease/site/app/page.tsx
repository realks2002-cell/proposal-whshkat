import {
  Check, X, ArrowRight, Layers, Server,
  Boxes, BarChart3, Users, Database,
  Plug, Bell,
  BadgeCheck, RefreshCw, ShieldCheck, Lightbulb, TrendingDown,
  Send, ClipboardList, Activity, Palette, ClipboardCheck,
  LayoutDashboard, FileBarChart, CalendarClock, ShieldAlert,
  History, MousePointerClick, Ruler, MonitorSmartphone, Smartphone,
} from "lucide-react";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { CrmScreens } from "@/components/crm-screens";
import { ProposalSidebar } from "@/components/proposal-sidebar";

const BEFORE = [
  "고객 한 건이 최초담당자→오픈DB→재배정을 거치며 이전 값을 덮어써, 최초 유입광고·최초 담당자를 추적 불가",
  "광고매체별 계약률, 직원별 전환율, 오픈DB 재전환율을 담당자가 매달 엑셀로 수기 집계",
  "숫자를 검증할 방법이 없어, 통계 화면을 봐도 결국 다시 엑셀로 확인",
  "오픈DB를 두 명이 동시에 집었을 때 누구에게 배정됐는지 불명확",
];

const AFTER = [
  "고유 Lead ID에 배정·상담·오픈·재배정·계약을 시간순으로 누적, 현재 담당자·상태는 그 기록에서 계산해 표시",
  "광고비만 입력하면 DB → 유효DB → 통화 → 견적 → 계약 → CPA까지 화면에서 자동 계산",
  "화면의 숫자를 클릭하면 그 숫자를 만든 고객 목록이 그대로 열려 직접 검증 가능",
  "오픈DB 동시 획득은 한 명에게만 배정되도록 처리하고, 실패한 쪽엔 즉시 안내",
];

const FEATURES = [
  {
    icon: History, tag: "01 · 이벤트 기반 이력 구조",
    title: "덮어쓰지 않는 이력 구조",
    points: [
      "고객 등록 순간 고유 Lead ID 발급, 이후 모든 일이 시간순 기록으로 누적",
      "배정·상담·오픈·재배정·계약·취소·출고를 하나씩 이벤트로 쌓음",
      "\"현재 담당자·현재 상태\"는 저장값이 아니라 이력에서 매번 계산",
      "1단계에서 구조부터 확정 — 나중에 덧붙일 수 없는 항목",
    ],
  },
  {
    icon: Plug, tag: "02 · 광고매체 연동",
    title: "UTM 귀속 + API 자동 연동",
    points: [
      "전 매체 공통: UTM 유입 자동 귀속으로 API 없는 매체도 유입 경로 확보",
      "신청폼 직수신 + 전화문의 수기입력 + 엑셀 업로드, 전화번호 기준 중복 자동 정리",
      "1차 API 자동 연동: Meta(인스타 포함)·Google — 리드·광고비 모두 자동 수집",
      "TikTok·네이버는 같은 구조이므로 2차에 매체 추가만으로 확장",
    ],
  },
  {
    icon: MousePointerClick, tag: "03 · 검증 가능한 통계",
    title: "클릭하면 열리는 숫자",
    points: [
      "통계값을 저장하지 않고 매번 원본 이력에서 계산 — 화면마다 숫자가 달라지는 문제 원천 차단",
      "모든 숫자에 드릴다운: \"9월 계약 32건\" 클릭 시 그 32명이 즉시 목록으로",
      "계약률 분모, 유효DB 정의 등 기준을 화면에 명시",
      "오픈 후 첫 달, 기존 수기 집계와 나란히 대사해 차이·원인까지 확인",
    ],
  },
];

const FLOW = [
  { step: "①", k: "광고유입·DB등록", v: "UTM 귀속으로 매체 자동 기록", icon: Plug, color: "blue" as const },
  { step: "②", k: "최초배정·상담", v: "자동/수동 배정 · 통화결과 원클릭", icon: Users, color: "green" as const },
  { step: "③", k: "오픈DB·재배정", v: "조건 충족 시 자동 오픈, 동시획득 방지", icon: Boxes, color: "purple" as const },
  { step: "④", k: "계약·출고", v: "담당자·차량·출고상태, 전 이력 연결", icon: BadgeCheck, color: "blue" as const },
  { step: "⑤", k: "자동 통계", v: "저장 없이 즉시 계산, 클릭 드릴다운", icon: BarChart3, color: "green" as const },
];

const AD_MEDIA = [
  { n: "Meta (페이스북·인스타그램)", lead: "O", cost: "O", note: "앱 등록·권한 심사 필요, 광고 계정 권한 위임 필요" },
  { n: "Google · YouTube", lead: "O", cost: "O", note: "YouTube는 Google 광고 계정에 포함, 별도 연동 아님" },
  { n: "TikTok", lead: "O", cost: "O", note: "Meta와 동일하게 사전 승인 절차 필요 · 2차 권고" },
  { n: "네이버", lead: "△", cost: "O", note: "검색광고 비용은 자동 수집, 리드는 유입 경로에 따라 제한 · UTM으로 보완" },
  { n: "블로그 · 엔카", lead: "UTM", cost: "엑셀", note: "리드를 자동으로 넘겨주는 공식 API 없음 → UTM 귀속 + 엑셀 업로드로 처리" },
];

const STATS_POINTS = [
  { icon: Database, t: "저장 없이 즉시 계산", d: "통계 숫자를 따로 저장하지 않고, 그때그때 원본 이력에서 세어서 보여줍니다. 화면마다 숫자가 다르거나 옛 값이 남는 문제가 원천적으로 생기지 않습니다." },
  { icon: MousePointerClick, t: "모든 숫자에 드릴다운", d: "어떤 숫자든 클릭하면 그 숫자를 만든 고객 목록이 열립니다. 검증 가능한 통계와 믿어야만 하는 통계는 완전히 다른 물건입니다." },
  { icon: Ruler, t: "기준 정의를 화면에 명시", d: "계약률 분모, 계약 건수의 기준일(계약일/출고일), 유효DB 판정 규칙을 킥오프에서 확정해 화면에 그대로 표기합니다." },
  { icon: RefreshCw, t: "오픈 후 첫 달 수기 대사", d: "새 시스템 숫자와 지금 수기로 집계하시던 숫자를 나란히 놓고 맞춰 보고, 차이가 나면 원인까지 정리해 드립니다." },
  { icon: MonitorSmartphone, t: "관리자·영업사원 화면 분리", d: "영업사원 화면엔 본인 실적과 오늘 할 일만, 전사 통계는 관리자 화면에만. 섞으면 두 화면 모두 못 쓰게 됩니다." },
  { icon: Smartphone, t: "모바일은 조회·상담입력만", d: "표는 정렬·필터·엑셀 다운로드를 전 화면에 동일 적용하고, 모바일에서는 통계를 빼고 검색·상담기록·재통화예약만 남깁니다." },
];

const STACK = [
  { icon: Layers, k: "화면", v: "Next.js — PC 웹 · 모바일 반응형 한 벌 (앱 설치·심사 불필요)" },
  { icon: Database, k: "데이터베이스", v: "PostgreSQL — 이력 정합성 + 오픈DB 동시 획득 방지" },
  { icon: BarChart3, k: "통계 처리", v: "서버 계산 방식 — 값 미저장, 매번 원본에서 집계" },
  { icon: Plug, k: "광고 연동", v: "Meta·Google 광고 API + UTM 귀속 + 엑셀 업로드" },
  { icon: Server, k: "인프라", v: "국내 리전 클라우드(발주사 명의 계정) + 매일 자동 백업" },
  { icon: ShieldCheck, k: "보안", v: "역할별 접근권한 · 연락처 열람 로그 · 변경이력 · 전구간 암호화" },
];

const TIMELINE = [
  { w: "1~10일", t: "킥오프 · 요구사항 · 이력구조 확정", d: "현재 CRM 화면·업무흐름 확인, 데이터 이력 구조 설계서·권한정책안 확정, 통계 계산 기준(계약률·유효DB) 확정" },
  { w: "11~18일", t: "디자인 시안 확정", d: "대시보드·고객DB·상담·오픈DB·통계 주요 화면 시안, 특히 통계 화면 가독성을 이 시점에 확정" },
  { w: "19~34일", t: "고객DB · 배분 · 상담 개발", d: "고유 Lead ID·이력구조, 자동/수동 배정, 상담 기록·재통화 예약이 동작하는 테스트 주소(스테이징) 제공" },
  { w: "35~48일", t: "오픈DB · 계약출고 · 광고연동 개발", d: "오픈DB 자동전환·획득제한·Pick 이력, 계약/출고 관리, UTM 귀속 + Meta·Google API 연동" },
  { w: "49~55일", t: "통계 3종 · 데이터이관 · UAT", d: "광고매체·직원별·오픈DB 통계 화면, 기존 CRM 데이터 이관, 이관 데이터로 수기집계와 대사" },
  { w: "56~60일", t: "최종 검수 · 납품", d: "광고 DB 한 건을 유입부터 계약·출고까지 처리해 통계 반영을 확인한 뒤 인계, 소스코드·매뉴얼 인도" },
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
  "2.1 대시보드 — 신규DB/상담/견적/계약/출고 현황, 오픈DB 현황, 직원별·매체별 실적",
  "2.2 고객DB 관리 — 고유 Lead ID, 최초 유입경로·매체·캠페인·소재, 최초·현재 담당자",
  "2.3 DB 배분 관리 — 자동·수동 배정, 담당자 변경, 배정·재분배 이력 전체",
  "2.4 상담 관리 — 상담로그, 통화결과, 1/2/3차 부재, 재통화 예약, 견적서 발송",
  "2.5 오픈DB 관리 — 조건별 자동 오픈, 일일 획득 제한, Pick 이력, 반복 오픈·재배정",
  "2.6 계약·출고 관리 — 계약 진행·완료, 계약담당자, 차량정보, 취소사유, 출고대기·완료",
  "2.7 광고매체 통계 — 광고비→DB→유효DB→통화→견적→계약→계약률→CPA→매출·기여이익",
  "2.8 직원별 통계 — 배정수, 통화율, 견적률, 계약률, 재컨택률, 오픈DB 획득·계약률",
  "2.9 오픈DB 통계 — 발생건수·사유, 직원별 획득수, 재배정 회차별 계약률, 등록~계약 소요기간",
  "2.10 시스템 관리 — 사용자·권한, 상태값, 오픈DB 전환조건·시각, 획득제한, 매체관리, 변경이력",
  "상세 기획 — 요구사항 정의서 · 화면 설계서 · 데이터 이력 구조 설계서",
  "UI/UX 디자인 — 주요 화면 시안 포함",
  "PC 웹 + 모바일 반응형 한 벌",
  "인프라 구축 · 배포 · 보안 · 매일 자동 백업",
  "기존 CRM 고객 DB 이관 (전화번호 기준 중복 정리)",
  "광고 연동 — UTM 귀속 + 신청폼 직수신 + 엑셀 업로드 + 광고비 입력 + Meta·Google API",
];

const SCOPE_OUT = [
  "TikTok·네이버 API 자동 연동 — 1차에서 구조는 만들어 두므로 2차에 매체 추가만으로 확장",
  "SMS·LMS·카카오 알림톡 발송 — 발송 서비스 가입·템플릿 심사·건당 비용 별도 필요, 1차엔 \"발송함\" 기록 자리만 마련",
  "전화·콜(CTI) 시스템 연동 — 통신사·장비 사양에 따라 별도 프로젝트 규모, 1차 설계에서 연결 자리만 확보",
  "광고 캠페인·소재 자동 수집 — 1차는 UTM으로 구분, API 연동 매체가 늘어난 뒤 효율적",
  "전환 API(계약데이터를 매체로 재전송) — 1차 데이터가 쌓인 뒤 진행이 순서상 맞음",
];

const CHANNELS = [
  { icon: Send, k: "실시간 소통", v: "카카오톡 · 전화" },
  { icon: ClipboardList, k: "진행 상황 공유", v: "Notion" },
  { icon: Users, k: "정기 미팅", v: "Google Meet (주 1회 + 수시)" },
  { icon: Activity, k: "오프라인", v: "필요 시 대면 진행" },
];

const STEP_CONFIRM = [
  { n: "1단계", t: "킥오프 · 요구사항 · 이력구조 확정", icon: ClipboardList, color: "blue" as const, out: "요구사항 정의서, 화면 목록, 데이터 이력 구조 설계서, 전체 일정표", chk: "현재 CRM 업무흐름·상태값을 함께 보며 확정하고, 통계 계산 기준(계약률·유효DB 정의)도 이 자리에서 정합니다." },
  { n: "2단계", t: "디자인 시안 확정", icon: Palette, color: "purple" as const, out: "대시보드·고객DB·상담·오픈DB·통계 주요 화면 시안", chk: "통계 화면의 가독성을 이 시점에 확정한 뒤 개발에 들어갑니다." },
  { n: "3단계", t: "고객DB · 배분 · 상담 개발", icon: Boxes, color: "green" as const, out: "고객DB·배정·상담기록·재통화예약이 동작하는 테스트 주소(스테이징)", chk: "화상 미팅으로 시연하고, 영업사원 2~3분이 직접 상담 기록을 넣어본 뒤 피드백을 반영합니다." },
  { n: "4단계", t: "오픈DB · 계약출고 · 광고연동 개발", icon: Plug, color: "blue" as const, out: "오픈DB 자동전환·획득제한, 계약/출고 관리, UTM+Meta·Google 연동이 붙은 테스트 버전", chk: "실제 오픈DB 규칙대로 돌려보시고, 획득 제한과 동시 획득 처리를 직접 확인하십니다." },
  { n: "5단계", t: "통계 3종 · 데이터이관 · 통합점검(UAT)", icon: ClipboardCheck, color: "purple" as const, out: "광고매체·직원별·오픈DB 통계 화면, 기존 CRM 데이터 이관 완료본", chk: "이관된 실제 데이터로 통계를 열어보고, 수기 집계 숫자와 맞춰봅니다. 차이가 있으면 원인까지 정리해 드립니다." },
  { n: "6단계", t: "최종 검수 · 납품", icon: BadgeCheck, color: "green" as const, out: "발주사 명의 운영 환경 배포본, 전체 소스코드, DB 스키마, 배포·운영 매뉴얼", chk: "광고 DB 한 건을 유입부터 계약·출고까지 처리해 보고, 통계에 정확히 반영되는지 확인한 뒤 인계해 드립니다." },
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
      {ch === " " ? " " : ch}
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
            <span className="text-base font-bold tracking-tight">영업 CRM</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section id="hero" className="relative overflow-hidden border-b border-line scroll-mt-16 lg:scroll-mt-0">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 장기렌트·리스 중개 영업 CRM</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            덮어쓰지 않는 영업 CRM ·<br /><span className="gradient-text">이력을 쌓고, 통계는 계산으로 증명합니다</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">“고객 한 명이 최초 담당자 → 오픈DB → 재배정 → 다른 담당자를 거쳐 계약에 이르는 과정을 덮어쓰지 않고 전부 남겨서, 광고 성과와 직원 성과를 수기 집계 없이 숫자로 뽑아내는 것”</b>으로 이해했습니다.
            진짜 관건은 화면의 화려함이 아니라, <b className="text-ink font-semibold">고객 값을 계속 덮어쓰는 지금의 데이터 구조를 이벤트 기반 이력 구조로 바꾸는 것</b>입니다. 화면보다 먼저 이 구조를 일정 맨 앞에서 확정합니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "60일" },
              { k: "견적", v: "1,500만원" },
              { k: "스택", v: "Next.js · PostgreSQL" },
              { k: "핵심", v: "덮어쓰지 않는 이력구조" },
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
              .sand { display: inline-block; transform: translateZ(0); animation: sandIn 900ms cubic-bezier(0.22, 1, 0.36, 1) both; }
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

      {/* 과업 이해 / 문제 정의 */}
      <Section id="problem" eyebrow="Problem Definition" title="문제의 뿌리는 기능 부족이 아니라, 덮어쓰는 구조" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">월 1,500건 광고 DB가 영업사원에게 배분되는 과정에서, 고객 한 건이 최초 담당자 → 오픈DB → 재배정 → 다른 담당자를 거치며 <b className="text-ink">기존 값이 계속 덮어써집니다.</b> 그래서 최초 유입광고·최초 담당자·상담이력·최종 계약자를 서로 연결할 수 없고, 광고 성과와 직원 성과를 매달 수기로 집계하고 계십니다.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><X className="h-4 w-4 text-red-500" /> Before — 지금</p>
            <ul className="space-y-3">
              {BEFORE.map((b) => <li key={b} className="flex gap-2.5 text-sm text-muted leading-relaxed"><X className="h-4 w-4 shrink-0 mt-0.5 text-red-400" /> {b}</li>)}
            </ul>
          </div>
          <div className="rounded-[5px] border border-primary/30 bg-soft p-6">
            <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> After — 구축 후</p>
            <ul className="space-y-3">
              {AFTER.map((a) => <li key={a} className="flex gap-2.5 text-sm text-ink leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {a}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* 핵심 해결 3가지 */}
      <Section id="features" eyebrow="Core Solutions" title="핵심 해결 3가지" effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">가장 걱정하신 두 가지 — <b className="text-ink">광고매체 자동 수집이 어디까지 가능한지</b>, 그리고 <b className="text-ink">통계의 정확도와 화면 가독성</b> — 을 이 제안의 중심에 두었습니다. 이 세 가지가 서로 맞물려야 수기 집계가 실제로 사라집니다.</p>
        <div className="grid md:grid-cols-3 gap-5">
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
                    <li key={p} className="flex gap-2.5 text-sm text-muted leading-relaxed">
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
      <Section id="flow" eyebrow="End-to-End Flow" title="유입부터 출고까지, 끊기지 않는 이력" muted border effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">핵심 흐름은 <b className="text-ink">①광고유입 → ②최초배정·상담 → ③오픈DB·재배정 → ④계약·출고 → ⑤자동통계</b> 다섯 단계로 흐릅니다. 각 단계에서 일어난 일은 지워지지 않고 다음 단계의 이력 위에 쌓입니다.</p>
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

      {/* 광고매체 연동 */}
      <Section id="ads" eyebrow="Ad Media Integration" title="광고매체 연동 — 매체별로 무엇이 되고, 무엇이 안 되는가" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-3xl">가장 중요하게 보신 부분이라 먼저 말씀드립니다. 매체마다 사정이 다르므로 <b className="text-ink">“전부 연동됩니다”라고 말씀드리지 않습니다.</b> 리드(고객DB)를 가져오는 것과 광고비·지표를 가져오는 것은 별개의 문제입니다.</p>
        <div className="overflow-x-auto rounded-[5px] border border-line">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="bg-soft text-left text-muted">
                <th className="px-4 py-3 font-semibold">매체</th>
                <th className="px-4 py-3 font-semibold text-center">리드 자동수집</th>
                <th className="px-4 py-3 font-semibold text-center">광고비 자동수집</th>
                <th className="px-4 py-3 font-semibold">비고</th>
              </tr>
            </thead>
            <tbody>
              {AD_MEDIA.map((m) => (
                <tr key={m.n} className="border-t border-line">
                  <td className="px-4 py-3 font-semibold text-ink">{m.n}</td>
                  <td className="px-4 py-3 text-center">{m.lead === "O" ? <Check className="inline h-4 w-4 text-accent" /> : <span className="text-xs font-semibold text-primary">{m.lead}</span>}</td>
                  <td className="px-4 py-3 text-center">{m.cost === "O" ? <Check className="inline h-4 w-4 text-accent" /> : <span className="text-xs font-semibold text-primary">{m.cost}</span>}</td>
                  <td className="px-4 py-3 text-muted">{m.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 rounded-[5px] bg-soft p-5 max-w-3xl">
          <p className="text-sm font-bold text-ink mb-2">공통 바닥 — API 연동을 1순위로 두지 않는 이유</p>
          <p className="text-sm text-muted leading-relaxed">모든 매체에 공통으로 깔리는 구조를 먼저 만듭니다. ① UTM 유입 자동 귀속 ② 신청폼 직수신 + 전화문의 수기입력 + 엑셀 업로드(전화번호 기준 중복 자동 정리) ③ 광고비는 API 연결처는 자동, 나머지는 매체별·일자별 엑셀 업로드. 이 바닥 위에서 <b className="text-ink">1차엔 물량이 가장 큰 Meta·Google API만</b> 자동 연동하고, TikTok·네이버는 실제 유입 비중을 데이터로 확인한 뒤 2차에 매체 추가만으로 확장하시길 권합니다.</p>
        </div>
      </Section>

      {/* 통계 정확도·가독성 */}
      <Section id="stats" eyebrow="Accuracy & Readability" title="통계 정확도와 화면 가독성을 어떻게 확보하는가" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">가독성은 정보를 많이 넣는 것의 반대 방향으로 잡습니다. 한 화면엔 목적 하나만, 스크롤을 내려야 나오는 지표는 처음부터 그 화면의 주인공이 아닙니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STATS_POINTS.map((p) => (
            <div key={p.t} className="rounded-[5px] border border-line bg-surface p-5">
              <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-primary/15 text-primary"><p.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 text-base font-bold">{p.t}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 기술 스택 + 화면 예시 */}
      <Section id="stack" eyebrow="Stack & Screens" title="기술 스택 & 화면 예시" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
          <CrmScreens />
        </div>
        <p className="mt-6 text-sm text-muted">* 주요 화면 예시입니다. 세부 화면과 디자인은 기획 확정 단계에서 함께 정합니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤 (60일)" muted border effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">되돌리기 비용이 가장 낮은 지점은 시안 확정까지이므로 이 구간에 시간을 충분히 두었습니다. <b className="text-ink">이력 구조 확정을 1단계(1~10일차) 맨 앞에 못박아</b> 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 확인받습니다.</p>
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
        <p className="mt-6 flex items-start gap-2 text-sm text-muted max-w-3xl"><Bell className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> Meta 앱 등록·권한 심사는 통상 1~3주 소요되어 킥오프 직후 광고 계정 권한 위임을 바로 시작해야 일정 안에 들어옵니다.</p>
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

            <ReportCircle label="주별 진행" sub="1~10일 → 56~60일 누적">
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
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><Check className="h-4 w-4 text-accent" /> 1차 필수 범위 (제안 금액에 전부 포함)</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-sm text-muted leading-relaxed"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>
        <div className="mt-5 rounded-[5px] border border-line bg-soft p-6">
          <p className="mb-4 flex items-center gap-2 text-base font-bold text-ink"><X className="h-4 w-4 text-muted" /> 2차(다음 단계) 권고 — 지금 정하면 틀릴 확률이 높은 항목</p>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_OUT.map((s) => <li key={s} className="flex gap-2.5 text-sm text-muted leading-relaxed"><X className="h-4 w-4 shrink-0 mt-0.5 text-muted" /> {s}</li>)}
          </ul>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft p-3 text-sm text-muted leading-relaxed max-w-3xl">
          산출물: <b className="text-ink">요구사항 정의서 · 화면 설계서 · 전체 소스코드(발주사 저장소) · DB 스키마 · 배포·운영 매뉴얼</b>.
        </p>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적" effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {[
            { k: "기획 · 이력구조 설계 · 디자인 시안 (1~18일차)", v: "2,700,000", n: "요구사항 정의서 · 데이터 이력 구조 설계 · 주요 화면 시안" },
            { k: "고객DB · 배분 · 상담 관리 (19~34일차)", v: "3,600,000", n: "Lead ID·이력구조, 자동/수동 배정, 상담기록·재통화예약" },
            { k: "오픈DB · 계약출고 · 광고연동 (35~48일차)", v: "4,200,000", n: "오픈DB 자동전환·획득제한, 계약/출고, UTM+Meta·Google API" },
            { k: "통계 3종 · 데이터이관 · 반응형 (49~55일차)", v: "2,800,000", n: "광고매체·직원별·오픈DB 통계, 기존 CRM 이관, 모바일 반응형" },
            { k: "인프라 · 보안 · 통합QA · UAT · 검수 · 배포 (56~60일차)", v: "1,700,000", n: "역할별 권한·백업·암호화, 통합 QA, UAT, 최종 검수·배포" },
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">15,000,000원</span>
          </div>
        </div>
      </Section>

      {/* 협업 · 소통 */}
      <Section id="collaboration" eyebrow="Collaboration" title="이렇게 소통하고, 단계마다 확인합니다" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">사내에 개발자가 안 계신 구조를 감안해, 결정하실 사항을 한꺼번에 몰아드리지 않습니다. 단계마다 “지금 정하셔야 하는 것”만 선택지와 결과를 일상 언어로 정리해 드립니다.</p>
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
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가 요청은 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 1년 무료", t: "서버 호스팅 비용 1년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 1년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 1년 무료", t: "유지관리 비용 1년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 1년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "green" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "purple" as const, s: "고도화 50% 할인", t: "향후 고도화 필요시 가격대비 50% 낮은 비용으로 개발", d: "TikTok·네이버 연동, SMS·알림톡, CTI 통화연동 등 기능 고도화가 필요할 때 시장 가격 대비 50% 낮은 비용으로 개발합니다." },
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
          <p>장기렌트·리스 중개 영업 CRM · 신규 구축 제안서</p>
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
