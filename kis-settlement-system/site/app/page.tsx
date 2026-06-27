import {
  CreditCard, Check, ArrowRight, Layers, Server, Database,
  ShieldCheck, Workflow, Calculator, Smartphone, Store,
  Percent, FileSpreadsheet, RefreshCw, AlertTriangle, Banknote,
  ListChecks,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";

const FEATURES = [
  {
    icon: Smartphone, tag: "01 · 단말기 · 가맹점",
    title: "단말기 · 가맹점 관리 & 맵핑",
    points: [
      "신규 단말기 고유 식별번호를 관리자가 직접 등록",
      "가맹점 사업자등록번호·대표자 정보 입력·관리",
      "가맹점 ↔ 단말기 식별번호 1:N 상호 맵핑",
      "가맹점별 적용 수수료율 개별 설정 및 수정",
    ],
  },
  {
    icon: RefreshCw, tag: "02 · 데이터 수집",
    title: "KIS API 결제 데이터 수집",
    points: [
      "일자별 단말기 결제 승인 금액 자동 수집",
      "일자별 단말기 결제 취소 금액 자동 수집",
      "수동 동기화 버튼 + 일 단위 스케줄 수집 병행",
      "연동 실패 시 화면 내 에러 팝업 출력 · 재시도",
    ],
  },
  {
    icon: Calculator, tag: "03 · 정산 산출",
    title: "정산 금액 자동 산출 엔진",
    points: [
      "순수 결제액 = 승인 금액 − 취소 금액 자동 계산",
      "공제 금액 = 순수 결제액 × 가맹점 수수료율",
      "지급 정산금 = 순수 결제액 − 공제 금액",
      "미정산 · 정산완료 상태 값 변경·관리",
    ],
  },
  {
    icon: Banknote, tag: "04 · 지급 대행",
    title: "지급 대행 업무 지원",
    points: [
      "일자별·가맹점별 지급 대상 금액 목록 출력",
      "KIS 전달용 양식에 맞춘 엑셀 파일 다운로드",
      "실제 이체 완료 후 ‘지급 완료’ 버튼 수동 처리",
      "정산 → 지급 상태 흐름을 한 화면에서 추적",
    ],
  },
];

const FORMULA = [
  { step: "①", k: "순수 결제액", v: "승인 금액 − 취소 금액", icon: CreditCard, color: "purple" as const },
  { step: "②", k: "공제 금액 (당사 수수료)", v: "순수 결제액 × 수수료율", icon: Percent, color: "green" as const },
  { step: "③", k: "지급 정산금", v: "순수 결제액 − 공제 금액", icon: Banknote, color: "blue" as const },
];

const TABLES = [
  { icon: Store, t: "가맹점", points: ["사업자등록번호", "대표자 정보", "적용 수수료율", "정산 계좌(메모)"] },
  { icon: Smartphone, t: "단말기", points: ["고유 식별번호", "매핑 가맹점", "상태", "등록일"] },
  { icon: CreditCard, t: "거래 (KIS 수집)", points: ["거래 일자", "단말기 식별번호", "승인 금액", "취소 금액"] },
  { icon: ListChecks, t: "정산", points: ["정산 일자 · 가맹점", "순결제액 · 공제액", "지급 정산금", "상태(미정산/완료/지급)"] },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "관리자 웹 대시보드 (PC 우선 반응형)" },
  { icon: Server, k: "백엔드", v: "API 연동·정산 연산 로직 서버" },
  { icon: Database, k: "데이터", v: "관계형 DB (가맹점·단말기·거래·정산)" },
  { icon: Workflow, k: "연동", v: "KIS 결제·취소 내역 API" },
  { icon: FileSpreadsheet, k: "출력", v: "KIS 양식 엑셀 다운로드" },
  { icon: ShieldCheck, k: "보안", v: "관리자 인증·접근제어·전송 암호화" },
];

const TIMELINE = [
  { w: "M1 · Day 1–7", t: "기획 · 정산 규칙 · DB 구조 · 디자인", d: "KIS API 규격서 분석 → 수수료 적용 기준·반올림·정산 주기 확정 · DB 구조 설계 · 관리자 화면 설계 · 시안 확정" },
  { w: "M2 · Day 8–15", t: "단말기·가맹점 관리 + KIS 수집 연동", d: "가맹점·단말기 CRUD·맵핑·수수료율 설정 · 일자별 승인/취소 수집 · 연동 실패 에러 처리" },
  { w: "M3 · Day 16–24", t: "정산 엔진 + 지급 대행 + 대시보드", d: "정산 수식·상태 관리 · 지급 목록·엑셀 출력·지급완료 처리 · 당일 누적/이체 필요 총액 대시보드" },
  { w: "M4 · Day 25–30", t: "통합 QA · 정산 검산 · 배포 · 핸드오버", d: "금액 정합성 검증 · 통합 테스트 · 운영 배포 · 관리자용 사용 가이드(1장)" },
];

