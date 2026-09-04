"use client";

import { useState } from "react";
import { CORPS } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { Panel, Badge, Button, Select, Th, Td, Empty } from "@/components/demo/ui";
import { clsx } from "clsx";
import { UploadCloud, FileSpreadsheet, CheckCircle2, XCircle, Ban } from "lucide-react";

type Row = { no: number; assetNo: string; name: string; cls: string; acq: string; cost: string; dept: string; err?: string };

const ROWS: Row[] = [
  { no: 1, assetNo: "CN-01-MA-0231", name: "CNC 가공기 5호", cls: "MA", acq: "2026-06-03", cost: "486,000.00", dept: "생산1팀 100%" },
  { no: 2, assetNo: "CN-01-MA-0232", name: "자동 검사설비", cls: "MA", acq: "2026-06-05", cost: "1,240,000.00", dept: "품질보증 100%" },
  { no: 3, assetNo: "CN-01-FI-0118", name: "회의실 AV 시스템", cls: "FI", acq: "2026-06-08", cost: "96,400.00", dept: "경영지원 100%" },
  { no: 4, assetNo: "CN-01-MA-0233", name: "표면처리 설비", cls: "MA", acq: "2026-06-11", cost: "", dept: "생산2팀 100%", err: "필수항목 누락 — 취득가액이 비어 있습니다" },
  { no: 5, assetNo: "CN-01-VH-0044", name: "지게차 3T", cls: "VH", acq: "2026-06-12", cost: "212,000.00", dept: "물류 100%" },
  { no: 6, assetNo: "CN-01-XX-0007", name: "실험 항온조", cls: "XX", acq: "2026-06-14", cost: "88,000.00", dept: "연구개발 100%", err: "자산분류코드 없음 — 'XX'는 등록되지 않은 코드입니다" },
  { no: 7, assetNo: "CN-01-SW-0022", name: "PLM 시스템", cls: "SW", acq: "26/06/15", cost: "540,000.00", dept: "연구개발 100%", err: "일자형식 오류 — YYYY-MM-DD 형식이어야 합니다" },
  { no: 8, assetNo: "CN-01-FI-0119", name: "서버랙 증설", cls: "FI", acq: "2026-06-17", cost: "132,000.00", dept: "경영지원 100%" },
  { no: 9, assetNo: "CN-01-MA-0231", name: "CNC 가공기 5호(중복)", cls: "MA", acq: "2026-06-18", cost: "486,000.00", dept: "생산1팀 100%", err: "자산번호 중복 — 4행 위(1행)와 동일한 번호입니다" },
  { no: 10, assetNo: "CN-01-FI-0120", name: "노트북 20대", cls: "FI", acq: "2026-06-20", cost: "78,000.00", dept: "경영지원 60% · 영업 37%", err: "부서배분 합계 97% — 합계가 100%여야 합니다" },
  { no: 11, assetNo: "CN-01-MA-0234", name: "포장 자동화기", cls: "MA", acq: "2026-06-22", cost: "364,000.00", dept: "생산2팀 100%" },
  { no: 12, assetNo: "CN-01-RI-0009", name: "특허권 E", cls: "RI", acq: "2026-06-24", cost: "420,000.00", dept: "연구개발 100%" },
];

