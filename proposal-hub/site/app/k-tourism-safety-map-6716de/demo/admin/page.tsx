"use client";

import { useState } from "react";
import Link from "next/link";
import * as XLSX from "xlsx";
import { Upload, FileSpreadsheet, Download, CheckCircle2, AlertTriangle, MapPin, ArrowRight } from "lucide-react";
import { DemoTopBar } from "../DemoTopBar";
import { BASE, CATEGORIES, gradeMeta, mockGeocode, parseGrade, SAMPLE_CSV, type Category, type Grade, type Point } from "../data";
import { loadUploaded, saveUploaded } from "../storage";

type Row = Point & { _geocoded: boolean; _error?: string };

function toRows(json: Record<string, unknown>[]): Row[] {
  return json.map((r, i) => {
    const get = (...keys: string[]) => {
      for (const k of keys) {
        const hit = Object.keys(r).find((x) => x.trim() === k);
        if (hit != null && String(r[hit]).trim() !== "") return String(r[hit]).trim();
      }
      return "";
    };
    const name = get("이름", "name", "장소명");
    const rawCat = get("분류", "category");
    const category = (CATEGORIES.includes(rawCat as Category) ? rawCat : "관광지") as Category;
    const region = get("지역", "region") || "서울";
    const grade = (parseGrade(get("등급", "grade")) ?? 3) as Grade;
    const score = Number(get("점수", "score")) || 0;
    const comment = get("코멘트", "comment", "비고") || "";
    let lat = Number(get("위도", "lat", "latitude"));
    let lng = Number(get("경도", "lng", "longitude"));
    let geocoded = false;
    if (!lat || !lng) {
      [lat, lng] = mockGeocode(region, i);
      geocoded = true;
    }
    return {
      id: `up-${i}`,
      name, category, region, grade, score, comment, lat, lng,
      uploaded: true,
      _geocoded: geocoded,
      _error: name ? undefined : "이름 누락",
    };
  });
}

export default function AdminPage() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [fileName, setFileName] = useState("");
  const [saved, setSaved] = useState(false);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileName(f.name);
    setSaved(false);
    const buf = await f.arrayBuffer();
    const wb = XLSX.read(buf, { type: "array" });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });
    setRows(toRows(json));
  }

  function reflect() {
    if (!rows) return;
    const valid = rows.filter((r) => !r._error).map(({ _geocoded, _error, ...p }) => ({ ...p, id: `up-${Date.now()}-${p.id}` }));
    const merged = [...loadUploaded(), ...valid];
    saveUploaded(merged);
    setSaved(true);
  }

  function downloadSample() {
    const blob = new Blob(["﻿" + SAMPLE_CSV], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "관광안심지도_업로드_샘플.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const total = rows?.length ?? 0;
  const errCount = rows?.filter((r) => r._error).length ?? 0;
  const geoCount = rows?.filter((r) => r._geocoded && !r._error).length ?? 0;

  return (
    <div className="min-h-svh bg-bg">
      <DemoTopBar active="admin" />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-ink">데이터 업로드</h1>
          <p className="mt-1 text-[13px] text-muted">수집한 엑셀/CSV를 올리면 검증 후 지도에 일괄 반영됩니다. (브라우저에만 저장)</p>
        </div>

        {/* 업로드 박스 */}
        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="flex cursor-pointer items-center gap-3 rounded-[8px] border border-dashed border-line bg-surface px-5 py-6 transition-colors hover:border-primary hover:bg-soft">
            <span className="grid h-11 w-11 place-items-center rounded-[6px] bg-primary/10 text-primary"><Upload className="h-5 w-5" /></span>
            <span>
              <span className="block text-sm font-semibold text-ink">엑셀(.xlsx) 또는 CSV 파일 선택</span>
              <span className="mt-0.5 block text-[12px] text-muted">{fileName || "이름·분류·지역·등급·점수·위도·경도·코멘트 열"}</span>
            </span>
            <input type="file" accept=".csv,.xlsx,.xls" onChange={onFile} className="hidden" />
          </label>
          <button onClick={downloadSample} className="flex items-center justify-center gap-1.5 rounded-[8px] border border-line bg-surface px-4 text-[13px] font-medium text-ink hover:bg-soft">
            <Download className="h-4 w-4 text-primary" /> 샘플 CSV
          </button>
        </div>

        {/* 미리보기 */}
        {rows && (
          <div className="mt-6 rounded-[8px] border border-line bg-surface">
            <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3">
              <FileSpreadsheet className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-ink">미리보기 · 총 {total}행</span>
              {geoCount > 0 && (
                <span className="flex items-center gap-1 rounded-full bg-soft px-2 py-0.5 text-[11px] font-medium text-primary">
                  <MapPin className="h-3 w-3" /> 좌표 자동배정 {geoCount}행
                </span>
              )}
              {errCount > 0 && (
                <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                  <AlertTriangle className="h-3 w-3" /> 오류 {errCount}행(제외)
                </span>
              )}
            </div>
            <div className="max-h-[340px] overflow-auto">
              <table className="w-full text-[12px] whitespace-nowrap">
                <thead className="sticky top-0 bg-soft text-[11px] text-muted">
                  <tr>
                    {["이름", "분류", "지역", "등급", "점수", "좌표", "코멘트"].map((h) => (
                      <th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => {
                    const m = gradeMeta(r.grade);
                    return (
                      <tr key={i} className={`border-t border-line ${r._error ? "bg-amber-50/50" : ""}`}>
                        <td className="px-3 py-1.5 font-medium text-ink">{r.name || <span className="text-amber-600">— 누락</span>}</td>
                        <td className="px-3 py-1.5 text-muted">{r.category}</td>
                        <td className="px-3 py-1.5 text-muted">{r.region}</td>
                        <td className="px-3 py-1.5">
                          <span className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold text-white" style={{ background: m.color }}>{m.label}</span>
                        </td>
                        <td className="px-3 py-1.5 tabular-nums text-muted">{r.score}</td>
                        <td className="px-3 py-1.5 tabular-nums text-muted">
                          {r.lat.toFixed(3)}, {r.lng.toFixed(3)}
                          {r._geocoded && <span className="ml-1 text-[10px] text-primary">(자동)</span>}
                        </td>
                        <td className="max-w-[220px] truncate px-3 py-1.5 text-muted">{r.comment}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
              <p className="text-[12px] text-muted">
                {saved ? "지도에 반영되었습니다." : `유효 ${total - errCount}행을 지도에 반영합니다.`}
              </p>
              {saved ? (
                <Link href={`${BASE}/demo`} className="flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover">
                  지도에서 확인 <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button onClick={reflect} disabled={total - errCount === 0}
                  className="flex items-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-50">
                  <CheckCircle2 className="h-4 w-4" /> 지도에 반영
                </button>
              )}
            </div>
          </div>
        )}

        {/* 안내 */}
        <div className="mt-6 rounded-[8px] border border-line bg-soft/60 p-4 text-[12px] leading-relaxed text-muted">
          <b className="text-ink">데모 동작 방식</b> — 실제 서비스에서는 Supabase(PostgreSQL)에 대량 upsert(중복 키 갱신)로 저장되고,
          주소만 있는 행은 카카오 지오코딩 API로 좌표를 변환합니다. 이 데모는 서버 없이 브라우저(localStorage)에 저장하며,
          좌표 없는 행은 지역 기준으로 자동 배정해 지오코딩 흐름을 시연합니다.
        </div>
      </main>
    </div>
  );
}
