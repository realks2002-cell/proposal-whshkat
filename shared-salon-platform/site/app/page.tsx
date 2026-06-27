import { ArrowRight, Check, AlertTriangle, Bell, TrendingUp, Server, ShieldCheck, Lightbulb, TrendingDown, BadgeCheck, RefreshCw } from "lucide-react";
import { BackgroundPaths } from "@/components/background-paths";
import { GridPattern } from "@/components/grid-pattern";
import { GlowCard } from "@/components/glow-card";
import { PROPOSAL, icon, type Phone as PhoneData } from "@/lib/content";

const C = PROPOSAL;

// **굵게** → <b class="text-ink font-semibold">. 단순 마크업만 지원.
function Rich({ children }: { children: string }) {
  const parts = children.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <b key={i} className="text-ink font-semibold">{p.slice(2, -2)}</b>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

const GRIDS: number[][][] = [
  [[2, 2], [9, 1], [12, 4], [6, 5]],
  [[3, 1], [7, 3], [11, 2], [5, 5], [13, 4]],
  [[4, 1], [10, 3], [1, 4], [13, 2]],
  [[3, 2], [8, 4], [12, 1], [5, 5]],
  [[2, 3], [9, 2], [13, 4], [6, 1]],
  [[4, 2], [10, 1], [1, 3], [7, 5]],
];
function gridFx(i: number) {
  return (
    <GridPattern
      width={36} height={36}
      squares={GRIDS[i % GRIDS.length] as [number, number][]}
      className="opacity-60 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]"
    />
  );
}

export default function Home() {
  const NavIcon = icon(C.nav.icon);
  return (
    <main className="min-h-screen">
      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><NavIcon className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">{C.nav.brand}</span>
            <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">{C.nav.badge}</span>
          </div>
          <a href="#estimate" className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition-colors">{C.nav.cta} <ArrowRight className="h-3.5 w-3.5" /></a>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden border-b border-line">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>{C.hero.eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            {C.hero.titleLine1}<br /><span className="gradient-text">{C.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-3xl leading-relaxed"><Rich>{C.hero.lead}</Rich></p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {C.hero.stats.map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">{s.k}</p>
                <p className="mt-1 text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 핵심 기능 */}
      {C.features && C.features.cards.length > 0 && (
        <Section id="features" eyebrow={C.features.eyebrow} title={C.features.title} muted border effect={gridFx(0)}>
          <p className="text-base text-muted mb-8 max-w-3xl"><Rich>{C.features.intro}</Rich></p>
          <div className="grid md:grid-cols-2 gap-5">
            {C.features.cards.map((f) => {
              const I = icon(f.icon);
              return (
                <GlowCard key={f.title} customSize glowColor={f.color ?? "purple"} className="w-full">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-primary/15 text-primary"><I className="h-6 w-6" /></span>
                      <div>
                        {f.tag && <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>}
                        <h3 className="text-lg font-bold tracking-tight">{f.title}</h3>
                      </div>
                    </div>
                    {f.points && (
                      <ul className="mt-5 space-y-2.5">
                        {f.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-base text-muted leading-relaxed">
                            <Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </GlowCard>
              );
            })}
          </div>
        </Section>
      )}

      {/* 유지보수 약속 */}
      <Section id="maintenance" eyebrow="After Service" title="납품 후 유지보수 약속" effect={gridFx(1)}>
        <p className="text-base text-muted mb-8 max-w-3xl">납품으로 끝나지 않습니다. 아래 내용을 <b className="text-ink font-semibold">계약서에 명시</b>하고 이행합니다.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: BadgeCheck, color: "blue" as const, s: "품질 보증", t: "납품 후 무한책임 무상 수정", d: "납품 후 발생하는 품질 이슈에 대해서는 별도 비용 없이 무한책임을 지고 수정해 드립니다. (계약서에 보증)" },
            { icon: RefreshCw, color: "green" as const, s: "무료 업그레이드", t: "기능 개선 및 추가 요청 무상 지원", d: "간단한 기능 개선 및 추가는 납품후 2년간 무상으로 지원해 드립니다." },
            { icon: Server, color: "purple" as const, s: "서버 호스팅 무료", t: "서버 호스팅 비용 2년 무료", d: "당사 사용 서버 사용시, 서버 호스팅 비용을 2년간 저희가 부담합니다." },
            { icon: ShieldCheck, color: "blue" as const, s: "유지관리 무료", t: "유지관리 비용 2년 무료", d: "서버 점검, 보안 패치 등 운영 유지관리를 2년간 무료로 제공합니다." },
            { icon: Lightbulb, color: "green" as const, s: "역제안 무료 추가", t: "개발자만 아는 유용하고 편리한 기능을 고객에게 역제안하여 무료 추가", d: "고객이 미처 생각하지 못한 유용한 기능을 개발자 관점에서 먼저 제안하고 무료로 추가합니다." },
            { icon: TrendingDown, color: "purple" as const, s: "고도화 50% 할인", t: "향후 고도화 필요시 가격대비 50% 낮은 비용으로 개발", d: "기능 고도화가 필요할 때 시장 가격 대비 50% 낮은 비용으로 개발합니다." },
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

      {/* 흐름/루프 + 원칙 */}
      {C.loop && (
        <Section id="loop" eyebrow={C.loop.eyebrow} title={C.loop.title} effect={gridFx(1)}>
          <p className="text-base text-muted mb-8 max-w-3xl"><Rich>{C.loop.intro}</Rich></p>
          {C.loop.steps.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {C.loop.steps.map((f) => {
                const I = icon(f.icon);
                return (
                  <GlowCard key={f.k} customSize glowColor={f.color} className="w-full">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><I className="h-5 w-5" /></span>
                        <span className="text-2xl font-extrabold text-primary/30">{f.step}</span>
                      </div>
                      <h3 className="mt-4 text-[18px] font-bold">{f.k}</h3>
                      <p className="mt-2 rounded-[5px] bg-soft px-3 py-2 text-sm font-semibold text-ink">{f.v}</p>
                    </div>
                  </GlowCard>
                );
              })}
            </div>
          )}
          {C.loop.principles.length > 0 && (
            <div className="grid md:grid-cols-3 gap-5">
              {C.loop.principles.map((f) => <PrincipleCard key={f.title} f={f} />)}
            </div>
          )}
        </Section>
      )}

      {/* 기술 스택 + 시안 */}
      {C.stack && (
        <Section id="stack" eyebrow={C.stack.eyebrow} title={C.stack.title} muted border effect={gridFx(2)}>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="grid sm:grid-cols-2 gap-3">
                {C.stack.items.map((s) => {
                  const I = icon(s.icon);
                  return (
                    <div key={s.k} className="flex items-center gap-3 rounded-[5px] border border-line bg-bg p-4">
                      <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><I className="h-5 w-5" /></span>
                      <div>
                        <p className="text-[12px] text-muted">{s.k}</p>
                        <p className="text-base font-semibold">{s.v}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-base text-muted leading-relaxed"><Rich>{C.stack.note}</Rich></p>
            </div>
            {C.stack.phone && <Phone data={C.stack.phone} />}
          </div>
          {C.stack.phoneNote && <p className="mt-6 text-sm text-muted">{C.stack.phoneNote}</p>}
        </Section>
      )}

      {/* 신뢰성 / 안전장치 */}
      {C.reliability && C.reliability.cards.length > 0 && (
        <Section id="reliability" eyebrow={C.reliability.eyebrow} title={C.reliability.title} effect={gridFx(2)}>
          <div className="grid md:grid-cols-3 gap-5">
            {C.reliability.cards.map((f) => <PrincipleCard key={f.title} f={f} />)}
          </div>
        </Section>
      )}

      {/* 일정 */}
      {C.timeline && (
        <Section id="timeline" eyebrow={C.timeline.eyebrow} title={C.timeline.title} muted border effect={gridFx(3)}>
          <p className="text-base text-muted mb-8 max-w-3xl"><Rich>{C.timeline.intro}</Rich></p>
          <div className="relative border-l border-line ml-3">
            {C.timeline.milestones.map((m, i) => (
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
      )}

      {/* 범위 */}
      {C.scope && (
        <Section id="scope" eyebrow={C.scope.eyebrow} title={C.scope.title} effect={gridFx(4)}>
          <div className="rounded-[5px] border border-line bg-surface p-6">
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {C.scope.items.map((s) => <li key={s} className="flex gap-2.5 text-base text-muted"><Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> {s}</li>)}
            </ul>
          </div>
          <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed"><Rich>{C.scope.deliverables}</Rich></p>
        </Section>
      )}

      {/* 견적 */}
      {C.estimate && (
        <Section id="estimate" eyebrow={C.estimate.eyebrow} title={C.estimate.title} muted border effect={gridFx(5)}>
          <p className="text-base text-muted mb-6 max-w-2xl leading-relaxed"><Rich>{C.estimate.intro}</Rich></p>
          <div className="rounded-[5px] border border-line bg-bg overflow-hidden max-w-3xl">
            {C.estimate.rows.map((e) => (
              <div key={e.k} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
                <div>
                  <p className="text-base text-ink">{e.k}</p>
                  <p className="text-sm text-muted mt-0.5">{e.n}</p>
                </div>
                <span className="text-base font-bold tabular-nums text-primary shrink-0">{e.v}원</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-6 py-5 bg-soft">
              <span className="text-base font-bold">최종 금액 <span className="text-sm font-normal text-muted">{C.estimate.totalNote}</span></span>
              <span className="text-[18px] font-semibold gradient-text tabular-nums">{C.estimate.total}</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted max-w-3xl leading-relaxed"><Rich>{C.estimate.note}</Rich></p>
        </Section>
      )}

      {/* 협업 */}
      {C.collaboration && (
        <Section id="collab" eyebrow={C.collaboration.eyebrow} title={C.collaboration.title} effect={gridFx(2)}>
          <p className="text-base text-muted mb-8 max-w-2xl leading-relaxed"><Rich>{C.collaboration.intro}</Rich></p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {C.collaboration.items.map((it) => {
              const I = icon(it.icon);
              return (
                <div key={it.k} className="rounded-[5px] border border-line bg-surface p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><I className="h-5 w-5" /></span>
                  <p className="mt-4 text-base font-bold text-ink">{it.k}</p>
                  <p className="mt-1 text-sm text-muted leading-relaxed">{it.v}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-muted">{C.collaboration.note}</p>
        </Section>
      )}

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <p>{C.footer.left}</p>
          <p>{C.footer.right}</p>
        </div>
      </footer>
    </main>
  );
}

function PrincipleCard({ f }: { f: { icon: string; tag?: string; title: string; desc?: string; color?: "purple" | "blue" | "green" } }) {
  const I = icon(f.icon);
  return (
    <GlowCard customSize glowColor={f.color ?? "purple"} className="w-full">
      <div>
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-accent/15 text-accent"><I className="h-5 w-5" /></span>
          {f.tag && <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{f.tag}</p>}
        </div>
        <h3 className="mt-4 text-[18px] font-bold">{f.title}</h3>
        {f.desc && <p className="mt-2 text-base text-muted leading-relaxed">{f.desc}</p>}
      </div>
    </GlowCard>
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

function Phone({ data }: { data: PhoneData }) {
  const SummaryIcon = icon(data.summaryIcon);
  return (
    <div className="text-center">
      <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[28px] border-[6px] border-[#1A1726] bg-white shadow-2xl">
        <div className="relative flex items-center justify-center bg-[#1A1726] py-2">
          <span className="h-1.5 w-16 rounded-full bg-white/25" />
        </div>
        <div className="bg-[#F5F5F5] p-3.5 text-left">
          {/* 헤더 */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12px] font-bold text-ink">{data.appTitle}</p>
              <p className="text-[10px] text-muted">{data.appSubtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2 py-0.5 text-[8px] font-semibold text-accent"><AlertTriangle className="h-2.5 w-2.5" /> {data.badge}</span>
          </div>

          {/* 요약 카드 */}
          <div className="mt-3 flex items-center gap-2 rounded-[5px] border border-primary/30 bg-primary/5 p-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary/15 text-primary"><SummaryIcon className="h-4 w-4" /></span>
            <div className="flex-1">
              <p className="text-[9px] font-bold text-ink">{data.summaryTitle}</p>
              <p className="text-[8px] text-muted">{data.summarySub}</p>
            </div>
            <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[8px] font-semibold text-primary">{data.summaryTag}</span>
          </div>

          {/* 행 테이블 */}
          <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5 shadow-sm">
            <div className="grid grid-cols-[1fr_auto_auto] gap-x-2 text-[8px]">
              <span className="text-muted">{data.cols[0]}</span>
              <span className="text-right text-muted">{data.cols[1]}</span>
              <span className="text-right text-muted">{data.cols[2]}</span>
              {data.rows.map((r) => (
                <div key={r.n} className="contents">
                  <span className="border-t border-line py-1 text-[10px] font-medium text-ink flex items-center gap-1">
                    {r.flag && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}{r.n}
                  </span>
                  <span className="border-t border-line py-1 text-right text-[10px] text-muted tabular-nums">{r.q}</span>
                  <span className="border-t border-line py-1 text-right text-[10px] font-semibold text-ink tabular-nums">{r.p}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 알림 */}
          {data.alert && (
            <div className="mt-3 rounded-[5px] border border-amber-200 bg-amber-50 p-2.5">
              <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-amber-700"><AlertTriangle className="h-2.5 w-2.5" /> {data.alert.title}</span>
              <p className="mt-1.5 text-[10px] text-amber-800"><Rich>{data.alert.body}</Rich></p>
              <div className="mt-2 flex gap-1.5">
                <span className="flex-1 rounded-[4px] bg-primary py-1 text-center text-[8px] font-semibold text-white">{data.alert.ok}</span>
                <span className="rounded-[4px] border border-amber-300 bg-white px-2 py-1 text-center text-[8px] font-semibold text-amber-700">{data.alert.cancel}</span>
              </div>
            </div>
          )}

          {/* 영향/하이라이트 */}
          {data.impact && (
            <div className="mt-3 rounded-[5px] border border-line bg-white p-2.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-ink"><TrendingUp className="h-2.5 w-2.5 text-accent" /> {data.impact.title}</span>
                <span className="text-[8px] text-muted">{data.impact.right}</span>
              </div>
              <div className="mt-2 space-y-1.5">
                {data.impact.items.map((m) => (
                  <div key={m.n} className="flex items-center justify-between">
                    <span className="text-[10px] font-medium text-ink">{m.n}</span>
                    <span className={m.danger
                      ? "rounded-full bg-red-50 px-1.5 py-0.5 text-[8px] font-semibold text-red-600"
                      : "rounded-full bg-[#F5F5F5] px-1.5 py-0.5 text-[8px] font-semibold text-muted"}>{m.v}</span>
                  </div>
                ))}
              </div>
              {data.impact.footer && (
                <div className="mt-2 flex items-center gap-1 rounded-[4px] bg-red-50 px-2 py-1 text-[8px] font-semibold text-red-600">
                  <Bell className="h-2.5 w-2.5" /> {data.impact.footer}
                </div>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center justify-center bg-white py-2.5">
          <span className="h-1 w-24 rounded-full bg-[#1A1726]/20" />
        </div>
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{data.label}</p>
    </div>
  );
}
