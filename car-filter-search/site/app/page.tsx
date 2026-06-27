import {
  Check, ArrowRight, Layers, Server, ShieldCheck,
  Search, FileSpreadsheet, Users, Lock, Database,
  Smartphone, AlertTriangle, Car, Filter, RefreshCw,
  ClipboardList, BarChart3, UserCheck,
  Server as ServerIcon, Lightbulb, TrendingDown, BadgeCheck,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";

const FEATURES = [
  {
    icon: Search, tag: "01 · VIN Search",
    title: "차대번호 즉시 검색",
    points: [
      "17자리 전체 또는 앞 8~9자리만 입력해도 매칭 결과 즉시 출력",
      "공백·하이픈(-) 혼입 입력값 자동 전처리 — 오타로 '못 찾는' 경우 최소화",
      "PostgreSQL GIN 인덱스 + pg_trgm으로 대용량 데이터도 100ms 이내 응답",
      "모바일 현장에서 한 손으로 빠르게 입력할 수 있는 텍스트 중심 UI",
    ],
  },
  {
    icon: Filter, tag: "02 · Cross-Reference",
    title: "품번 크로스레퍼런스 검색",
    points: [
      "순정 부품 번호(OE P/No) 입력 시 대응 자사 필터 품번 즉시 표시",
      "만필터 등 타사 품번 입력 시에도 동일하게 매칭 — 경쟁사 품번 대환 대응",
      "검색 결과에 차종 정보·필터 스펙·호환 메모 함께 노출",
      "비승인 회원은 품번·상세 정보 비노출 — 권한 제어로 데이터 보호",
    ],
  },
  {
    icon: FileSpreadsheet, tag: "03 · Excel DB",
    title: "엑셀 업로드 DB 관리",
    points: [
      "관리자가 .xlsx 업로드 한 번으로 전체 매칭 DB 갱신 또는 추가 업데이트",
      "행 단위 유효성 검증 — 빈 셀·타입 불일치·중복 품번 오류 리포트 반환",
      "업로드 전 규격화된 엑셀 템플릿 다운로드로 데이터 포맷 오류 예방",
      "전체 초기화 / 추가 업데이트 두 가지 임포트 모드 지원",
    ],
  },
  {
    icon: Users, tag: "04 · Member & Inventory",
    title: "회원 관리 & 재고 이력",
    points: [
      "정비소·대리점 가입 신청 → 관리자 승인/반려 프로세스",
      "승인 전 회원은 검색 결과 제한, 승인 후 전체 데이터 열람",
      "회원별 구매 내역 수동 입력 + 재고 차감(사용 버튼 클릭 시 수량 -1)",
      "관리자 대시보드: 회원 목록·검색 빈도·사용 이력 모니터링",
    ],
  },
];

const FLOW = [
  { step: "①", k: "입력", v: "VIN 앞 8자리 또는 품번", icon: Car, color: "purple" as const },
  { step: "②", k: "전처리", v: "공백·하이픈 제거·대문자 정규화", icon: RefreshCw, color: "blue" as const },
  { step: "③", k: "검색", v: "PostgreSQL 인덱스 매칭", icon: Search, color: "green" as const },
  { step: "④", k: "결과", v: "자사 품번 + 차종·스펙 노출", icon: Filter, color: "purple" as const },
];

const HONEST = [
  {
    icon: AlertTriangle, t: "외부 API 미연동", s: "내부 DB 기반",
    d: "외부 차대번호 API를 연동하지 않습니다. 클라이언트가 제공하는 엑셀 매칭 데이터만으로 구동하므로 API 장애·과금 리스크가 없고, 데이터 통제권을 완전히 유지합니다.",
    color: "purple" as const,
  },
  {
    icon: FileSpreadsheet, t: "엑셀 포맷 예외 처리", s: "Row-level Validation",
    d: "업로드 시 행 단위로 포맷 오류(빈 셀·타입 불일치·중복 품번)를 검증하고 오류 리포트를 반환합니다. 잘못된 데이터가 검색 DB에 들어가는 것을 원천 방지합니다.",
    color: "blue" as const,
  },
  {
    icon: ShieldCheck, t: "미승인 회원 데이터 보호", s: "Role-based Access",
    d: "가입 신청 후 승인 전 상태에서는 품번·매칭 정보가 노출되지 않습니다. 관리자 승인이 완료된 정비소·대리점 회원만 전체 검색 결과를 열람할 수 있습니다.",
    color: "green" as const,
  },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "Next.js 14 + TypeScript" },
  { icon: Database, k: "데이터베이스", v: "Supabase (PostgreSQL)" },
  { icon: Server, k: "백엔드", v: "Next.js API Routes" },
  { icon: FileSpreadsheet, k: "엑셀 파싱", v: "xlsx / exceljs" },
  { icon: Lock, k: "인증·권한", v: "ID + 비밀번호 + 관리자 승인" },
  { icon: Smartphone, k: "배포", v: "Vercel (무중단 · 자동 HTTPS)" },
];

