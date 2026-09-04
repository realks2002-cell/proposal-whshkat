import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  projects, splitTitle, projectTech, resultLabel,
} from "@/lib/projects";
import { Suspense } from "react";
import { ProjectContent } from "@/components/project-content";
import { EditableContent } from "@/components/editable-content";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const idx = projects.findIndex((p) => p.id === id);
  if (idx < 0) notFound();
  const p = projects[idx];
  const { main, sub } = splitTitle(p.title);
  const tech = projectTech(p);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/#work" className="meta inline-flex items-center gap-1.5 text-faint transition-colors hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> 전체 작업
      </Link>

      {/* article header */}
      <header className="mt-6 border-b border-line pb-6">
        <p className="kicker text-accent">{p.fields.join(" · ")}</p>
        <h1 className="headline mt-3 text-balance text-3xl leading-[1.1] md:text-[2.7rem]">
          {main}
        </h1>
        {sub && (
          <p className="mt-3 text-pretty text-[18px] leading-relaxed text-muted">{sub}</p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
          <span className="meta text-faint">
            <span className="font-semibold text-ink">역할</span> {p.role || "—"}
          </span>
          <span className="meta text-faint">
            <span className="font-semibold text-ink">기간</span> {p.period.replace(/\s*~\s*/, " – ")}
          </span>
          {p.client && (
            <span className="meta text-faint">
              <span className="font-semibold text-ink">고객사</span> {p.client}
            </span>
          )}
          {p.resultUrl && (
            <a
              href={p.resultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group ml-auto inline-flex items-center gap-1.5 border border-ink bg-ink px-4 py-2 font-sans text-[13px] font-semibold text-bg transition-colors hover:bg-accent hover:border-accent"
            >
              결과물 {resultLabel(p.resultUrl)} 보기
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </header>

      {/* lead: 위시켓 대표 썸네일 */}
      {p.thumbnail && (
        <figure className="mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.thumbnail} alt={main} className="aspect-[16/9] w-full border border-line object-cover object-top" />
        </figure>
      )}

      {/* body: 본문 + 이미지(위시켓 순서대로 마커 인라인) · 관리자 편집(?edit) */}
      {p.content && (
        <div className="mt-10">
          <Suspense fallback={<ProjectContent content={p.content} images={p.images} />}>
            <EditableContent id={p.id} content={p.content} images={p.images} />
          </Suspense>
        </div>
      )}

      {/* tech line */}
      <div className="mt-12 border-t border-line pt-5">
        <span className="kicker text-faint">Stack&nbsp;&nbsp;</span>
        <span className="font-sans text-[14px] text-muted">{tech.join(" · ")}</span>
      </div>

      {/* prev / next */}
      <nav className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
        <Link href={`/work/${prev.id}`} className="group bg-bg p-5">
          <span className="meta inline-flex items-center gap-1.5 text-faint">
            <ArrowLeft className="h-3.5 w-3.5" /> 이전 기사
          </span>
          <p className="headline mt-1.5 text-[16px] leading-snug text-ink group-hover:underline">
            {splitTitle(prev.title).main}
          </p>
        </Link>
        <Link href={`/work/${next.id}`} className="group bg-bg p-5 sm:text-right">
          <span className="meta inline-flex items-center gap-1.5 text-faint sm:w-full sm:justify-end">
            다음 기사 <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <p className="headline mt-1.5 text-[16px] leading-snug text-ink group-hover:underline">
            {splitTitle(next.title).main}
          </p>
        </Link>
      </nav>
    </article>
  );
}
