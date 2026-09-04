"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Boxes, ArrowUpRight, Clock, Wallet, X, RotateCcw, Link2, Check } from "lucide-react";
import { GridPattern } from "@/components/grid-pattern";
import { BackgroundPaths } from "@/components/background-paths";
import { PROPOSALS } from "@/lib/proposals";

const HIDDEN_KEY = "hub-hidden-slugs";

export default function Home() {
  const [hidden, setHidden] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HIDDEN_KEY);
      if (raw) setHidden(JSON.parse(raw));
    } catch {}
    setMounted(true);
  }, []);

  const persist = (next: string[]) => {
    setHidden(next);
    try { localStorage.setItem(HIDDEN_KEY, JSON.stringify(next)); } catch {}
  };
  const hide = (slug: string) => persist([...hidden, slug]);
  const restore = (slug: string) => persist(hidden.filter((s) => s !== slug));

  const [copied, setCopied] = useState<string | null>(null);
  const copyLink = (path: string, slug: string) => {
    const url = `${window.location.origin}${path}`;
    navigator.clipboard?.writeText(url);
    setCopied(slug);
    setTimeout(() => setCopied((c) => (c === slug ? null : c)), 1500);
  };

  const visible = PROPOSALS.filter((p) => !hidden.includes(p.slug));
  const hiddenList = PROPOSALS.filter((p) => hidden.includes(p.slug));

  return (
    <main className="min-h-svh bg-bg text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 h-16">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <span className="text-base font-bold tracking-tight">Proposal Hub</span>
          </div>
          <span className="rounded-full border border-line px-3 py-1 text-[12px] font-semibold text-muted tabular-nums">{visible.length}개 제안서</span>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-line">
        <GridPattern width={36} height={36} squares={[[5, 1], [11, 3], [2, 4], [14, 2]]} className="opacity-60 [mask-image:radial-gradient(800px_circle_at_top,white,transparent)]" />
        <BackgroundPaths />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">Proposal Hub</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            제안서 모음 ·<br /><span className="gradient-text">한 곳에서 확인하세요</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed">
            각 카드를 열면 해당 제안서로 이동합니다. 카드의 <b className="text-ink font-semibold">×</b> 버튼으로 지난 제안서를 목록에서 숨길 수 있습니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {visible.map((p) => (
            <div key={p.slug} className="group relative">
              <div className="absolute right-3 top-3 z-20 flex gap-1.5 opacity-0 transition-all group-hover:opacity-100">
                <button
                  onClick={() => copyLink(`/${p.slug}-${p.token}`, p.slug)}
                  aria-label="고객 링크 복사"
                  title="고객 링크 복사"
                  className={`grid h-7 w-7 place-items-center rounded-[5px] border bg-bg transition-all ${copied === p.slug ? "border-primary/50 text-primary" : "border-line text-muted hover:border-primary/50 hover:text-primary"}`}
                >
                  {copied === p.slug ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => hide(p.slug)}
                  aria-label="목록에서 숨기기"
                  title="목록에서 숨기기"
                  className="grid h-7 w-7 place-items-center rounded-[5px] border border-line bg-bg text-muted transition-all hover:border-destructive/50 hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <Link
                href={`/${p.slug}-${p.token}`}
                className="flex h-full flex-col rounded-[5px] border border-line bg-soft/40 p-6 transition-all hover:border-primary/40 hover:bg-soft/70 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-line bg-bg px-2.5 py-1 text-[11px] font-semibold text-muted">{p.category}</span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-accent" />
                </div>
                <h2 className="mt-4 text-xl font-bold tracking-tight leading-snug">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted leading-relaxed">{p.tagline}</p>
                <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-sm">
                  <span className="flex items-center gap-1.5 font-semibold text-ink"><Wallet className="h-4 w-4 text-accent" /> {p.amount}</span>
                  <span className="flex items-center gap-1.5 text-muted"><Clock className="h-4 w-4" /> {p.period}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {mounted && visible.length === 0 && (
          <p className="py-10 text-center text-muted">표시할 제안서가 없습니다. 아래에서 복원하세요.</p>
        )}

        {mounted && hiddenList.length > 0 && (
          <div className="mt-12 border-t border-line pt-8">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">숨긴 제안서 · {hiddenList.length}개</p>
            <div className="flex flex-wrap gap-2">
              {hiddenList.map((p) => (
                <div key={p.slug} className="flex items-center gap-2 rounded-[5px] border border-line bg-soft/40 px-3 py-2 text-sm">
                  <span className="text-muted">{p.title}</span>
                  <button
                    onClick={() => restore(p.slug)}
                    className="flex items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[12px] font-semibold text-primary hover:bg-soft"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> 복원
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 text-[13px] text-muted">
          위시켓 프로젝트 제안서 모음 · Proposal Hub
        </div>
      </footer>
    </main>
  );
}
