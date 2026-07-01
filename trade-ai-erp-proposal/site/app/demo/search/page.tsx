"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Sparkles, FileText, ClipboardList, Ship, AlertOctagon, Mails } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { naturalSearch, type SearchHit } from "@/lib/demo/ai";
import { Card, PageHeader, StatusPill, Btn, EmptyState } from "@/components/demo/ui";

const SAMPLES = [
  "일본 거래처 미회신 메일",
  "납기 임박 발주",
  "미국 거래처 선적 현황",
  "수주확정 견적",
  "상해 클레임",
];

const KIND_ICON: Record<SearchHit["kind"], React.ReactNode> = {
  quote: <FileText className="h-3.5 w-3.5" />, order: <ClipboardList className="h-3.5 w-3.5" />,
  shipment: <Ship className="h-3.5 w-3.5" />, claim: <AlertOctagon className="h-3.5 w-3.5" />,
  project: <Sparkles className="h-3.5 w-3.5" />, mail: <Mails className="h-3.5 w-3.5" />,
};
const KIND_LABEL: Record<SearchHit["kind"], string> = {
  quote: "견적", order: "발주", shipment: "선적", claim: "클레임", project: "프로젝트", mail: "메일",
};

function SearchInner() {
  const { state } = useDemo();
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("q") ?? "";
  const [q, setQ] = useState(initial);
  const [active, setActive] = useState(initial);

  useEffect(() => { setActive(initial); setQ(initial); }, [initial]);

  const result = active.trim() ? naturalSearch(state, active) : null;

  function run(query: string) {
    setQ(query); setActive(query);
    router.replace(`/demo/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <div className="space-y-5">
      <PageHeader title="자연어 ERP 검색" desc="자연어로 견적·발주·선적·클레임·메일을 한 번에 검색합니다." />

      <Card>
        <form
          onSubmit={(e) => { e.preventDefault(); run(q); }}
          className="flex items-center gap-2 p-3"
        >
          <div className="flex flex-1 items-center gap-2 rounded-[2px] border border-[#E2E2E2] bg-white px-3 focus-within:ring-2 focus-within:ring-[#326891]">
            <Search className="h-4 w-4 text-[#9CA3AF]" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)} autoFocus
              placeholder="예: 일본 거래처 미회신 메일, 납기 임박 발주, 미국 선적 현황"
              className="h-10 flex-1 bg-transparent text-[13px] outline-none placeholder:text-[#9CA3AF]"
            />
          </div>
          <Btn type="submit"><Sparkles className="h-3.5 w-3.5" /> 검색</Btn>
        </form>
        <div className="flex flex-wrap gap-1.5 border-t border-[#E2E2E2] px-3 py-2.5">
          <span className="text-[11px] text-[#9CA3AF]">예시:</span>
          {SAMPLES.map((s) => (
            <button key={s} onClick={() => run(s)} className="rounded-[2px] border border-[#E2E2E2] px-2 py-0.5 text-[11px] text-[#4B5563] hover:bg-[#F7F7F5]">{s}</button>
          ))}
        </div>
      </Card>

      {result && (
        <>
          <div className="flex items-start gap-2 rounded-[2px] border border-[#326891]/30 bg-[#326891]/5 px-4 py-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#326891]" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#326891]">AI 해석</div>
              <p className="text-[13px] text-[#121212]">{result.interpretation}</p>
            </div>
          </div>

          {result.hits.length === 0 ? (
            <EmptyState title="결과가 없습니다" desc="다른 표현으로 검색해 보세요." />
          ) : (
            <div className="space-y-2">
              {result.hits.map((h, i) => (
                <Link key={i} href={h.href}>
                  <Card className="transition-colors hover:border-[#326891]/50">
                    <div className="flex items-center gap-3 p-3.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-[#326891]/10 text-[#326891]">{KIND_ICON[h.kind]}</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <StatusPill tone="neutral">{KIND_LABEL[h.kind]}</StatusPill>
                          <span className="truncate text-[13px] font-semibold text-[#121212]">{h.title}</span>
                        </div>
                        <div className="mt-0.5 truncate text-[12px] text-[#6B7280]">{h.subtitle}</div>
                      </div>
                      <span className="shrink-0 text-[11px] text-[#9CA3AF]">{h.meta}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-[13px] text-[#9CA3AF]">로딩…</div>}>
      <SearchInner />
    </Suspense>
  );
}
