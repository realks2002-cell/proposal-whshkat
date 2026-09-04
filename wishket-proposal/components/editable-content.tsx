"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Pencil, Save, RotateCcw, Download, Check } from "lucide-react";
import { projects, type Shot } from "@/lib/projects";
import { ProjectContent } from "./project-content";

const keyOf = (id: string) => `pf-content-${id}`;

export function EditableContent({ id, content, images = [] }: { id: string; content: string; images?: Shot[] }) {
  const params = useSearchParams();
  const editMode = params.has("edit");

  const [text, setText] = useState(content);
  const [hydrated, setHydrated] = useState(false);
  const [status, setStatus] = useState("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const s = localStorage.getItem(keyOf(id));
    if (s !== null) setText(s);
    setHydrated(true);
  }, [id]);

  const flash = (m: string) => {
    setStatus(m);
    setTimeout(() => setStatus(""), 1800);
  };

  const save = useCallback(() => {
    localStorage.setItem(keyOf(id), text);
    setDirty(false);
    flash("저장됨 — 이 브라우저에 반영됩니다");
  }, [id, text]);

  const reset = useCallback(() => {
    if (!confirm("이 프로젝트 본문을 원본으로 되돌릴까요? (저장된 수정본 삭제)")) return;
    localStorage.removeItem(keyOf(id));
    setText(content);
    setDirty(false);
    flash("원본으로 복원했습니다");
  }, [id, content]);

  const exportAll = useCallback(() => {
    const out: Record<string, string> = {};
    projects.forEach((p) => {
      const s = localStorage.getItem(keyOf(p.id));
      out[p.id] = s ?? p.content;
    });
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "portfolio-content.json";
    a.click();
    URL.revokeObjectURL(a.href);
    flash("portfolio-content.json 내려받음 — 재배포 시 반영");
  }, []);

  // ── 보기 모드 ──
  if (!editMode) {
    return (
      <>
        <ProjectContent content={hydrated ? text : content} images={images} />
        <Link
          href={`/work/${id}?edit`}
          className="mt-6 inline-flex items-center gap-1.5 font-sans text-[12px] text-faint transition-colors hover:text-accent"
        >
          <Pencil className="h-3 w-3" /> 관리자 편집
        </Link>
      </>
    );
  }

  // ── 편집 모드 ──
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2 border border-accent/40 bg-accent/[0.06] px-4 py-3">
        <span className="kicker flex items-center gap-1.5 text-accent">
          <Pencil className="h-3.5 w-3.5" /> 관리자 편집 모드
        </span>
        <span className="meta text-faint">localStorage 저장 · 내보낸 JSON으로 재배포 반영</span>
        <div className="ml-auto flex gap-2">
          <button
            onClick={save}
            className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3 py-1.5 font-sans text-[12.5px] font-semibold text-bg transition-colors hover:bg-accent hover:border-accent"
          >
            <Save className="h-3.5 w-3.5" /> 저장
          </button>
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 border border-line bg-bg px-3 py-1.5 font-sans text-[12.5px] font-medium text-ink transition-colors hover:border-line-strong"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 원본
          </button>
          <button
            onClick={exportAll}
            className="inline-flex items-center gap-1.5 border border-line bg-bg px-3 py-1.5 font-sans text-[12.5px] font-medium text-ink transition-colors hover:border-line-strong"
          >
            <Download className="h-3.5 w-3.5" /> JSON 내보내기
          </button>
        </div>
        {status && (
          <span className="flex w-full items-center gap-1.5 font-sans text-[12px] text-accent">
            <Check className="h-3.5 w-3.5" /> {status}
          </span>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <p className="kicker mb-2 text-faint">본문 (한 줄 = 한 단락 · 섹션은 ■, 항목은 1. / - )</p>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setDirty(true);
            }}
            spellCheck={false}
            className="min-h-[460px] w-full resize-y border border-line bg-surface-2 p-4 font-sans text-[13px] leading-relaxed text-ink outline-none focus:border-accent"
          />
        </div>
        <div>
          <p className="kicker mb-2 text-faint">미리보기 {dirty && <span className="text-accent">· 저장 전</span>}</p>
          <div className="border border-line p-4">
            <ProjectContent content={text} images={images} />
          </div>
        </div>
      </div>

      <Link
        href={`/work/${id}`}
        className="mt-4 inline-flex font-sans text-[12px] text-faint transition-colors hover:text-ink"
      >
        ← 편집 종료 (보기로)
      </Link>
    </div>
  );
}
