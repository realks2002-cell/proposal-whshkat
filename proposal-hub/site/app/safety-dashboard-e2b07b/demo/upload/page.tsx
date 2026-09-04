"use client";

import { useMemo, useRef, useState } from "react";
import { CheckCircle2, Download, FileSpreadsheet, Link2, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CURRENT_MONTH, CURRENT_YEAR, MY_SITE, ROLE_USER, type Batch } from "@/lib/demo-safety/data";
import { useDemo } from "@/lib/demo-safety/store";
import {
  buildDelta,
  detectPeriod,
  detectSite,
  downloadSample,
  readWorkbook,
  validateRows,
  type ParsedRow,
} from "@/lib/demo-safety/excel";
import { siteName } from "@/lib/demo-safety/normalize";
import { Btn, Card, EmptyState, Modal, NUM, PageHeader, Select, StatusPill, TD, TH, fmt } from "@/components/demo-safety/ui";

type Pending = { batch: Batch; prev: Batch | null };

const REASON_TONE = {
  "필수값 누락": "danger",
  "형식 오류": "warning",
  "미등록 코드값": "warning",
  "미매핑 현장명": "primary",
  "권한 없는 현장": "danger",
} as const;

export default function UploadPage() {
  const { state, dispatch } = useDemo();
  const inputRef = useRef<HTMLInputElement>(null);
  const [rawRows, setRawRows] = useState<string[][]>([]);
  const [fileName, setFileName] = useState("");
  const [readError, setReadError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const [result, setResult] = useState("");
  const [aliasTarget, setAliasTarget] = useState<Record<string, string>>({});
  const [grid, setGrid] = useState({ year: CURRENT_YEAR, month: 7 });

  const canUpload = state.role !== "viewer";
  const allowed = state.role === "site" ? MY_SITE : null;

  const validated = useMemo(
    () => validateRows(rawRows, state.sites, state.aliases, allowed),
    [rawRows, state.sites, state.aliases, allowed],
  );
  const okRows = validated.filter((r) => r.errors.length === 0);
  const errRows = validated.filter((r) => r.errors.length > 0);

  const normalized = useMemo(() => {
    const map = new Map<string, { input: string; standard: string; matchedBy: string; count: number }>();
    for (const r of validated) {
      if (!r.siteCode || !r.matchedBy || r.matchedBy === "일치") continue;
      const k = `${r.siteInput}|${r.siteCode}`;
      const hit = map.get(k);
      if (hit) hit.count += 1;
      else map.set(k, { input: r.siteInput, standard: r.standardName ?? r.siteCode, matchedBy: r.matchedBy, count: 1 });
    }
    return [...map.values()];
  }, [validated]);

  async function handleFile(file: File) {
    setReadError("");
    setResult("");
    try {
      const rows = await readWorkbook(file);
      if (!rows.length) {
        setReadError("데이터 행이 없습니다. 첫 행은 머리글, 두 번째 행부터 데이터여야 합니다.");
        return;
      }
      setFileName(file.name);
      setRawRows(rows);
      const v = validateRows(rows, state.sites, state.aliases, allowed);
      const guess = detectSite(v.filter((r) => r.siteCode)) ?? allowed ?? state.sites[0].code;
      const targets: Record<string, string> = {};
      for (const r of v) {
        for (const e of r.errors) {
          if (e.reason === "미매핑 현장명") {
            dispatch({ type: "ADD_UNMAPPED", raw: e.value });
            targets[e.value] = guess;
          }
        }
      }
      setAliasTarget(targets);
    } catch {
      setReadError("엑셀 파일을 읽을 수 없습니다. .xlsx 또는 .xls 파일인지 확인해 주세요.");
    }
  }

  function clearStaging() {
    setRawRows([]);
    setFileName("");
    setAliasTarget({});
    if (inputRef.current) inputRef.current.value = "";
  }

  function makeBatch(rows: ParsedRow[]): Batch | null {
    const period = detectPeriod(rows);
    const code = detectSite(rows);
    if (!period || !code) return null;
    return {
      id: `b-${Date.now()}`,
      siteCode: code,
      year: period.year,
      month: period.month,
      fileName,
      uploadedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
      uploadedBy: ROLE_USER[state.role],
      total: validated.length,
      ok: rows.length,
      err: validated.length - rows.length,
      status: "반영됨",
      delta: buildDelta(rows),
    };
  }

  function apply(batch: Batch) {
    dispatch({ type: "APPLY_BATCH", batch });
    setResult(
      `${batch.year}년 ${batch.month}월 · ${siteName(batch.siteCode, state.sites)} — 정상 ${batch.ok}건 반영 완료`,
    );
    clearStaging();
    setPending(null);
  }

  function onApplyClick() {
    const batch = makeBatch(okRows);
    if (!batch) return;
    const prev =
      state.batches.find(
        (b) =>
          b.status === "반영됨" &&
          b.siteCode === batch.siteCode &&
          b.year === batch.year &&
          b.month === batch.month,
      ) ?? null;
    if (prev) setPending({ batch, prev });
    else apply(batch);
  }

  const submitted = useMemo(() => {
    const set = new Set(
      state.batches.filter((b) => b.status === "반영됨" && b.year === grid.year && b.month === grid.month).map((b) => b.siteCode),
    );
    return state.sites.map((s) => ({ ...s, done: set.has(s.code) }));
  }, [state.batches, state.sites, grid]);

  return (
    <>
      <PageHeader
        title="엑셀 업로드 · 검증"
        right={
          <>
            <Btn onClick={() => downloadSample("clean")}>
              <Download className="size-3.5" />
              정상 샘플 다운로드
            </Btn>
            <Btn onClick={() => downloadSample("dirty")}>
              <Download className="size-3.5" />
              오류 포함 샘플 다운로드
            </Btn>
          </>
        }
      />

      {result ? (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-[5px] border border-emerald-200 bg-emerald-50 px-4 py-2.5">
          <span className="flex items-center gap-2 text-[12px] font-medium text-emerald-700">
            <CheckCircle2 className="size-4" />
            {result}
          </span>
          <Btn variant="ghost" size="sm" className="px-1.5 text-emerald-700" onClick={() => setResult("")} aria-label="닫기">
            <X className="size-3.5" />
          </Btn>
        </div>
      ) : null}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (canUpload) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!canUpload) return;
          const f = e.dataTransfer.files?.[0];
          if (f) void handleFile(f);
        }}
        className={cn(
          "rounded-[5px] border border-dashed bg-surface px-6 py-10 text-center transition-colors duration-150",
          dragging ? "border-primary bg-soft" : "border-line",
          !canUpload && "opacity-60",
        )}
      >
        <FileSpreadsheet className={cn("mx-auto size-7", dragging ? "text-primary" : "text-muted/60")} />
        <p className="mt-3 text-[13px] font-medium text-ink">
          {canUpload ? "엑셀 파일을 이 영역에 끌어다 놓으세요" : "열람 권한 계정은 자료를 업로드할 수 없습니다"}
        </p>
        <p className="mt-1 text-[11px] text-muted">.xlsx · .xls</p>
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
          }}
        />
        <Btn variant="primary" className="mt-4" disabled={!canUpload} onClick={() => inputRef.current?.click()}>
          <Upload className="size-3.5" />
          파일 선택
        </Btn>
        {readError ? <p className="mt-3 text-[12px] font-medium text-red-600">{readError}</p> : null}
      </div>

      {rawRows.length > 0 ? (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-[5px] border border-line bg-surface px-4 py-3">
              <p className="truncate text-[11px] font-semibold text-muted">{fileName}</p>
              <p className="mt-1 text-[24px] font-bold leading-none tabular-nums text-ink">{fmt(validated.length)}</p>
              <p className="mt-1 text-[11px] text-muted">총 데이터 행</p>
            </div>
            <div className="rounded-[5px] border border-line bg-surface px-4 py-3">
              <p className="text-[11px] font-semibold text-muted">정상</p>
              <p className="mt-1 text-[24px] font-bold leading-none tabular-nums text-emerald-600">{fmt(okRows.length)}</p>
              <p className="mt-1 text-[11px] text-muted">반영 대상 행</p>
            </div>
            <div className="rounded-[5px] border border-line bg-surface px-4 py-3">
              <p className="text-[11px] font-semibold text-muted">오류</p>
              <p className="mt-1 text-[24px] font-bold leading-none tabular-nums text-red-600">{fmt(errRows.length)}</p>
              <p className="mt-1 text-[11px] text-muted">반영 제외 행</p>
            </div>
            <div className="flex flex-col justify-center gap-2 rounded-[5px] border border-line bg-surface px-4 py-3">
              <Btn variant="primary" disabled={!canUpload || okRows.length === 0} onClick={onApplyClick}>
                정상 {okRows.length}행 반영
              </Btn>
              <Btn variant="ghost" size="sm" onClick={clearStaging}>
                업로드 취소
              </Btn>
            </div>
          </div>

          {normalized.length > 0 ? (
            <Card title="표준코드 정규화 반영 내역" className="mt-4" bodyClassName="p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse">
                  <thead>
                    <tr className="border-b border-line bg-soft/50 text-left">
                      <th className={TH}>입력값</th>
                      <th className={TH}>표준 현장명</th>
                      <th className={TH}>매칭 방식</th>
                      <th className={cn(TH, NUM)}>적용 행</th>
                    </tr>
                  </thead>
                  <tbody>
                    {normalized.map((n) => (
                      <tr key={`${n.input}-${n.standard}`} className="border-b border-line/70 last:border-0">
                        <td className={cn(TD, "text-muted")}>{n.input}</td>
                        <td className={cn(TD, "font-medium")}>→ {n.standard}</td>
                        <td className={TD}>
                          <StatusPill tone={n.matchedBy === "별칭" ? "accent" : "primary"}>{n.matchedBy}</StatusPill>
                        </td>
                        <td className={cn(TD, NUM)}>{fmt(n.count)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          ) : null}

          <Card
            title={`검증 오류 ${errRows.length}행`}
            className="mt-4"
            bodyClassName="p-0"
          >
            {errRows.length === 0 ? (
              <EmptyState icon={CheckCircle2} text="검증 오류가 없습니다. 전체 행을 반영할 수 있습니다." />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[880px] border-collapse">
                  <thead>
                    <tr className="border-b border-line bg-soft/50 text-left">
                      <th className={cn(TH, NUM, "w-16")}>행</th>
                      <th className={TH}>컬럼</th>
                      <th className={TH}>입력값</th>
                      <th className={TH}>오류 사유</th>
                      <th className={TH}>조치</th>
                    </tr>
                  </thead>
                  <tbody>
                    {errRows.flatMap((r) =>
                      r.errors.map((e, i) => (
                        <tr key={`${r.rowNo}-${e.column}-${i}`} className="border-b border-line/70 last:border-0 hover:bg-soft/40">
                          <td className={cn(TD, NUM, "text-muted")}>{r.rowNo}</td>
                          <td className={cn(TD, "font-medium")}>{e.column}</td>
                          <td className={cn(TD, "max-w-[280px] truncate")}>{e.value}</td>
                          <td className={TD}>
                            <StatusPill tone={REASON_TONE[e.reason]}>{e.reason}</StatusPill>
                          </td>
                          <td className={TD}>
                            {e.reason === "미매핑 현장명" ? (
                              <span className="flex items-center gap-1.5">
                                <Select
                                  className="h-7 w-48 text-[11px]"
                                  value={aliasTarget[e.value] ?? ""}
                                  onChange={(ev) =>
                                    setAliasTarget((p) => ({ ...p, [e.value]: ev.target.value }))
                                  }
                                >
                                  <option value="">표준 현장 선택</option>
                                  {state.sites.map((s) => (
                                    <option key={s.code} value={s.code}>
                                      {s.name}
                                    </option>
                                  ))}
                                </Select>
                                <Btn
                                  size="sm"
                                  variant="soft"
                                  disabled={!aliasTarget[e.value]}
                                  onClick={() =>
                                    dispatch({
                                      type: "ADD_ALIAS",
                                      raw: e.value,
                                      code: aliasTarget[e.value],
                                      source: "업로드 등록",
                                    })
                                  }
                                >
                                  <Link2 className="size-3" />
                                  별칭으로 등록
                                </Btn>
                              </span>
                            ) : (
                              <span className="text-[11px] text-muted">원본 파일 수정 후 재업로드</span>
                            )}
                          </td>
                        </tr>
                      )),
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      ) : null}

      {state.role === "admin" ? (
        <Card
          title="현장별 제출 현황"
          className="mt-4"
          right={
            <span className="flex items-center gap-1.5">
              <Select
                className="h-7 w-24 text-[11px]"
                value={grid.year}
                onChange={(e) => setGrid((g) => ({ ...g, year: Number(e.target.value) }))}
              >
                {[CURRENT_YEAR, CURRENT_YEAR - 1].map((y) => (
                  <option key={y} value={y}>
                    {y}년
                  </option>
                ))}
              </Select>
              <Select
                className="h-7 w-20 text-[11px]"
                value={grid.month}
                onChange={(e) => setGrid((g) => ({ ...g, month: Number(e.target.value) }))}
              >
                {Array.from({ length: grid.year === CURRENT_YEAR ? CURRENT_MONTH : 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    {m}월
                  </option>
                ))}
              </Select>
              <StatusPill tone="neutral">
                제출 {submitted.filter((s) => s.done).length} / {submitted.length}
              </StatusPill>
            </span>
          }
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {submitted.map((s) => (
              <div
                key={s.code}
                className={cn(
                  "rounded-[5px] border px-2.5 py-2",
                  s.done ? "border-emerald-200 bg-emerald-50/60" : "border-line bg-surface",
                )}
              >
                <p className="truncate text-[12px] font-medium text-ink">{s.name}</p>
                <p className="mt-1 flex items-center justify-between gap-1">
                  <span className="text-[10px] text-muted">{s.code}</span>
                  <StatusPill tone={s.done ? "success" : "danger"}>{s.done ? "제출" : "미제출"}</StatusPill>
                </p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      <Card title="업로드 이력" className="mt-4" bodyClassName="p-0">
        {state.batches.length === 0 ? (
          <EmptyState icon={FileSpreadsheet} text="업로드 이력이 없습니다." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse">
              <thead>
                <tr className="border-b border-line bg-soft/50 text-left">
                  <th className={TH}>업로드 일시</th>
                  <th className={TH}>현장</th>
                  <th className={TH}>기간</th>
                  <th className={TH}>파일명</th>
                  <th className={cn(TH, NUM)}>총</th>
                  <th className={cn(TH, NUM)}>정상</th>
                  <th className={cn(TH, NUM)}>오류</th>
                  <th className={TH}>상태</th>
                  <th className={TH}>올린 사람</th>
                </tr>
              </thead>
              <tbody>
                {state.batches.map((b) => (
                  <tr
                    key={b.id}
                    className={cn(
                      "border-b border-line/70 last:border-0 hover:bg-soft/40",
                      b.status === "대체됨" && "text-muted",
                    )}
                  >
                    <td className={cn(TD, "text-muted")}>{b.uploadedAt}</td>
                    <td className={cn(TD, "font-medium")}>{siteName(b.siteCode, state.sites)}</td>
                    <td className={TD}>
                      {b.year}년 {b.month}월
                    </td>
                    <td className={cn(TD, "max-w-[260px] truncate text-muted")}>{b.fileName}</td>
                    <td className={cn(TD, NUM)}>{fmt(b.total)}</td>
                    <td className={cn(TD, NUM, "text-emerald-600")}>{fmt(b.ok)}</td>
                    <td className={cn(TD, NUM, b.err > 0 ? "text-red-600" : "text-muted")}>{fmt(b.err)}</td>
                    <td className={TD}>
                      <StatusPill tone={b.status === "반영됨" ? "success" : "muted"}>{b.status}</StatusPill>
                    </td>
                    <td className={cn(TD, "text-muted")}>{b.uploadedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={!!pending}
        title="기존 자료 대체 확인"
        onClose={() => setPending(null)}
        footer={
          <>
            <Btn onClick={() => setPending(null)}>취소</Btn>
            <Btn variant="primary" onClick={() => pending && apply(pending.batch)}>
              대체하고 반영
            </Btn>
          </>
        }
      >
        {pending ? (
          <div className="space-y-3">
            <p className="text-[13px] leading-6 text-ink">
              <b className="font-semibold">{siteName(pending.batch.siteCode, state.sites)}</b>의{" "}
              <b className="font-semibold">
                {pending.batch.year}년 {pending.batch.month}월
              </b>{" "}
              자료 {pending.prev?.ok ?? 0}건이 새 자료 {pending.batch.ok}건으로 대체됩니다.
            </p>
            <div className="rounded-[5px] border border-line bg-soft/50 px-3 py-2.5 text-[12px] leading-6">
              <p className="flex justify-between gap-3">
                <span className="text-muted">기존</span>
                <span className="truncate tabular-nums">
                  {pending.prev?.fileName} · {pending.prev?.ok}건 · {pending.prev?.uploadedAt}
                </span>
              </p>
              <p className="flex justify-between gap-3">
                <span className="text-muted">신규</span>
                <span className="truncate font-medium tabular-nums">
                  {pending.batch.fileName} · {pending.batch.ok}건
                </span>
              </p>
            </div>
            <p className="text-[12px] text-muted">기존 묶음은 이력에 &lsquo;대체됨&rsquo;으로 남고 집계에서 제외됩니다.</p>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
