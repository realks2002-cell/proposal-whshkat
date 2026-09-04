import Link from "next/link";
import { type Project, splitTitle, projectTech, cover, dek } from "@/lib/projects";

export function ProjectCard({ p, priority }: { p: Project; priority?: boolean }) {
  const { main } = splitTitle(p.title);
  const tech = projectTech(p).slice(0, 3);
  const img = cover(p);
  const year = (p.period.match(/(\d{4})/) || [])[1] || "";

  return (
    <Link href={`/work/${p.id}`} className="group flex flex-col">
      {img && (
        <div className="mb-3 overflow-hidden bg-surface-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img}
            alt={main}
            loading={priority ? "eager" : "lazy"}
            className="aspect-[16/10] w-full object-cover object-top transition-all duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <p className="kicker text-accent">{p.fields[0] ?? p.platforms[0]}</p>

      <h3 className="headline mt-1.5 text-xl leading-tight text-ink decoration-1 underline-offset-2 group-hover:underline">
        {main}
      </h3>

      <p className="mt-2 line-clamp-3 text-[14.5px] leading-snug text-muted">{dek(p)}</p>

      <p className="meta mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 text-faint">
        {tech.map((t, i) => (
          <span key={t} className="inline-flex items-center gap-2">
            {i > 0 && <span className="text-line-strong/40">·</span>}
            {t}
          </span>
        ))}
        {year && <span className="ml-auto text-faint">{year}</span>}
      </p>
    </Link>
  );
}
