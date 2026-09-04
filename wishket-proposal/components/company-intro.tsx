import {
  Globe, Smartphone, ShoppingCart, Sparkles, Workflow, MapPin, ScanText,
  CalendarCheck, Users, Palette, Server, CheckCircle2,
} from "lucide-react";
import { projects, siteStats, splitTitle } from "@/lib/projects";
import { GridPattern } from "@/components/grid-pattern";
import { BackgroundPaths } from "@/components/background-paths";

const C = "#A0224A";       // crimson
const INK = "#26262E";     // charcoal

const OVERVIEW: [string, string][] = [
  ["사업영역", "웹 · 앱 · 커머스 · AI · 업무자동화 소프트웨어 개발"],
  ["전문분야", "기획 · 디자인 · 개발 · 배포 풀스택 수행"],
  ["활동기간", "2021 – 2026"],
  ["수행실적", "다양한 산업군 대상 프로젝트 22건"],
];

const HISTORY: [string, string][] = [
  ["2021", "웹 · 앱 개발 프로젝트 수행 시작"],
  ["2022", "커머스 · 매칭 플랫폼으로 영역 확대"],
  ["2023", "GPT · Claude 기반 AI 도입 프로젝트 착수"],
  ["2024", "GPS · OCR 등 기술 스택 확장"],
  ["2025", "개발 조직 개편 및 프로세스 정비"],
  ["2026", "다양한 산업군 대상 프로젝트 22건 수행"],
];

const VALUES = [
  { t: "직접 개발 · 운영", d: "만들어만 주지 않습니다. 직접 운영해 본 관점으로 조언합니다." },
  { t: "풀스택 한 팀", d: "기획 · 디자인 · 개발 · CS를 한 팀 안에서 끝까지." },
  { t: "주도적 실행", d: "요구사항이 모호해도 먼저 정리하고 다음 할 일을 제안합니다." },
];

const SERVICES = [
  { icon: Globe, t: "홈페이지 제작", d: "브랜드 · 기업 · 랜딩 사이트를 반응형으로." },
  { icon: Smartphone, t: "앱 개발", d: "iOS · 안드로이드 앱을 빠르게 설계 · 출시." },
  { icon: ShoppingCart, t: "쇼핑몰 · 커머스", d: "주문 · 결제 · 정산까지 갖춘 판매 플랫폼." },
  { icon: Sparkles, t: "AI 도입 (GPT · Claude)", d: "문서분석 · 자동응답 · 업무 보조 AI." },
  { icon: Workflow, t: "업무 · 엑셀 자동화", d: "반복 사무 작업을 자동화해 시간을 절감." },
  { icon: MapPin, t: "GPS 위치추적", d: "실시간 위치 · 출퇴근 · 배차 플랫폼." },
  { icon: ScanText, t: "OCR 문자인식", d: "영수증 · 명세서를 이미지에서 데이터화." },
  { icon: CalendarCheck, t: "예약 · 매칭 플랫폼", d: "예약 · 스케줄 · 양면 매칭 O2O." },
];

const TEAM = [
  { icon: Users, name: "이강석 팀장", t: "기획 · 풀스택 리드", d: "요구사항 정의 · 아키텍처 설계 · 핵심 개발" },
  { icon: Palette, name: "이윤주 엔지니어", t: "프론트엔드 · 디자인", d: "디자인 시스템 · 반응형 UI · 사용성" },
  { icon: Server, name: "이혁 엔지니어", t: "백엔드 · AI · 인프라", d: "DB · API · AI 적용 · 배포 · 운영" },
];

function SectionHead({ tag, title, en }: { tag: string; title: string; en: string }) {
  return (
    <div className="flex items-end gap-3 border-b-2 pb-3" style={{ borderColor: INK }}>
      <span className="px-2.5 py-1 font-sans text-[13px] font-extrabold text-white" style={{ background: C }}>{tag}</span>
      <h2 className="font-sans text-xl font-black tracking-tight md:text-2xl" style={{ color: INK }}>{title}</h2>
      <span className="ml-auto hidden font-sans text-[11px] font-bold uppercase tracking-[0.2em] sm:block" style={{ color: C }}>{en}</span>
    </div>
  );
}

