"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Filter, Table2 } from "lucide-react";
import { Panel, Btn, PageHead, Pill } from "@/components/ui";
import { rows as fetchRows, agg, devices, DEVICE, type Row, type Bucket, type Device } from "@/lib/db";

const BUCKETS = [
  { id: "raw", label: "원본", pg: "" },
  { id: "1m", label: "1분", pg: "1 minute" },
  { id: "10m", label: "10분", pg: "10 minutes" },
  { id: "1h", label: "1시간", pg: "1 hour" },
] as const;

const PAGE = 50;
const iso = (d: Date) => d.toISOString().slice(0, 10);

export default function DataPage() {
  const [devs, setDevs] = useState<Device[]>([]);
  const [dev, setDev] = useState(DEVICE);
  const [from, setFrom] = useState(iso(new Date(Date.now() - 864e5)));
  const [to, setTo] = useState(iso(new Date()));
  const [bucket, setBucket] = useState<(typeof BUCKETS)[number]["id"]>("raw");
  const [raw, setRaw] = useState<Row[]>([]);
  const [agged, setAgged] = useState<Bucket[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const range = useMemo(() => ({
    f: new Date(`${from}T00:00:00`).toISOString(),
    t: new Date(`${to}T23:59:59.999`).toISOString(),
  }), [from, to]);

  useEffect(() => { devices().then(setDevs).catch(() => {}); }, []);

  const load = useCallback(async () => {
    setBusy(true); setErr(null);
    try {
      const b = BUCKETS.find((x) => x.id === bucket)!;
      if (b.pg) {
        setAgged(await agg(dev, range.f, range.t, b.pg));
        setRaw([]); setTotal(0);
      } else {
        const r = await fetchRows(dev, range.f, range.t, PAGE, page * PAGE);
        setRaw(r.list); setTotal(r.total); setAgged([]);
      }
    } catch (e) { setErr(e instanceof Error ? e.message : String(e)); }
    finally { setBusy(false); }
  }, [dev, range, bucket, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(0); }, [dev, from, to, bucket]);

  const csv = async () => {
    const b = BUCKETS.find((x) => x.id === bucket)!;
    let head: string[], body: (string | number)[][];
    if (b.pg) {
      head = ["구간", "건수", "PM1.0", "PM2.5", "PM10", "온도", "습도"];
      body = agged.map((r) => [r.bucket, r.cnt, r.pm1_0, r.pm2_5, r.pm10, r.temp, r.humid]);
    } else {
      const all = await fetchRows(dev, range.f, range.t, 10000, 0);
      head = ["측정시각", "장치", "PM1.0", "PM2.5", "PM10", "온도", "습도", "n0.3", "n0.5", "n1.0", "n2.5", "n5.0", "n10"];
      body = all.list.map((r) => [r.measured_at, r.device_id, r.pm1_0 ?? "", r.pm2_5 ?? "", r.pm10 ?? "",
        r.temp ?? "", r.humid ?? "", r.n0_3 ?? "", r.n0_5 ?? "", r.n1_0 ?? "", r.n2_5 ?? "", r.n5_0 ?? "", r.n10 ?? ""]);
    }
    const text = [head, ...body].map((r) => r.join(",")).join("\n");
    const blob = new Blob(["﻿" + text], { type: "text/csv;charset=utf-8" }); // BOM — 엑셀 한글
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `dust_${dev}_${from}_${to}_${bucket}.csv`;
    a.click(); URL.revokeObjectURL(a.href);
  };

  const pages = Math.ceil(total / PAGE);

  return (
    <div className="space-y-4">
      <PageHead title="측정 이력"
        right={<Btn variant="dark" onClick={csv} disabled={busy}>
          <Download className="h-3.5 w-3.5" /> CSV 다운로드
        </Btn>} />

      <Panel title="조회 조건" icon={<Filter className="h-4 w-4" />}>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold text-muted">장치</span>
            <select value={dev} onChange={(e) => setDev(e.target.value)}
              className="h-9 w-full rounded-[6px] border border-line bg-surface px-2 text-[12px]">
              {devs.map((d) => <option key={d.id} value={d.id}>{d.id} · {d.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold text-muted">시작</span>
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)}
              className="h-9 w-full rounded-[6px] border border-line bg-surface px-2 text-[12px] tabular-nums" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold text-muted">종료</span>
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)}
              className="h-9 w-full rounded-[6px] border border-line bg-surface px-2 text-[12px] tabular-nums" />
          </label>
          <div>
            <span className="mb-1 block text-[11px] font-semibold text-muted">집계 단위</span>
            <div className="flex rounded-[6px] border border-line bg-surface p-0.5">
              {BUCKETS.map((b) => (
                <button key={b.id} onClick={() => setBucket(b.id)}
                  className={`flex-1 rounded-[4px] py-1.5 text-[11px] font-semibold transition-colors ${
                    bucket === b.id ? "bg-primary text-white" : "text-muted hover:bg-soft"}`}>
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      {err && <div className="rounded-[8px] border border-danger/30 bg-danger/5 p-3 text-[12px] text-danger">{err}</div>}

      <Panel title={bucket === "raw" ? "원본 측정값" : `${BUCKETS.find((b) => b.id === bucket)!.label} 평균`}
        sub={bucket === "raw" ? `총 ${total.toLocaleString("ko-KR")}건` : `${agged.length.toLocaleString("ko-KR")}구간`}
        icon={<Table2 className="h-4 w-4" />} bodyClass="p-0"
        action={busy ? <Pill tone="mute">조회 중</Pill> : undefined}>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-line bg-soft text-[11px] text-muted">
                {(bucket === "raw"
                  ? ["측정 시각", "PM1.0", "PM2.5", "PM10", "온도", "습도", "0.3㎛↑", "0.5㎛↑"]
                  : ["구간", "건수", "PM1.0", "PM2.5", "PM10", "온도", "습도"]
                ).map((h, i) => (
                  <th key={h} className={`px-3 py-2 font-semibold ${i ? "text-right" : "text-left"}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bucket === "raw" ? raw.map((r) => (
                <tr key={r.measured_at} className="border-b border-line/60 last:border-0">
                  <td className="px-3 py-1.5 tabular-nums">{r.measured_at.slice(0, 19).replace("T", " ")}</td>
                  {[r.pm1_0, r.pm2_5, r.pm10, r.temp, r.humid, r.n0_3, r.n0_5].map((v, i) => (
                    <td key={i} className="px-3 py-1.5 text-right tabular-nums">{v ?? "—"}</td>
                  ))}
                </tr>
              )) : agged.map((r) => (
                <tr key={r.bucket} className="border-b border-line/60 last:border-0">
                  <td className="px-3 py-1.5 tabular-nums">{r.bucket.slice(0, 16).replace("T", " ")}</td>
                  {[r.cnt, r.pm1_0, r.pm2_5, r.pm10, r.temp, r.humid].map((v, i) => (
                    <td key={i} className="px-3 py-1.5 text-right tabular-nums">{v ?? "—"}</td>
                  ))}
                </tr>
              ))}
              {!busy && !raw.length && !agged.length && (
                <tr><td colSpan={8} className="px-3 py-10 text-center text-muted">
                  해당 기간에 측정값이 없습니다
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
        {bucket === "raw" && pages > 1 && (
          <div className="flex items-center justify-between border-t border-line px-3 py-2 text-[11px]">
            <span className="text-muted tabular-nums">{page + 1} / {pages}</span>
            <div className="flex gap-1">
              <Btn variant="ghost" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>이전</Btn>
              <Btn variant="ghost" onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page >= pages - 1}>다음</Btn>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}