export default function Upload() {
  const { t, notify, markUploaded } = useDemo();
  const [corp, setCorp] = useState("CN-01");
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const [pct, setPct] = useState(0);

  const errs = ROWS.filter((r) => r.err);
  const ok = ROWS.length - errs.length;

  const run = () => {
    setPhase("loading"); setPct(0);
    let p = 0;
    const id = setInterval(() => {
      p += 12 + Math.random() * 14;
      if (p >= 100) { p = 100; clearInterval(id); setPhase("done"); }
      setPct(Math.round(p));
    }, 130);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold tracking-tight">{t("upload")}</h1>
        <p className="mt-0.5 text-[12px] text-muted">한 행이라도 오류가 있으면 아무것도 저장하지 않습니다. 절반만 들어간 상태는 생기지 않습니다.</p>
      </div>

      <Panel title="파일 선택" bodyClass="p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-[240px]">
            <label className="mb-1 block text-[11px] font-semibold text-muted">대상 법인</label>
            <Select value={corp} onChange={(e) => setCorp(e.target.value)} className="h-9 w-full text-[12px]">
              {CORPS.map((c) => <option key={c.code} value={c.code}>{c.code} · {c.name} ({c.ccy})</option>)}
            </Select>
          </div>
          <Button onClick={run} disabled={phase === "loading"}>
            {phase === "loading" ? "검증 중…" : "파일 선택"}
          </Button>
        </div>

        <button onClick={run} disabled={phase === "loading"}
          className={clsx("mt-4 flex w-full flex-col items-center justify-center gap-2 rounded-[5px] border-2 border-dashed py-10 transition-colors",
            phase === "idle" ? "border-line hover:border-primary hover:bg-primary-soft/40" : "border-line bg-page")}>
          <UploadCloud className="h-7 w-7 text-muted" />
          <p className="text-[13px] font-semibold text-ink">엑셀 파일을 끌어다 놓으세요</p>
          <p className="text-[11px] text-muted">.xlsx · .xls · 최대 5,000행 · 자산 대량 등록 양식</p>
        </button>

        {phase !== "idle" && (
          <div className="mt-4 flex items-center gap-3 rounded-[5px] border border-line bg-page px-3 py-2.5">
            <FileSpreadsheet className="h-4 w-4 shrink-0 text-primary" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold text-ink">{corp}_고정자산_2026-06.xlsx</p>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-primary transition-[width] duration-150" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <span className="shrink-0 text-[11px] tabular-nums text-muted">{pct}%</span>
          </div>
        )}
      </Panel>

      {phase === "done" && (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[5px] border border-line bg-surface px-4 py-3">
              <p className="text-[11px] font-semibold text-muted">전체</p>
              <p className="mt-1 text-[30px] font-bold leading-none tabular-nums">{ROWS.length}<span className="ml-1 text-[13px] font-normal text-muted">행</span></p>
            </div>
            <div className="rounded-[5px] border border-success/40 bg-success-soft px-4 py-3">
              <p className="flex items-center gap-1 text-[11px] font-semibold text-success"><CheckCircle2 className="h-3 w-3" /> 정상</p>
              <p className="mt-1 text-[30px] font-bold leading-none tabular-nums text-success">{ok}<span className="ml-1 text-[13px] font-normal">행</span></p>
            </div>
            <div className="rounded-[5px] border border-danger/40 bg-danger-soft px-4 py-3">
              <p className="flex items-center gap-1 text-[11px] font-semibold text-danger"><XCircle className="h-3 w-3" /> 오류</p>
              <p className="mt-1 text-[30px] font-bold leading-none tabular-nums text-danger">{errs.length}<span className="ml-1 text-[13px] font-normal">행</span></p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-[5px] border border-danger/40 bg-danger-soft px-4 py-3">
            <Ban className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
            <div>
              <p className="text-[13px] font-semibold text-ink">전부 취소 — 저장되지 않았습니다</p>
              <p className="mt-0.5 text-[12px] text-muted-strong">
                {errs.length}개 행에 오류가 있어 <b className="text-ink">{ROWS.length}행 전체를 저장하지 않았습니다.</b> 아래 사유를 수정해 다시 올려 주세요.
              </p>
            </div>
          </div>

          <Panel title="검증 결과" desc="필수항목 · 자산분류코드 · 일자형식 · 자산번호 중복 · 부서배분 합계 100%" bodyClass="p-0"
            right={<Badge tone="danger">저장 불가</Badge>}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse">
                <thead><tr><Th align="center">행</Th><Th>자산번호</Th><Th>자산명</Th><Th align="center">분류</Th><Th>취득일</Th><Th align="right">취득가액</Th><Th>부서배분</Th><Th>검증</Th></tr></thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.no} className={clsx("border-b border-line last:border-0", r.err && "bg-danger-soft")}>
                      <Td align="center" className="tabular-nums text-muted">{r.no}</Td>
                      <Td className="font-mono text-[10px]">{r.assetNo}</Td>
                      <Td>{r.name}</Td>
                      <Td align="center">{r.cls}</Td>
                      <Td className="tabular-nums">{r.acq || "–"}</Td>
                      <Td align="right" className="tabular-nums">{r.cost || "–"}</Td>
                      <Td className="text-muted">{r.dept}</Td>
                      <Td>{r.err
                        ? <span className="flex items-start gap-1 text-[11px] font-medium text-danger"><XCircle className="mt-0.5 h-3 w-3 shrink-0" />{r.err}</span>
                        : <span className="flex items-center gap-1 text-[11px] text-success"><CheckCircle2 className="h-3 w-3" />정상</span>}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => { setPhase("idle"); setPct(0); }}>다시 선택</Button>
            <Button variant="outline" onClick={() => notify("오류 목록을 엑셀로 내려받았습니다")}>오류 목록 다운로드</Button>
            <Button disabled title="오류가 있어 저장할 수 없습니다" onClick={() => markUploaded(corp)}>
              {errs.length}건 오류 · 저장 불가
            </Button>
          </div>
        </>
      )}

      {phase === "idle" && (
        <Empty icon={<FileSpreadsheet className="h-6 w-6" />} title="업로드된 파일이 없습니다"
          desc="법인을 고르고 자산 대량 등록 양식을 올리면 저장 전에 5가지 검증을 실행합니다." />
      )}
    </div>
  );
}
