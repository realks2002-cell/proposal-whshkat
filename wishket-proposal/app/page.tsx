import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  projects, siteStats, splitTitle, cover, dek, projectTech, resultLabel,
} from "@/lib/projects";
import { WorkGallery } from "@/components/work-gallery";
import { CompanyIntro } from "@/components/company-intro";

export default function Home() {
  const s = siteStats();
  const TOP_ID = "298130"; // 대표작: 건설회사 현장 통합 관리 플랫폼
  const top = projects.find((p) => p.id === TOP_ID) ?? projects[0];
  const side = projects.filter((p) => p.id !== top.id).slice(0, 5);
  const { main: topMain } = splitTitle(top.title);
  const topTech = projectTech(top).slice(0, 4);

  return (
    <div>
      {/* ── 회사소개서 (크림슨 코퍼레이트) ── */}
      <CompanyIntro />

      {/* ── 포트폴리오 (뉴욕타임스 톤) ── */}
      <div className="mx-auto max-w-6xl px-5">
        {/* front page: top story + sidebar */}
        <section className="grid gap-8 border-b-2 border-ink py-12 lg:grid-cols-3">
          <article className="lg:col-span-2 lg:border-r lg:border-line lg:pr-8">
            <p className="kicker mb-4 text-accent">Portfolio · 대표 프로젝트</p>
            <Link href={`/work/${top.id}`} className="group block">
              {cover(top) && (
                <div className="overflow-hidden bg-surface-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cover(top)!}
                    alt={topMain}
                    className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <p className="kicker mt-4 text-accent">대표작 · {top.fields[0]}</p>
              <h2 className="headline mt-2 text-3xl leading-tight decoration-1 underline-offset-2 group-hover:underline md:text-[2.5rem]">
                {topMain}
              </h2>
            </Link>
            <p className="mt-3 text-pretty text-[16.5px] leading-relaxed text-ink">
              {dek(top)}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3">
              <span className="meta text-faint">{top.role}</span>
              <span className="meta text-faint">{top.period}</span>
              <span className="meta text-faint">{topTech.join(" · ")}</span>
              {top.resultUrl && (
                <a
                  href={top.resultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/r ml-auto inline-flex items-center gap-1 font-sans text-[13px] font-semibold text-accent hover:text-accent-hover"
                >
                  결과물 {resultLabel(top.resultUrl)} 보기
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/r:translate-x-0.5 group-hover/r:-translate-y-0.5" />
                </a>
              )}
            </div>
          </article>

          <aside className="space-y-7">
            <div>
              <p className="kicker border-b-2 border-ink pb-1.5">More Stories</p>
              <div className="divide-y divide-line">
                {side.map((p) => {
                  const { main } = splitTitle(p.title);
                  return (
                    <Link key={p.id} href={`/work/${p.id}`} className="group flex gap-3 py-4">
                      {cover(p) && (
                        <div className="h-16 w-20 shrink-0 overflow-hidden bg-surface-2">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={cover(p)!} alt={main} className="h-full w-full object-cover object-top" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="kicker text-accent">{p.fields[0]}</p>
                        <h3 className="headline mt-1 text-[15px] leading-snug text-ink group-hover:underline">{main}</h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </section>

        {/* selected work */}
        <section id="work" className="scroll-mt-4 py-12">
          <div className="mb-7 flex items-baseline justify-between border-b-2 border-ink pb-2">
            <h2 className="headline text-2xl">Selected Work · 프로젝트 실적</h2>
            <span className="meta text-faint">전체 {s.projects}편 · 클릭해 자세히</span>
          </div>
          <WorkGallery />
        </section>
      </div>
    </div>
  );
}