export function CompanyIntro() {
  const s = siteStats();
  const industries = Array.from(new Set(projects.flatMap((p) => p.fields))).slice(0, 18);
  const titles = projects.map((p) => splitTitle(p.title).main);

  return (
    <div className="font-sans">
      {/* ── COVER ── */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-bg">
        {/* 제안서 히어로 효과 — 그리드 + 흐르는 라인 (모노) */}
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-[63px] md:py-[88px]">
          {/* 카피 — 히어로 전체 폭 기준 중앙 */}
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium text-muted">
              <Sparkles className="h-4 w-4 text-accent" />
              위시켓 부스트 파트너 · {s.projects}개 프로젝트 출시
            </span>
            <h1 className="mt-5 text-[36px] font-extrabold leading-[1.1] tracking-tight md:text-[54px]" style={{ color: "#000" }}>
              대표님의 아이디어를<br />현실로 만드는 개발 파트너
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-muted">
              단순 자동화부터 복잡한 설계까지 — 기획 · 디자인 · 개발 · 배포를 한 팀이 끝까지 책임집니다.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-5 border-t border-line pt-6">
              {[
                { icon: CheckCircle2, t: "직접 개발 · 운영", d: "기획부터 CS까지 한 팀" },
                { icon: Workflow, t: `${s.projects}개 프로젝트`, d: "다양한 산업군 출시" },
                { icon: Server, t: "2년 유지관리", d: "납품 후에도 책임" },
              ].map((f) => (
                <div key={f.t} className="flex items-start justify-center gap-2.5 text-left">
                  <f.icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: C }} />
                  <div className="leading-tight">
                    <p className="text-[13.5px] font-bold" style={{ color: INK }}>{f.t}</p>
                    <p className="mt-0.5 text-[12px] text-faint">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 라이브 티커 (섹션 맨 아래, 하단 경계선 바로 위) ── */}
        <div className="relative z-10 overflow-hidden border-t border-line bg-white">
          <div className="mx-auto flex h-9 max-w-6xl items-center gap-3 px-5">
            <span className="kicker flex shrink-0 items-center gap-1.5 text-ink">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
              </span>
              Available
            </span>
            <div className="relative flex-1 overflow-hidden">
              <div className="ticker-track meta text-ink">
                {[...titles, ...titles].map((t, i) => (
                  <span key={i} className="mx-3 inline-flex items-center gap-3">
                    {t}
                    <span className="text-accent">◆</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 회사개요 ── */}
      <section id="about" className="scroll-mt-4 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead tag="01" title="회사 개요" en="Company Overview" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.25fr]">
            <p className="text-[16px] leading-relaxed" style={{ color: "#4A4A52" }}>
              웹 · 모바일 · AI · 자동화 프로젝트를 <b style={{ color: INK }}>기획부터 배포 · 운영까지</b> 직접 수행하는
              소프트웨어 개발 조직입니다. 직접 만들고 운영해 본 경험을 바탕으로,
              다양한 산업군의 고객사와 함께 아이디어를 실제로 작동하는 제품으로 완성해 왔습니다.
            </p>
            <div className="border" style={{ borderColor: "#E3E1E3" }}>
              {OVERVIEW.map(([k, v], i) => (
                <div key={k} className="grid grid-cols-[110px_1fr] text-[14px]" style={{ borderTop: i ? "1px solid #E3E1E3" : "none" }}>
                  <div className="px-4 py-3 font-bold text-white" style={{ background: INK }}>{k}</div>
                  <div className="px-4 py-3" style={{ color: "#3A3A44" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 연혁 ── */}
      <section className="py-16" style={{ background: "#F6F5F6" }}>
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead tag="02" title="연혁" en="History" />
          <div className="mt-9 space-y-0">
            {HISTORY.map(([y, t], i) => (
              <div key={y} className="grid grid-cols-[70px_1fr] gap-5 md:grid-cols-[110px_1fr]">
                <div className="text-right text-xl font-black md:text-2xl" style={{ color: C }}>{y}</div>
                <div className="relative pb-8 pl-6" style={{ borderLeft: `2px solid ${i === HISTORY.length - 1 ? "transparent" : "#D8D5D8"}` }}>
                  <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ring-4" style={{ background: C, boxShadow: `0 0 0 4px #F6F5F6` }} />
                  <p className="text-[15px] font-medium" style={{ color: INK }}>{t}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 비전 ── */}
      <section className="border-y border-line bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C }}>Vision</span>
          <h2 className="mt-3 max-w-3xl text-[1.7rem] font-black leading-snug md:text-4xl" style={{ color: INK }}>
            “어떤 아이디어든 가능합니다. 포기하지 마세요.”
          </h2>
          <p className="mt-4 text-[15px] text-muted">Business Start, Never Stop — 시작한 일은 끝까지 함께합니다.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.t} className="border p-6" style={{ borderColor: "#E3E1E3" }}>
                <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} style={{ color: C }} />
                <h3 className="mt-3 text-[16px] font-bold" style={{ color: INK }}>{v.t}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 사업소개 ── */}
      <section id="services" className="scroll-mt-4 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead tag="04" title="사업 소개" en="Business" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((sv) => {
              const Icon = sv.icon;
              return (
                <div key={sv.t} className="border p-5 transition-colors hover:border-transparent" style={{ borderColor: "#E3E1E3" }}>
                  <Icon className="h-6 w-6" strokeWidth={1.6} style={{ color: INK }} />
                  <h3 className="mt-4 text-[15px] font-bold" style={{ color: INK }}>{sv.t}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "#5A5A62" }}>{sv.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 05 조직도 (모바일에서는 숨김, md↑에서만 노출) ── */}
      <section id="team" className="hidden scroll-mt-4 py-16 md:block" style={{ background: "#F6F5F6" }}>
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead tag="05" title="조직도" en="Organization" />
          <p className="mt-6 text-[15px]" style={{ color: "#5A5A62" }}>
            소수 정예 <b style={{ color: INK }}>3인 개발 조직</b> — 전달 단계가 짧아 결정이 빠르고, 담당자가 기획부터 배포까지 함께합니다.
          </p>
          <div className="mt-9 flex flex-col items-center">
            <div className="px-8 py-3 text-center text-[15px] font-black text-white" style={{ background: INK }}>Product Team</div>
            <div className="h-6 w-0.5" style={{ background: "#C9C6C9" }} />
            <div className="grid w-full gap-5 sm:grid-cols-3">
              {TEAM.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.name} className="border-t-4 bg-white p-6 text-center" style={{ borderColor: C }}>
                    <Icon className="mx-auto h-6 w-6" strokeWidth={1.6} style={{ color: INK }} />
                    <h3 className="mt-3 text-[14.5px] font-bold" style={{ color: INK }}>{m.t}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed" style={{ color: "#5A5A62" }}>{m.d}</p>
                    <p className="mt-4 border-t pt-3 text-[15px] font-black" style={{ color: INK, borderColor: "#E3E1E3" }}>{m.name}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 고객사·분야 ── */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead tag="06" title="함께한 산업 분야" en="Clients & Fields" />
          <p className="mt-6 text-[15px]" style={{ color: "#5A5A62" }}>
            제조 · 교육 · 유통 · 의료 등 <b style={{ color: INK }}>{s.projects}개 프로젝트 · {s.fields}개 분야</b>의 고객과 함께했습니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {industries.map((f) => (
              <span key={f} className="border px-3.5 py-1.5 text-[13px] font-semibold" style={{ borderColor: "#E3E1E3", color: INK }}>{f}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