const TIMELINE = [
  { w: "1단계 · Day 1–5", t: "기획·설계·DB 스키마 확정", d: "메뉴 구조·화면 정의·VIN 매칭 로직 설계 + 엑셀 데이터 구조 확인 미팅 → PostgreSQL 스키마 확정" },
  { w: "2단계 · Day 6–10", t: "UI/UX 디자인 — 반응형 시안", d: "모바일·PC 반응형 와이어프레임 및 GUI 디자인. 검색 창·결과 카드·관리자 대시보드·승인 플로우 전 화면" },
  { w: "3단계 · Day 11–20", t: "백엔드 개발", d: "VIN·품번 검색 API (전처리 + GIN 인덱스) · 회원 인증·승인 프로세스 · 엑셀 임포트(행 단위 검증) · 재고 차감 API" },
  { w: "4단계 · Day 15–25", t: "프론트엔드 개발", d: "검색 UI (모바일 최적화) · 검색 결과 카드 · 회원가입 신청 폼 · 구매 이력 입력 · 관리자 대시보드 전체" },
  { w: "5단계 · Day 26–28", t: "QA + 매칭 정확도 검증", d: "실 엑셀 데이터 임포트 후 차대번호·품번 검색 결과 전수 검증 · 예외 입력(오타·하이픈·대소문자) 테스트" },
  { w: "6단계 · Day 29–30", t: "배포·인수·문서화", d: "Vercel 프로덕션 배포 · 관리자 매뉴얼(엑셀 업로드·회원 관리) · DB 테이블 정의서 · 원본 소스코드 인계" },
];

const SCOPE_IN = [
  "상세 기획 — 서비스 메뉴 구조·화면 UI/UX 와이어프레임 설계",
  "반응형 GUI 디자인 — 모바일·PC 전 화면 시안",
  "차대번호 검색 — 17자리 전체 / 앞 8~9자리 부분 검색",
  "품번 크로스레퍼런스 — 순정 OE 번호·타사 품번 → 자사 필터 매칭",
  "입력값 전처리 — 공백·하이픈 제거·대소문자 정규화",
  "회원가입 신청 + 관리자 승인/반려 프로세스",
  "미승인 회원 데이터 노출 제한 (권한 제어)",
  "구매 내역 수동 입력 + 재고 차감 기능",
  "엑셀(.xlsx) 임포트 — 전체 초기화 / 추가 업데이트 모드",
  "엑셀 행 단위 유효성 검증 + 오류 리포트",
  "엑셀 템플릿 다운로드",
  "관리자 대시보드 — 회원 목록·검색 빈도·이력 모니터링",
  "와이어프레임·화면 설계서 / DB 스키마·테이블 정의서 / 관리자 매뉴얼 / 원본 소스코드",
];

const SCOPE_OUT = [
  "외부 차대번호 API 연동",
  "iOS / Android 앱",
  "결제·정산 기능",
  "ERP / WMS 연동",
];

