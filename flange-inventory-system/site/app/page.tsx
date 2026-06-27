import {
  Globe, Check, X, ArrowRight, Layers, Server, Bell,
  ShieldCheck, Workflow, Calculator, Boxes, Warehouse, Truck,
  ShoppingCart, FileSpreadsheet, ClipboardList, PackageSearch,
  BellRing,
} from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";

const AUTOMATION = [
  {
    icon: ClipboardList, tag: "01 · 수주",
    title: "수주 입력 & 현황 자동 반영",
    points: [
      "웹 폼에서 수량·업체 약어 입력 → 수주현황 시트에 즉시 반영",
      "빈 수량·미등록 업체 등 잘못된 값은 입력 단계에서 차단",
      "입력 시점에 해당 품목의 실시간 가용 재고 미리보기",
      "여러 명이 동시에 입력해도 수량 집계가 어긋나지 않음",
    ],
  },
  {
    icon: Truck, tag: "02 · 수입 발주",
    title: "수입 발주 등록 & 진행 수량 반영",
    points: [
      "수량·입고예정일(달력)·공급업체명·매입단가 입력",
      "입력 완료 시 수입진행수량 시트에 자동 추가",
      "진행 중인 발주 수량이 재고 연산에 즉시 반영",
      "입고예정일 기준 정렬로 입고 일정 한눈에 관리",
    ],
  },
  {
    icon: ShoppingCart, tag: "03 · 판매 완료",
    title: "판매 완료 처리 & 재고 연동",
    points: [
      "특정 수주 건에 ‘판매완료’ 버튼 한 번",
      "재고수량 시트에서 해당 품목 재고 자동 차감",
      "수주현황 시트에서 해당 수주 건 자동 삭제",
      "한 번의 처리로 두 시트가 동시에 정리",
    ],
  },
  {
    icon: BellRing, tag: "04 · 적정 재고",
    title: "적정 재고 알림 & 표시",
    points: [
      "(현재재고 + 수입진행) − 수주현황을 백그라운드 자동 연산",
      "결과가 사전 설정한 적정재고 미만이면 품목 자동 식별",
      "시트 내 색상 강조 + 별도 시트에 자동 리스트업",
      "품목별 적정재고 기준값을 직원이 직접 설정·관리",
    ],
  },
];

const SHEETS = [
  {
    icon: ClipboardList, t: "수주현황 시트",
    points: ["품목 / 규격", "수주 수량", "업체 약어", "수주일", "판매완료 시 자동 삭제"],
  },
  {
    icon: Truck, t: "수입진행수량 시트",
    points: ["품목 / 규격", "발주 수량", "입고예정일", "공급업체명", "매입단가"],
  },
  {
    icon: Warehouse, t: "재고수량 시트",
    points: ["품목 / 규격", "현재 재고", "적정재고 기준", "가용수량(자동 연산)", "부족 시 색상 강조"],
  },
];

const STACK = [
  { icon: Layers, k: "프론트엔드", v: "웹 기반 입력 페이지 (PC·모바일 반응형)" },
  { icon: Server, k: "백엔드", v: "Python / 웹 기반 검증·연산 로직" },
  { icon: FileSpreadsheet, k: "데이터", v: "Google Sheets (3개 핵심 시트)" },
  { icon: Workflow, k: "연동", v: "Google Sheets API (실시간 동기화)" },
  { icon: Globe, k: "배포", v: "서버 구축 · 사내 접속" },
  { icon: ShieldCheck, k: "보안", v: "사내 전용 접근 제어" },
];

const TIMELINE = [
  { w: "M1 · Day 1–7", t: "기획 · 시트 구조 · 디자인", d: "원본 엑셀 분석 → 구글 시트 DB 구조 확정 · 입력 화면 설계 · 디자인 시안 확정" },
  { w: "M2 · Day 8–16", t: "수주 · 수입 입력 모듈", d: "수주 입력 + 수입 발주 폼 · 입력 검증 · 구글 시트 실시간 반영" },
  { w: "M3 · Day 17–25", t: "재고 로직 · 적정재고 알림", d: "판매완료(재고 차감·수주 삭제) · 적정재고 자동 연산·색상 표시·리스트업" },
  { w: "M4 · Day 26–30", t: "통합 QA · 배포 · 핸드오버", d: "연산 결과 검증 · 통합 테스트 · 운영 배포 · 직원용 사용 가이드" },
];

