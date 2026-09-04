"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { RotateCcw, MapPin, Upload, Info } from "lucide-react";
import { DemoTopBar } from "./DemoTopBar";
import { SEED, GRADES, CATEGORIES, REGIONS, gradeMeta, BASE, type Grade, type Category, type Point } from "./data";
import { loadUploaded, clearUploaded } from "./storage";

const MapCanvas = dynamic(() => import("./MapCanvas"), {
  ssr: false,
  loading: () => <div className="grid h-full w-full place-items-center bg-soft text-sm text-muted">지도 불러오는 중…</div>,
});

export default function DemoMapPage() {
  const [uploaded, setUploaded] = useState<Point[]>([]);
  const [grades, setGrades] = useState<Set<Grade>>(new Set([1, 2, 3, 4, 5]));
  const [cats, setCats] = useState<Set<Category>>(new Set(CATEGORIES));
  const [region, setRegion] = useState<string>("전체");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    setUploaded(loadUploaded());
  }, []);

  const all = useMemo(() => [...SEED, ...uploaded], [uploaded]);
  const filtered = useMemo(
    () => all.filter((p) => grades.has(p.grade) && cats.has(p.category) && (region === "전체" || p.region === region)),
    [all, grades, cats, region]
  );

  const toggleGrade = (g: Grade) => {
    const next = new Set(grades);
    next.has(g) ? next.delete(g) : next.add(g);
    setGrades(next);
  };
  const toggleCat = (c: Category) => {
    const next = new Set(cats);
    next.has(c) ? next.delete(c) : next.add(c);
    setCats(next);
  };
  const resetUploaded = () => {
    if (!window.confirm("업로드한 데이터를 지우고 기본 데이터만 표시합니다. 계속할까요?")) return;
    clearUploaded();
    setUploaded([]);
  };

  return (
    <div className="flex h-svh flex-col bg-bg">
      <DemoTopBar active="map" />

      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* 필터/목록 패널 */}
        <aside className="flex w-full shrink-0 flex-col border-b border-line bg-bg lg:w-[320px] lg:border-b-0 lg:border-r">
          <div className="border-b border-line p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-ink">필터</p>
              <span className="rounded-full bg-soft px-2 py-0.5 text-[11px] font-semibold text-primary tabular-nums">
                {filtered.length}개 표시
              </span>
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">평가 등급</p>
            <div className="mt-2 space-y-1">
              {GRADES.map((g) => (
                <button
                  key={g.g}
                  onClick={() => toggleGrade(g.g)}
                  className={`flex w-full items-center gap-2 rounded-[5px] border px-2.5 py-1.5 text-[13px] transition-colors ${
                    grades.has(g.g) ? "border-line bg-surface text-ink" : "border-transparent bg-transparent text-muted opacity-50"
                  }`}
                >
                  <span className="grid h-4 w-4 place-items-center rounded-[4px] border" style={{ borderColor: g.color }}>
                    {grades.has(g.g) && <span className="h-2 w-2 rounded-[2px]" style={{ background: g.color }} />}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: g.color }} />
                  {g.label}
                </button>
              ))}
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">분류</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => toggleCat(c)}
                  className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                    cats.has(c) ? "bg-primary text-white" : "border border-line text-muted"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">지역</p>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="mt-2 w-full rounded-[5px] border border-line bg-surface px-2.5 py-2 text-[13px] text-ink outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="전체">전체 지역</option>
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

            {uploaded.length > 0 && (
              <button
                onClick={resetUploaded}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-[5px] border border-line px-2.5 py-1.5 text-[12px] text-muted hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" /> 업로드 {uploaded.length}건 초기화
              </button>
            )}
          </div>

          {/* 목록 */}
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="p-4 text-center text-[13px] text-muted">조건에 맞는 장소가 없습니다.</p>
            ) : (
              filtered.map((p) => {
                const m = gradeMeta(p.grade);
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    className={`flex w-full items-start gap-2.5 rounded-[5px] px-2.5 py-2 text-left transition-colors hover:bg-soft ${
                      selectedId === p.id ? "bg-soft" : ""
                    }`}
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: m.color }} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-semibold text-ink">{p.name}</span>
                        {p.uploaded && <span className="rounded-full bg-primary/10 px-1.5 text-[9px] font-bold text-primary">NEW</span>}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted">
                        {p.region} · {p.category}
                        <span className="rounded-full px-1.5 text-[9px] font-semibold text-white" style={{ background: m.color }}>{m.label}</span>
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* 지도 */}
        <div className="relative min-h-[320px] flex-1">
          <MapCanvas points={filtered} selectedId={selectedId} onSelect={(p) => setSelectedId(p.id)} />

          {/* 범례 */}
          <div className="pointer-events-none absolute bottom-4 left-4 z-[500] rounded-[6px] border border-line bg-white/95 p-2.5 shadow-md backdrop-blur-sm">
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">평가 등급</p>
            <div className="space-y-0.5">
              {GRADES.map((g) => (
                <div key={g.g} className="flex items-center gap-1.5 text-[11px] text-ink">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: g.color }} /> {g.label}
                </div>
              ))}
            </div>
          </div>

          {/* 안내 배지 */}
          <div className="absolute right-4 top-4 z-[500] flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-3 py-1.5 text-[11px] text-muted shadow-sm backdrop-blur-sm">
            <Info className="h-3.5 w-3.5 text-primary" />
            데모 지도(OSM). 실제 구축은 <b className="mx-0.5 text-ink">카카오맵</b>으로 동일 UX
          </div>
        </div>
      </div>

      {/* 하단 CTA (모바일 접근성) */}
      <Link
        href={`${BASE}/demo/admin`}
        className="fixed bottom-4 right-4 z-[600] flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg lg:hidden"
      >
        <Upload className="h-4 w-4" /> 데이터 업로드
      </Link>
    </div>
  );
}