const SCOPE_IN = [
  "상세 기획 — 정산 수수료율 적용 기준 · DB 구조 설계",
  "UI/UX 디자인 — 관리자 백오피스 화면 (시안 포함)",
  "프런트엔드 — 단말기·가맹점 관리 · 정산 현황 · 지급 목록 · 대시보드",
  "백엔드 — KIS API 연동(승인/취소 수집) · 정산 산출 엔진 · 상태 관리",
  "지급 대행 지원 — KIS 양식 엑셀 다운로드 · 지급완료 처리",
  "서버·DB 구축 · 배포 + 관리자 사용 가이드 + 납품 후 2주 안정화",
];

const ESTIMATE = [
  { k: "상세 기획 · 정산 기준 · DB 구조 설계 (M1)", v: "800,000", n: "KIS 규격 분석 → 수수료 적용 기준·데이터 모델 확정" },
  { k: "단말기·가맹점 관리 + 대시보드 (프런트)", v: "1,000,000", n: "CRUD·맵핑·수수료율 설정 + 집계 대시보드" },
  { k: "KIS API 연동 — 승인/취소 수집·에러 처리 (백)", v: "1,200,000", n: "일자별 수집·동기화·실패 팝업·재시도" },
  { k: "정산 산출 엔진 + 상태 관리 (백)", v: "1,000,000", n: "정산 수식·자동 검산·미정산/완료/지급 상태" },
  { k: "지급 대행 출력 + 인프라·배포·QA", v: "1,000,000", n: "KIS 양식 엑셀·지급완료 + 서버·DB·통합 테스트" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><CreditCard className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">KIS 정산·지급대행 백오피스</span>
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
          <Eyebrow>Wishket Proposal · KIS 결제망 정산·지급대행 백오피스 신규 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-3xl">
단말기 결제 데이터를<br /><span className="gradient-text">가맹점 정산금 자동 산출</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            이 프로젝트의 핵심은 결국 <b className="text-ink font-semibold">“KIS로 수집한 단말기 결제 내역에서 당사 수수료를 공제하고, 가맹점에 지급할 정확한 금액을 산출하는 것”</b>으로 이해했습니다.
            펌뱅킹 없이 — <b className="text-ink font-semibold">수집은 자동, 계산은 정확하게, 송금 요청은 엑셀로</b> 끝내는 관리자 전용 백오피스를 제안합니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "30일" },
              { k: "견적", v: "5,000,000원" },
              { k: "연동", v: "KIS 결제·취소 API" },
              { k: "핵심", v: "정산금 자동 산출·검산" },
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
        <p className="text-base text-muted mb-8 max-w-3xl">결제 수집부터 지급 대행까지 이어지는 <b className="text-ink">4개 모듈</b>을, 자동 수집과 정산 엔진으로 끊김 없이 연결합니다.</p>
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

      {/* 정산 로직 + 데이터 구조 */}
      <Section id="logic" eyebrow="Settlement Logic" title="정산 계산 로직 & 데이터 구조" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">정산의 핵심은 <b className="text-ink">단 3개의 수식</b>입니다. 이 수식을 가맹점별 수수료율과 묶어 자동화하고, 결과를 검산까지 합니다.</p>
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {FORMULA.map((f) => (
            <GlowCard key={f.k} customSize glowColor={f.color} className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><f.icon className="h-5 w-5" /></span>
                  <span className="text-2xl font-extrabold text-primary/30">{f.step}</span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold">{f.k}</h3>
                <p className="mt-2 rounded-[5px] bg-soft px-3 py-2 text-base font-semibold text-ink">{f.v}</p>
              </div>
            </GlowCard>
          ))}
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {TABLES.map((r) => (
            <div key={r.t} className="rounded-[5px] border border-line bg-surface p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><r.icon className="h-5 w-5" /></span>
                <h3 className="text-base font-bold">{r.t}</h3>
              </div>
              <ul className="mt-3 space-y-1.5">
                {r.points.map((p) => <li key={p} className="flex gap-2 text-sm text-muted"><span className="text-accent">·</span> {p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 기술 스택 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 관리자 대시보드 시안" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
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
              KIS 연동은 추상화 레이어로 감싸, 규격이 일부 바뀌거나 수집 방식이 달라져도 정산 엔진 로직은 그대로 재사용합니다. 금액 데이터는 정수(원 단위)로 다뤄 부동소수점 오차를 원천 차단합니다.
            </p>
          </div>

          {/* 정산 대시보드 시안 (브라우저 목업) */}
          <Browser label="정산 현황 대시보드 · 일자별 가맹점 지급 목록">
            <div className="bg-[#F5F5F5] p-3.5 text-left">
              {/* 헤더 */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-bold text-ink">정산 대시보드</p>
                  <p className="text-[10px] text-muted">2026-06-16 기준</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2 py-0.5 text-[8px] font-semibold text-accent"><RefreshCw className="h-2.5 w-2.5" /> KIS 수집 완료</span>
              </div>

              {/* KPI 카드 */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-[5px] border border-line bg-white p-2.5 shadow-sm">
                  <p className="text-[8px] text-muted">당일 누적 결제 금액</p>
                  <p className="mt-0.5 text-[16px] font-extrabold text-ink tabular-nums">₩ 48,250,000</p>
                </div>
                <div className="rounded-[5px] border border-primary/30 bg-primary/5 p-2.5 shadow-sm">
                  <p className="text-[8px] text-muted">이체 요청 필요 총액</p>
                  <p className="mt-0.5 text-[16px] font-extrabold text-primary tabular-nums">₩ 45,837,500</p>
                </div>
              </div>

              {/* 지급 목록 테이블 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-ink"><ListChecks className="h-2.5 w-2.5 text-accent" /> 가맹점 지급 대상</span>
                  <span className="inline-flex items-center gap-1 rounded-[4px] bg-emerald-600 px-1.5 py-0.5 text-[8px] font-semibold text-white"><FileSpreadsheet className="h-2.5 w-2.5" /> 엑셀</span>
                </div>
                <div className="mt-2 grid grid-cols-[1fr_auto_auto] gap-x-2 text-[8px]">
                  <span className="text-muted">가맹점</span>
                  <span className="text-right text-muted">지급액</span>
                  <span className="text-right text-muted">상태</span>
                  {[
                    { n: "성수상회", v: "12,430,000", s: "지급완료", c: "emerald" },
                    { n: "한빛통신", v: "9,612,500", s: "정산완료", c: "primary" },
                    { n: "대명도소매", v: "8,920,000", s: "정산완료", c: "primary" },
                    { n: "북부유통", v: "7,540,000", s: "미정산", c: "muted" },
                  ].map((r) => (
                    <div key={r.n} className="contents">
                      <span className="border-t border-line py-1 text-[10px] font-medium text-ink">{r.n}</span>
                      <span className="border-t border-line py-1 text-right text-[10px] font-bold tabular-nums text-ink">{r.v}</span>
                      <span className="border-t border-line py-1 text-right">
                        <span className={
                          r.c === "emerald" ? "rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700"
                          : r.c === "primary" ? "rounded-full bg-primary/10 px-1.5 py-0.5 text-[8px] font-semibold text-primary"
                          : "rounded-full bg-[#F5F5F5] px-1.5 py-0.5 text-[8px] font-semibold text-muted"
                        }>{r.s}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 검산 경고 */}
              <div className="mt-3 rounded-[5px] border border-amber-200 bg-amber-50 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-amber-700"><AlertTriangle className="h-2.5 w-2.5" /> 정산 검산 알림</span>
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[8px] font-semibold text-amber-800">1건</span>
                </div>
                <p className="mt-1.5 text-[10px] text-amber-800">북부유통 — 취소 반영 전 <span className="font-bold">지급 보류 권장</span></p>
              </div>
            </div>
          </Browser>
        </div>
        <p className="mt-6 text-sm text-muted">* 위 화면은 핵심 플로우(KPI · 가맹점 지급 목록 · 엑셀 출력 · 정산 검산)를 보여주는 시안이며, 실제 디자인은 기획 확정 후 전체 화면으로 제작됩니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-8 max-w-3xl">희망 일정(30일)에 맞춘 4단계. <b className="text-ink">정산 규칙·DB 구조를 가장 앞단(M1)에 못박아</b> 후반 금액 사고를 방지합니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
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
      <Section id="scope" eyebrow="Scope" title="작업 범위" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="rounded-[5px] border border-line bg-bg p-6">
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
          </ul>
        </div>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적 (범위 기반 산정)" effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-base text-muted mb-6 max-w-2xl leading-relaxed">총 <b className="text-ink">5,000,000원 (VAT 별도)</b>. 각 항목은 결과물 기준으로 산정했으며, ‘범위가 흐릿한 초저가 → 추가비용 분쟁’을 막아 양측 모두에 안전합니다.</p>
        <div className="rounded-[5px] border border-line bg-surface overflow-hidden max-w-3xl">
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
            <span className="text-[18px] font-semibold gradient-text tabular-nums">5,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed">
          * KIS API 규격 확정 후 인증·호출 방식이 표준과 크게 다르면 연동 항목을 재점검해 협의합니다. 서버·도메인 등 인프라 실비는 별도이며, <b className="text-ink">예산·우선순위 조정이 필요하시면</b> 단계적 구축 안도 함께 드립니다.
        </p>
      </Section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>KIS 정산·지급대행 백오피스 · 신규 구축 제안서</p>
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

function Browser({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[10px] border border-line bg-white shadow-2xl">
        <div className="flex items-center gap-2 border-b border-line bg-[#F4F2FF] px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </span>
          <span className="ml-2 flex-1 rounded-[4px] bg-white px-2 py-1 text-left text-[8px] text-muted truncate">admin.kis-settlement.kr/dashboard</span>
        </div>
        {children}
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}
