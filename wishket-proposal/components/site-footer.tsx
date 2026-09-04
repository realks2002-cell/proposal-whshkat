import Link from "next/link";
import { siteStats } from "@/lib/projects";

export function SiteFooter() {
  const s = siteStats();
  return (
    <footer id="contact" className="mt-6 border-t-2 border-ink bg-surface-2">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="border-b border-line pb-8 text-center">
          <Link href="/" className="headline text-4xl text-ink">Portfolio</Link>
          <p className="meta mt-2.5 text-muted">
            기획 · 디자인 · 개발 · 배포 — Full-stack Product Builder
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-faint">
            © {s.yearTo} · {s.projects} stories · {s.yearFrom}–{s.yearTo}
          </p>
          <p className="meta text-faint">Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