const ESTIMATE = [
  { k: "기획·설계·DB 스키마", v: "800,000", n: "화면 정의·VIN 매칭 로직·엑셀 구조 확인 미팅" },
  { k: "UI/UX 디자인 (반응형)", v: "1,200,000", n: "모바일·PC 전 화면 시안·와이어프레임" },
  { k: "VIN·품번 검색 백엔드", v: "2,500,000", n: "전처리·GIN 인덱스 검색·크로스레퍼런스 API" },
  { k: "회원 인증·관리자 모듈", v: "1,500,000", n: "가입 신청·승인 프로세스·대시보드" },
  { k: "엑셀 임포트·재고 모듈", v: "1,200,000", n: "업로드·행 검증·차감·템플릿 다운로드" },
  { k: "QA·배포·문서화", v: "800,000", n: "정확도 전수 검증·Vercel 배포·매뉴얼·인계" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d43e76]">{children}</p>;
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Filter className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">필터 호환 검색 시스템</span>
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
          <Eyebrow>Wishket Proposal · 수입차 필터 호환 검색 B2B 플랫폼</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            차대번호 하나로,<br /><span className="gradient-text">맞는 필터 즉시 확인</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed">
            이 프로젝트의 핵심은 <b className="text-ink font-semibold">"정비사가 차 밑에서 일어나 차대번호 앞자리를 입력하면 15초 안에 자사 필터 품번이 나오는 것"</b>으로 이해했습니다.
            외부 API 없이 <b className="text-ink font-semibold">엑셀 내부 DB만으로 구동</b>하되, 오타·공백·하이픈 혼입을 전처리해 <b className="text-ink font-semibold">'못 찾는 경우'를 최소화</b>하는 것이 이 시스템의 핵심 가치입니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "30일" },
              { k: "견적", v: "8,000,000원" },
              { k: "스택", v: "Next.js · Supabase" },
              { k: "외부 API", v: "미연동 (내부 DB)" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">검색부터 재고 이력·어드민까지 <b className="text-ink">4개 모듈</b>로 현장 정비사와 관리자의 요구를 동시에 해결합니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {FEATURES.map((f) => (
            <GlowCard key={f.title} customSize glowColor="purple" className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><f.icon className="h-6 w-6" /></span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[#d43e76]">{f.tag}</p>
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

      {/* 유지보수 약속 */}
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" effect={<GridPattern width={36} height={36} squares={[[3, 2], [9, 1], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: BadgeCheck, color: "blue" as const, s: "품질 보증",
              t: "납품 후 무한책임 무상 수정",
              d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)",
            },
            {
              icon: RefreshCw, color: "green" as const, s: "무료 업그레이드",
              t: "기능 개선 및 추가 요청 무상 지원",
              d: "간단한 기능 개선 및 추가는 납품후 2년간 무상으로 지원해 드립니다.",
            },
            {
              icon: ServerIcon, color: "purple" as const, s: "서버 호스팅 무료",
              t: "서버 호스팅 비용 2년 무료",
              d: "당사 사용 서버 사용시, 서버 호스팅 비용을 2년간 저희가 부담합니다.",
            },
            {
              icon: ShieldCheck, color: "blue" as const, s: "유지관리 무료",
              t: "유지관리 비용 2년 무료",
              d: "서버 점검, 보안 패치 등 운영 유지관리를 2년간 무료로 제공합니다.",
            },
            {
              icon: Lightbulb, color: "green" as const, s: "역제안 무료 추가",
              t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가",
              d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다.",
            },
            {
              icon: TrendingDown, color: "purple" as const, s: "고도화 50% 할인",
              t: "향후 고도화 필요시 가격대비 50% 낮은 비용으로 개발",
              d: "기능 고도화가 필요할 때 시장 가격 대비 50% 낮은 비용으로 개발합니다.",
            },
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

      {/* 검색 플로우 + 설계 원칙 */}
      <Section id="flow" eyebrow="Search Flow" title="검색 흐름 & 설계 원칙" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">모든 입력은 <b className="text-ink">입력 → 전처리 → 검색 → 결과</b> 한 흐름으로 처리됩니다. 오타·공백이 들어와도 결과가 나오게 설계합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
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
        <div className="grid md:grid-cols-3 gap-5">
          {HONEST.map((f) => (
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

      {/* 기술 스택 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 모바일 검색 화면 시안" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="grid sm:grid-cols-2 gap-3">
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
            <p className="mt-5 text-base text-muted leading-relaxed">
              공고에서 열어두신 스택 범위 안에서, <b className="text-ink">30일 일정과 엑셀 DB 기반</b>이라는 두 제약에 가장 효율적인 조합으로 골랐습니다.
              Next.js API Routes로 별도 서버 없이 단일 Vercel 배포하고, <b className="text-ink">PostgreSQL GIN 인덱스</b>로 대용량 매칭 데이터도 빠른 응답을 확보합니다.
            </p>
          </div>

          {/* 모바일 검색 시안 */}
          <Phone label="현장 정비사 · 차대번호 즉시 검색">
            <div className="bg-[#F5F5F5] p-3.5 text-left">
              {/* 헤더 */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-[12px] font-bold text-ink">필터 호환 검색</p>
                  <p className="text-[10px] text-muted">현대모터스 대리점</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2 py-0.5 text-[8px] font-semibold text-accent"><Check className="h-2.5 w-2.5" /> 승인 회원</span>
              </div>

              {/* 검색창 */}
              <div className="rounded-[5px] border-2 border-primary bg-white px-3 py-2.5 flex items-center gap-2">
                <Search className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="text-[11px] font-semibold text-ink tracking-wider">WVWZZZ1KZ</span>
                <span className="ml-auto text-[9px] text-muted">8자리도 OK</span>
              </div>
              <p className="mt-1 text-[8px] text-muted">공백·하이픈 자동 제거 · 대소문자 무관</p>

              {/* 검색 결과 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white shadow-sm overflow-hidden">
                <div className="bg-primary/8 px-3 py-2 flex items-center justify-between">
                  <span className="text-[9px] font-bold text-primary">검색 결과 2건</span>
                  <span className="text-[8px] text-muted">VW Passat B7 · 2013–2018</span>
                </div>
                {[
                  { own: "MF-OIL-4521", oe: "06J 115 403 Q", other: "W 719/5 (만필터)", label: "엔진오일 필터", color: "blue" },
                  { own: "MF-AIR-3301", oe: "1K0 129 620 D", other: "C 2694 (만필터)", label: "에어 필터", color: "green" },
                ].map((r, i) => (
                  <div key={i} className="px-3 py-2.5 border-t border-line">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-medium text-muted">{r.label}</span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${r.color === "blue" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"}`}>{r.own}</span>
                    </div>
                    <div className="mt-1.5 space-y-0.5">
                      <p className="text-[9px] text-muted">OE: <span className="font-mono text-[9px] text-ink">{r.oe}</span></p>
                      <p className="text-[9px] text-muted">타사: <span className="text-ink">{r.other}</span></p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 재고 확인 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-ink flex items-center gap-1"><ClipboardList className="h-3 w-3 text-accent" /> 내 재고</span>
                  <span className="text-[8px] text-muted">MF-OIL-4521</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-ink">잔여 수량 <span className="text-primary">12개</span></span>
                  <span className="rounded-[4px] bg-primary px-3 py-1 text-[9px] font-semibold text-white">사용 −1</span>
                </div>
              </div>

              {/* 검색 탭 */}
              <div className="mt-3 flex gap-1.5">
                <span className="flex-1 rounded-[4px] border border-primary/40 bg-primary/8 py-1.5 text-center text-[8px] font-semibold text-primary">VIN 검색</span>
                <span className="flex-1 rounded-[4px] border border-line bg-white py-1.5 text-center text-[8px] font-semibold text-muted">순정 품번</span>
                <span className="flex-1 rounded-[4px] border border-line bg-white py-1.5 text-center text-[8px] font-semibold text-muted">타사 품번</span>
              </div>
            </div>
          </Phone>
        </div>
        <p className="mt-6 text-sm text-muted">* 위 화면은 핵심 플로우(VIN 검색·결과·재고 차감)를 보여주는 시안이며, 실제 디자인은 기획 확정 후 전체 화면으로 제작됩니다.</p>
      </Section>

      {/* 신뢰성 */}
      <Section id="reliability" eyebrow="Reliability" title="검색 정확도 & 데이터 안전장치" effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Search, t: "VIN 부분 매칭 설계", s: "8–9자리 LIKE", d: "차대번호 구조(제조사·공장·차종 코드)를 이해하고 앞자리 부분 매칭을 설계합니다. '8자리만 입력해도 찾히는' 경험이 현장 정비사에게 가장 중요합니다.", color: "purple" as const },
            { icon: FileSpreadsheet, t: "엑셀 검증 후 임포트", s: "Row-level Validation", d: "업로드 시 행 단위 유효성 검증(빈 셀·타입·중복)을 먼저 실행하고 오류 리포트를 반환합니다. 잘못된 데이터가 검색 결과에 나타나는 것을 원천 방지합니다.", color: "blue" as const },
            { icon: UserCheck, t: "승인제 회원 관리", s: "Admin Approval", d: "관리자 승인 전 회원은 품번·매칭 정보가 노출되지 않습니다. 정비소·대리점 이외 일반 사용자의 데이터 무단 열람을 막아 영업 정보를 보호합니다.", color: "green" as const },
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

      {/* 유사 경험 */}
      <Section id="portfolio" eyebrow="Portfolio" title="유사 프로젝트 경험" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [8, 4], [12, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Database, t: "플랜지 재고 관리 시스템", s: "품번 검색 · 재고 차감 · 엑셀 임포트", d: "품번 기반 검색·재고 차감·엑셀 업로드 구현. 이번 과업의 핵심 모듈(검색·임포트·차감)과 구조가 동일합니다.", color: "purple" as const },
            { icon: Users, t: "B2B 발주 플랫폼", s: "회원 승인제 · 상품 검색 · 이력 관리", d: "정비소·대리점처럼 회원 승인제가 필요한 B2B 플랫폼을 구축했습니다. 가입 신청·승인·데이터 권한 제어 모듈이 이번 과업과 동일합니다.", color: "blue" as const },
            { icon: BarChart3, t: "경량 MES 시스템", s: "생산 이력 추적 · 관리자 대시보드", d: "생산·사용 이력을 추적하고 관리자 대시보드로 모니터링하는 시스템. 이번 검색 이력·재고 관리·어드민 구조와 맞닿아 있습니다.", color: "green" as const },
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
        <p className="mt-5 text-base text-muted leading-relaxed">차대번호 매칭이라는 도메인은 새롭지만, <b className="text-ink">엑셀 DB 임포트 → 전처리 → 인덱스 검색 → 회원 권한 제어</b> 흐름은 위 세 프로젝트에서 모두 검증했습니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정 <b className="text-ink">30일</b>에 맞춘 6단계. <b className="text-ink">착수 첫 날 엑셀 데이터 구조 확인 미팅</b>으로 DB 스키마를 조기에 확정해 후반 재작업을 막습니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
      </Section>

      {/* 범위 */}
      <Section id="scope" eyebrow="Scope" title="작업 범위 & 산출물" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-sm font-semibold text-accent mb-4 uppercase tracking-wider">포함</p>
            <div className="rounded-[5px] border border-line bg-surface p-6">
              <ul className="space-y-2.5">
                {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
              </ul>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-muted mb-4 uppercase tracking-wider">제외 (범위 밖)</p>
            <div className="rounded-[5px] border border-line bg-surface p-6">
              <ul className="space-y-2.5">
                {SCOPE_OUT.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted"><span className="h-4 w-4 shrink-0 mt-0.5 flex items-center justify-center text-muted/50">—</span> {s}</li>)}
              </ul>
              <p className="mt-4 text-sm text-muted leading-relaxed">범위 밖 기능이 필요한 경우 별도 협의합니다.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* 가정·리스크 */}
      <Section id="risks" eyebrow="Assumptions & Risks" title="가정 & 리스크 대응" effect={<GridPattern width={36} height={36} squares={[[4, 2], [9, 4], [1, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-surface overflow-hidden max-w-3xl">
          {[
            { k: "엑셀 데이터 구조", v: "착수 시 샘플 파일로 스키마 설계 → 구조 변경 시 재협의" },
            { k: "데이터 볼륨", v: "10만 행 이하 기준 설계. 초과 시 배치 임포트로 대응" },
            { k: "서버 비용", v: "Supabase Free + Vercel Hobby로 초기 운영 가능. 트래픽 증가 시 유료 전환" },
            { k: "브라우저 지원", v: "모바일 Chrome / Safari, PC Chrome / Edge 기준" },
            { k: "엑셀 포맷 오류", v: "행 단위 검증 후 오류 리포트 반환 — 잘못된 데이터 DB 진입 원천 차단" },
          ].map((r) => (
            <div key={r.k} className="flex items-start gap-4 px-6 py-4 border-b border-line last:border-0">
              <span className="text-sm font-semibold text-ink shrink-0 w-32">{r.k}</span>
              <span className="text-sm text-muted">{r.v}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적 (범위 기반 산정)" muted border effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-2xl leading-relaxed">총 <b className="text-ink">8,000,000원 / 30일</b>. 각 항목은 결과물 기준으로 산정했으며, 범위를 명확히 해 추가 비용 분쟁을 막습니다.</p>
        <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
          {ESTIMATE.map((e) => (
            <div key={e.k} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
              <div>
                <p className="text-base text-ink">{e.k}</p>
                <p className="text-sm text-muted mt-0.5">{e.n}</p>
              </div>
              <span className="text-base font-bold tabular-nums text-primary shrink-0">{e.v}원</span>
            </div>
          ))}
          <div className="flex items-center justify-between px-6 py-5 bg-soft">
            <span className="text-base font-bold">최종 금액 <span className="text-sm font-normal text-muted">· 납품 후 2주 무상 안정화 포함</span></span>
            <span className="text-[18px] font-semibold gradient-text tabular-nums">8,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          * 서버·도메인 인프라는 별도입니다. 착수 후 엑셀 샘플 파일 1~2행만 공유해주시면 DB 스키마 초안을 24시간 내 제시할 수 있습니다. 기능 추가 시 별도 협의합니다.
        </p>
      </Section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-line">
        <GridPattern width={36} height={36} squares={[[3, 1], [8, 3], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 text-center">
          <Eyebrow>Next Step</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">엑셀 샘플 한 장이면 내일 스키마 초안 드립니다</h2>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            차대번호·순정번호·타사번호·자사 품번이 담긴 엑셀 샘플 1~2행만 공유해 주시면 24시간 내 DB 스키마 초안을 드립니다. 계약 후 즉시 착수 가능합니다. 30분 미팅을 제안드립니다.
          </p>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>수입차 필터 호환 검색 · B2B 반응형 웹 플랫폼 구축 제안서</p>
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

function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[28px] border-[6px] border-[#1A1726] bg-white shadow-2xl">
        <div className="relative flex items-center justify-center bg-[#1A1726] py-2">
          <span className="h-1.5 w-16 rounded-full bg-white/25" />
        </div>
        {children}
        <div className="flex items-center justify-center bg-white py-2.5">
          <span className="h-1 w-24 rounded-full bg-[#1A1726]/20" />
        </div>
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}