const SCOPE_IN = [
  "상세 기획 — 입력 화면 설계 · 구글 시트 DB 구조 설계",
  "UI/UX 디자인 — 직원용 직관적 입력 폼 (시안 포함)",
  "프런트엔드 — 수주 · 수입 · 판매완료 · 재고현황 4개 모듈",
  "백엔드 — 입력 검증 · 재고·수주 자동 연산 · 적정재고 판정",
  "Google Sheets API 연동 · 서버 구축 · 배포",
  "통합 테스트 + 직원용 사용 가이드(1장)",
];
const SCOPE_OUT = [
  "ERP · 회계 · 세금계산서 연동 / 결재 · 승인 워크플로",
  "거래처 외부 공유 포털 / 모바일 네이티브 앱(범위는 반응형 웹)",
  "단가 자동 산정 · 가격 추천 알고리즘 (입력·집계까지가 범위)",
  "원본 100시트 데이터 클렌징·과거 이력 일괄 이관 (필요 시 별도 협의)",
  "구글 Workspace 계정·요금 (구축·연동 셋업은 포함)",
];

const ESTIMATE = [
  { k: "상세 기획 · 시트 구조 설계 (M1)", v: "800,000", n: "100시트 분석 → 정규화된 구조 설계" },
  { k: "UI/UX 디자인 — 입력 폼 (M1)", v: "700,000", n: "직원이 헷갈리지 않는 입력 동선" },
  { k: "프런트엔드 — 4개 모듈 (M2~M3)", v: "1,500,000", n: "수주·수입·판매완료·재고현황 + 검증" },
  { k: "백엔드 — 연산 · 연동 (M2~M3)", v: "1,500,000", n: "재고 연산·적정재고 판정·시트 동기화" },
  { k: "인프라 · 배포 · 통합 테스트 (M4)", v: "500,000", n: "서버 구축·구글 API 연동·QA" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <span className="text-sm font-bold tracking-tight">플랜지 수주·재고 관리 시스템</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold text-muted">구축 제안서</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover transition-colors">견적 보기 <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden border-b border-line">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Wishket Proposal · 사내 수주·재고 관리 시스템 신규 구축</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-3xl">
            100여 개 수기 엑셀을 대체하는<br /><span className="gradient-text">수주·재고 관리 웹 시스템</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            흩어진 단가표 엑셀을 폐기하고, 누구나 같은 화면에서 입력하면 <b className="text-ink font-semibold">구글 스프레드시트에 실시간으로 자동 반영</b>되는 하나의 시스템으로.
            ERP 같은 무거운 기능은 배제하고 <b className="text-ink font-semibold">입력은 가볍게 · 계산은 자동으로</b> 구현하는 가벼운 사내 전용 도구를 제안합니다.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "총 기간", v: "30일" },
              { k: "견적", v: "5,000,000원" },
              { k: "데이터", v: "Google Sheets 연동" },
              { k: "핵심", v: "4개 모듈 자동 연산" },
            ].map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-xs text-muted">{s.k}</p>
                <p className="mt-1 text-sm font-bold">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 핵심 기능 */}
      <Section id="automation" eyebrow="Core Features" title="핵심 기능 구현 방안" muted border effect={<GridPattern width={36} height={36} squares={[[2, 2], [9, 1], [12, 4], [6, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-sm text-muted mb-8 max-w-3xl">수주에서 재고까지 이어지는 <b className="text-ink">4개 모듈</b>을, 입력 폼과 자동 연산으로 끊김 없이 연결합니다.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {AUTOMATION.map((f) => (
            <GlowCard key={f.title} customSize glowColor="purple" className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><f.icon className="h-6 w-6" /></span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>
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

      {/* 시트 구성 */}
      <Section id="sheets" eyebrow="Data Structure" title="구글 시트 데이터 구조" effect={<GridPattern width={36} height={36} squares={[[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-sm text-muted mb-8 max-w-3xl">3개 핵심 시트로 정규화합니다. 입력은 웹에서, 결과는 익숙한 구글 시트에서 — <b className="text-ink">가용수량·적정재고 판정은 시스템이 자동 계산</b>해 채웁니다.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {SHEETS.map((r) => (
            <GlowCard key={r.t} customSize glowColor="green" className="w-full">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><r.icon className="h-5 w-5" /></span>
                  <h3 className="text-base font-bold">{r.t}</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {r.points.map((p) => <li key={p} className="flex gap-2.5 text-sm text-muted"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {p}</li>)}
                </ul>
              </div>
            </GlowCard>
          ))}
        </div>
      </Section>

      {/* 기술 스택 + 시안 */}
      <Section id="stack" eyebrow="Stack & Design" title="기술 스택 & 입력 폼 시안" muted border effect={<GridPattern width={36} height={36} squares={[[4, 1], [10, 3], [1, 4], [13, 2]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="grid sm:grid-cols-2 gap-3">
              {STACK.map((s) => (
                <div key={s.k} className="flex items-center gap-3 rounded-[5px] border border-line bg-bg p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><s.icon className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[11px] text-muted">{s.k}</p>
                    <p className="text-sm font-semibold">{s.v}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-muted leading-relaxed">
              클라이언트 선호(파이썬/웹 + 스프레드시트)를 그대로 채택합니다. 구글 시트 연동은 추상화 레이어로 감싸, 추후 DB 전환·기능 확장이 필요해도 입력·연산 로직을 그대로 재사용합니다.
            </p>
          </div>

          {/* 수주 입력 폼 시안 (브라우저 목업) */}
          <Browser label="수주 입력 폼 · 실시간 가용 재고 반영">
            <div className="bg-[#F7F9FC] p-3.5 text-left">
              {/* 헤더 */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-ink">수주 입력</p>
                  <p className="text-[9px] text-muted">2026-06-16</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2 py-0.5 text-[8px] font-semibold text-accent"><FileSpreadsheet className="h-2.5 w-2.5" /> 구글 시트 실시간 반영</span>
              </div>

              {/* 입력 폼 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white p-3 shadow-sm space-y-2.5">
                <div>
                  <p className="text-[8px] font-semibold text-muted">품목 / 규격</p>
                  <div className="mt-1 flex items-center justify-between rounded-[4px] border border-line px-2 py-1.5">
                    <span className="text-[10px] font-semibold text-ink">WN 플랜지 6&quot; · 300#</span>
                    <PackageSearch className="h-3 w-3 text-muted" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-[8px] font-semibold text-muted">수량</p>
                    <div className="mt-1 rounded-[4px] border border-primary/50 px-2 py-1.5 text-[10px] font-bold text-ink">120</div>
                  </div>
                  <div>
                    <p className="text-[8px] font-semibold text-muted">업체 약어</p>
                    <div className="mt-1 rounded-[4px] border border-line px-2 py-1.5 text-[10px] font-bold text-ink">HMD</div>
                  </div>
                </div>
                <button className="mt-1 inline-flex w-full items-center justify-center gap-1.5 rounded-[5px] bg-primary py-1.5 text-[9px] font-semibold text-white"><Check className="h-3 w-3" /> 수주 등록</button>
              </div>

              {/* 실시간 가용 재고 미리보기 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white p-3 shadow-sm">
                <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-accent"><Calculator className="h-2.5 w-2.5" /> 실시간 가용 재고</span>
                <div className="mt-2 grid grid-cols-3 gap-1.5 text-center">
                  <div className="rounded-[4px] bg-[#F7F9FC] py-1.5">
                    <p className="text-[7px] text-muted">현재재고</p><p className="text-[11px] font-extrabold text-ink tabular-nums">80</p>
                  </div>
                  <div className="rounded-[4px] bg-[#F7F9FC] py-1.5">
                    <p className="text-[7px] text-muted">수입진행</p><p className="text-[11px] font-extrabold text-emerald-600 tabular-nums">+200</p>
                  </div>
                  <div className="rounded-[4px] bg-[#F7F9FC] py-1.5">
                    <p className="text-[7px] text-muted">수주(포함)</p><p className="text-[11px] font-extrabold text-ink tabular-nums">−120</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between rounded-[4px] bg-primary/8 px-2 py-1.5">
                  <span className="text-[8px] font-semibold text-muted">가용수량</span>
                  <span className="text-[12px] font-extrabold text-primary tabular-nums">160</span>
                </div>
              </div>

              {/* 적정재고 부족 알림 */}
              <div className="mt-3 rounded-[5px] border border-amber-200 bg-amber-50 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-amber-700"><Bell className="h-2.5 w-2.5" /> 적정재고 미달</span>
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[8px] font-semibold text-amber-800">2건</span>
                </div>
                <p className="mt-1.5 text-[9px] text-amber-800">SO 플랜지 4&quot; · 150# <span className="font-bold">가용 12 / 기준 30</span></p>
              </div>
            </div>
          </Browser>
        </div>
        <p className="mt-6 text-xs text-muted">* 위 화면은 핵심 플로우(수주 입력 · 실시간 가용 재고 · 적정재고 알림)를 보여주는 시안이며, 실제 디자인은 기획 확정 후 4개 모듈 전체 화면으로 제작됩니다.</p>
      </Section>

      {/* 일정 */}
      <Section id="timeline" eyebrow="Timeline" title="개발 일정 & 마일스톤" effect={<GridPattern width={36} height={36} squares={[[3, 2], [8, 4], [12, 1], [5, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-sm text-muted mb-8 max-w-3xl">희망 일정(30일)에 맞춘 4단계. <b className="text-ink">시트 구조 설계를 가장 앞단(M1)에 못박아</b> 후반 데이터 사고를 방지합니다. 각 단계 종료 시 동작하는 결과를 직접 보여드리고 검수합니다.</p>
        <div className="relative border-l border-line ml-3">
          {TIMELINE.map((m, i) => (
            <div key={i} className="relative pl-8 pb-8 last:pb-0">
              <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full bg-primary ring-4 ring-bg" />
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-xs font-bold text-accent tabular-nums">{m.w}</span>
                <span className="text-base font-bold">{m.t}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{m.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 범위 */}
      <Section id="scope" eyebrow="Scope" title="작업 범위 & 제외 사항" muted border effect={<GridPattern width={36} height={36} squares={[[2, 3], [9, 2], [13, 4], [6, 1]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-[5px] border border-line bg-bg p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-accent"><Check className="h-5 w-5" /> 포함 범위</h3>
            <ul className="mt-4 space-y-2.5">
              {SCOPE_IN.map((s) => <li key={s} className="flex gap-2.5 text-sm text-muted"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
            </ul>
          </div>
          <div className="rounded-[5px] border border-line bg-bg p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-muted"><X className="h-5 w-5" /> 제외 (범위 밖)</h3>
            <ul className="mt-4 space-y-2.5">
              {SCOPE_OUT.map((s) => <li key={s} className="flex gap-2.5 text-sm text-muted/80"><X className="h-4 w-4 shrink-0 mt-0.5 text-muted/60" /> {s}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* 견적 */}
      <Section id="estimate" eyebrow="Estimate" title="견적 (범위 기반 산정)" effect={<GridPattern width={36} height={36} squares={[[4, 2], [10, 1], [1, 3], [7, 5]]} className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" />}>
        <p className="text-sm text-muted mb-6 max-w-2xl leading-relaxed">총 <b className="text-ink">5,000,000원 (VAT 별도)</b>. 각 항목은 결과물 기준으로 산정했으며, ‘범위가 흐릿한 초저가 → 추가비용 분쟁’을 막아 양측 모두에 안전합니다.</p>
        <div className="rounded-[5px] border border-line bg-surface overflow-hidden max-w-3xl">
          {ESTIMATE.map((e) => (
            <div key={e.k} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
              <div>
                <p className="text-sm text-ink">{e.k}</p>
                <p className="text-xs text-muted mt-0.5">{e.n}</p>
              </div>
              <span className="text-sm font-bold tabular-nums text-primary shrink-0">{e.v}원</span>
            </div>
          ))}
          <div className="flex items-center justify-between px-6 py-5 bg-soft">
            <span className="text-sm font-bold">최종 금액 <span className="text-xs font-normal text-muted">· 납품 후 2주 무상 안정화 포함</span></span>
            <span className="text-base font-semibold gradient-text tabular-nums">5,000,000원</span>
          </div>
        </div>
        <p className="mt-4 text-xs text-muted max-w-3xl leading-relaxed">
          * 원본 100시트의 과거 데이터 일괄 이관이 필요한 경우, M1 점검 후 별도 항목으로 산정합니다. 구글 Workspace 등 외부 서비스 요금은 실비로 별도입니다. <b className="text-ink">우선순위 조정이 필요하시면</b> 예산에 맞춘 단계적 안도 함께 드립니다.
        </p>
      </Section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted">
          <p>플랜지 수주·재고 관리 웹 시스템 · 신규 구축 제안서</p>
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
          <span className="ml-2 flex-1 rounded-[4px] bg-white px-2 py-1 text-left text-[8px] text-muted truncate">inv.flange-internal.kr/order</span>
        </div>
        {children}
      </div>
      <p className="mt-3 text-xs font-semibold text-muted">{label}</p>
    </div>
  );
}
