"use client";

import { useCallback, useEffect, useState } from "react";
import { Wind, Thermometer, Droplets, Activity, CircleAlert } from "lucide-react";
import { Panel, Stat, Pill, PageHead } from "@/components/ui";
import { latest, devices, grade, missing, countRange, DEVICE, type Row, type Device } from "@/lib/db";

const TONE = { good: "good", normal: "ok", bad: "warn", worst: "bad", muted: "mute" } as const;

function Chart({ rows }: { rows: Row[] }) {
  if (rows.length < 2) return <div className="grid h-[220px] place-items-center text-[12px] text-muted">데이터가 쌓이면 그래프가 그려집니다</div>;
  const W = 900, H = 220, P = 8;
  const keys = [
    { k: "pm10" as const, c: "var(--color-primary)" },
    { k: "pm2_5" as const, c: "#F59E0B" },
    { k: "pm1_0" as const, c: "#10B981" },
  ];
  const all = rows.flatMap((r) => keys.map((x) => r[x.k] ?? 0));
  const max = Math.max(10, ...all) * 1.15;
  const x = (i: number) => P + (i / (rows.length - 1)) * (W - P * 2);
  const y = (v: number) => H - P - (v / max) * (H - P * 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-[220px] w-full" preserveAspectRatio="none">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={P} x2={W - P} y1={H * f} y2={H * f} stroke="var(--color-line)" strokeWidth="1" />
      ))}
      {keys.map((s) => (
        <polyline key={s.k} fill="none" stroke={s.c} strokeWidth="2" strokeLinejoin="round"
          points={rows.map((r, i) => `${x(i)},${y(r[s.k] ?? 0)}`).join(" ")} />
      ))}
    </svg>
  );
}

export default function Home() {
  const [rows, setRows] = useState<Row[]>([]);
  const [dev, setDev] = useState<Device | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [at, setAt] = useState<Date | null>(null);
  const [todayCnt, setTodayCnt] = useState(0);

  const load = useCallback(async () => {
    try {
      const d0 = new Date(); d0.setHours(0, 0, 0, 0);
      const [r, ds, c] = await Promise.all([
        latest(DEVICE, 120), devices(),
        countRange(DEVICE, d0.toISOString(), new Date().toISOString()),
      ]);
      setRows(r); setTodayCnt(c);
      setDev(ds.find((d) => d.id === DEVICE) ?? ds[0] ?? null);
      setErr(null);
      setAt(new Date());
    } catch (e) { setErr(e instanceof Error ? e.message : String(e)); }
  }, []);

  useEffect(() => { load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, [load]);

  const last = rows.at(-1);
  const g25 = grade(last?.pm2_5 ?? null, "pm2_5");
  const g10 = grade(last?.pm10 ?? null, "pm10");

  const today = new Date(); today.setHours(0, 0, 0, 0);
  // 첫 수신 시각부터를 기준으로 결측을 센다 (장치를 오늘 켰다면 그 전은 결측이 아니다)
  const firstToday = rows.find((r) => new Date(r.measured_at) >= today)?.measured_at;
  const base = firstToday ? new Date(firstToday) : today;
  const m = dev ? missing(todayCnt, base, new Date(), dev.interval_s) : null;

  const lag = dev?.last_seen ? Math.round((Date.now() - new Date(dev.last_seen).getTime()) / 1000) : null;
  const alive = lag != null && dev != null && lag < dev.interval_s * 6;

  return (
    <div className="space-y-4">
      <PageHead title="실시간 현황"
        right={
          <div className="flex items-center gap-2">
            <Pill tone={alive ? "good" : "bad"}>{alive ? "수신 중" : "수신 없음"}</Pill>
            <span className="text-[11px] text-muted tabular-nums">
              {at ? `갱신 ${at.toLocaleTimeString("ko-KR")}` : "연결 중"}
            </span>
          </div>
        }>
        <span className="text-[12px] text-muted">
          {dev ? `${dev.id} · ${dev.name}${dev.site ? ` · ${dev.site}` : ""} · ${dev.interval_s}초 주기` : "장치 확인 중"}
        </span>
      </PageHead>

      {err && (
        <div className="flex items-start gap-2 rounded-[8px] border border-danger/30 bg-danger/5 p-3 text-[12px] text-danger">
          <CircleAlert className="mt-px h-4 w-4 shrink-0" /><span>{err}</span>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="PM2.5" sub="초미세먼지" value={last?.pm2_5?.toString() ?? "—"} unit="㎍/m³"
          tone="primary" right={<Pill tone={TONE[g25.tone]}>{g25.label}</Pill>}
          gauge={Math.min(1, (last?.pm2_5 ?? 0) / 75)} />
        <Stat label="PM10" sub="미세먼지" value={last?.pm10?.toString() ?? "—"} unit="㎍/m³"
          tone="primary" right={<Pill tone={TONE[g10.tone]}>{g10.label}</Pill>}
          gauge={Math.min(1, (last?.pm10 ?? 0) / 150)} />
        <Stat label="온도 / 습도" sub="BME280" tone="dark"
          value={last?.temp != null ? `${last.temp}` : "—"} unit="℃"
          foot={<span className="text-[11px] text-muted">습도 {last?.humid ?? "—"}%</span>} />
        <Stat label="오늘 수집" sub="첫 수신 이후 기준" tone="primary"
          value={todayCnt.toLocaleString("ko-KR")} unit="건"
          foot={m && <span className="text-[11px] text-muted tabular-nums">
            기대 {m.expect.toLocaleString("ko-KR")}건 · 결측 {m.miss.toLocaleString("ko-KR")}건
          </span>} />
      </div>

      <Panel title="최근 측정 추이" sub={`최근 ${rows.length}건`} icon={<Activity className="h-4 w-4" />}
        action={
          <div className="flex items-center gap-3 text-[11px]">
            {[["PM10", "var(--color-primary)"], ["PM2.5", "#F59E0B"], ["PM1.0", "#10B981"]].map(([n, c]) => (
              <span key={n} className="flex items-center gap-1 text-muted">
                <span className="h-0.5 w-3 rounded-full" style={{ background: c }} />{n}
              </span>
            ))}
          </div>
        }>
        <Chart rows={rows} />
      </Panel>

      <Panel title="최근 수신" sub="원본 10건" icon={<Wind className="h-4 w-4" />} bodyClass="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-line bg-soft text-[11px] text-muted">
                {["측정 시각", "PM1.0", "PM2.5", "PM10", "온도", "습도", "0.3㎛↑"].map((h, i) => (
                  <th key={h} className={`px-3 py-2 font-semibold ${i ? "text-right" : "text-left"}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(-10).reverse().map((r) => (
                <tr key={r.measured_at} className="border-b border-line/60 last:border-0">
                  <td className="px-3 py-1.5 tabular-nums">{r.measured_at.slice(0, 19).replace("T", " ")}</td>
                  {[r.pm1_0, r.pm2_5, r.pm10, r.temp, r.humid, r.n0_3].map((v, i) => (
                    <td key={i} className="px-3 py-1.5 text-right tabular-nums">{v ?? "—"}</td>
                  ))}
                </tr>
              ))}
              {!rows.length && (
                <tr><td colSpan={7} className="px-3 py-10 text-center text-muted">
                  아직 수신된 측정값이 없습니다
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
