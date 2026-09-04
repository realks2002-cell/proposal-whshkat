// 결정론적 목데이터 — 시드 해시 기반. 같은 시각·같은 장치면 항상 같은 값.

export function hash(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  // avalanche — 짧은 접미사 차이가 상위 비트까지 퍼지도록 (murmur3 finalizer)
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909) >>> 0;
  h ^= h >>> 16;
  return h >>> 0;
}

export function rand01(seed: string): number {
  return hash(seed) / 4294967296;
}

export type DeviceStatus = "online" | "delayed" | "offline";

export type Device = {
  id: string;
  name: string;
  addr: string;
  fw: string;
  factor: number;
  lastSeenSec: number;
  installedAt: string;
};

export const DEVICES: Device[] = [
  {
    id: "RD-001",
    name: "강남대로",
    addr: "서울 서초구 강남대로 402 · 중앙분리대 스탠드",
    fw: "v1.4.2",
    factor: 1.12,
    lastSeenSec: 4,
    installedAt: "2026-06-18",
  },
  {
    id: "RD-002",
    name: "올림픽대로",
    addr: "서울 송파구 올림픽대로 잠실나들목 갓길",
    fw: "v1.4.2",
    factor: 1.0,
    lastSeenSec: 9,
    installedAt: "2026-06-24",
  },
  {
    id: "RD-003",
    name: "세종대로",
    addr: "서울 중구 세종대로 110 · 보도측 스탠드",
    fw: "v1.3.9",
    factor: 0.94,
    lastSeenSec: 247,
    installedAt: "2026-07-02",
  },
  {
    id: "RD-004",
    name: "본사 성능시험실",
    addr: "경기 화성시 동탄산단 3로 22 · 챔버 A",
    fw: "v1.4.2",
    factor: 0.58,
    lastSeenSec: 5340,
    installedAt: "2026-05-30",
  },
];

export function deviceById(id: string): Device {
  return DEVICES.find((d) => d.id === id) ?? DEVICES[0];
}

export function statusOf(d: Device): DeviceStatus {
  if (d.lastSeenSec < 60) return "online";
  if (d.lastSeenSec < 900) return "delayed";
  return "offline";
}

export const STATUS_LABEL: Record<DeviceStatus, string> = {
  online: "정상",
  delayed: "지연",
  offline: "오프라인",
};

// ── 측정값 생성 ──────────────────────────────────────────────

export type Sample = {
  ts: number;
  pm1: number;
  pm25: number;
  pm10: number;
  temp: number;
  hum: number;
};

function hourFloatOf(ts: number): number {
  const d = new Date(ts);
  return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
}

function diurnalPm25(h: number): number {
  const peak = (c: number, w: number) => Math.exp(-((h - c) ** 2) / (2 * w * w));
  return (
    20 +
    32 * peak(8.2, 1.5) +
    38 * peak(18.4, 1.9) +
    9 * peak(12.6, 2.2) -
    5 * peak(3.5, 2.6)
  );
}

const r2 = (n: number) => Math.round(n * 10) / 10;

export function sampleAt(deviceId: string, ts: number, captureFactor = 1): Sample {
  const dev = deviceById(deviceId);
  const h = hourFloatOf(ts);

  const nSlow = rand01(`${deviceId}|m|${Math.floor(ts / 60000)}`) - 0.5;
  const nFast = rand01(`${deviceId}|s|${Math.floor(ts / 10000)}`) - 0.5;
  const nTick = rand01(`${deviceId}|k|${Math.floor(ts / 1000)}`) - 0.5;

  let pm25 =
    diurnalPm25(h) * dev.factor * (1 + 0.3 * nSlow + 0.12 * nFast + 0.09 * nTick);
  pm25 = Math.max(4, pm25) * captureFactor;

  const rat10 = 1.5 + rand01(`${deviceId}|a|${Math.floor(ts / 600000)}`);
  const rat1 = 0.6 + 0.2 * rand01(`${deviceId}|b|${Math.floor(ts / 600000)}`);

  const pm10 = pm25 * rat10 * (1 + 0.05 * nFast + 0.04 * nTick);
  const pm1 = pm25 * rat1 * (1 + 0.04 * nFast + 0.03 * nTick);

  const tempN = rand01(`${deviceId}|t|${Math.floor(ts / 300000)}`) - 0.5;
  const humN = rand01(`${deviceId}|h|${Math.floor(ts / 300000)}`) - 0.5;
  const wave = Math.sin(((h - 9) / 24) * 2 * Math.PI);

  const temp = 23 + 5 * wave + 1.6 * tempN;
  const hum = 55 - 15 * wave + 5 * humN;

  return {
    ts,
    pm1: r2(pm1),
    pm25: r2(pm25),
    pm10: r2(pm10),
    temp: r2(temp),
    hum: r2(hum),
  };
}

// ── 등급 (한국 기준) ─────────────────────────────────────────

export type GradeKey = "good" | "normal" | "bad" | "worst";

export const GRADE_LABEL: Record<GradeKey, string> = {
  good: "좋음",
  normal: "보통",
  bad: "나쁨",
  worst: "매우나쁨",
};

export const GRADE_CLASS: Record<GradeKey, string> = {
  good: "bg-primary-soft text-primary border-primary-line",
  normal: "bg-success-soft text-success border-success/25",
  bad: "bg-warning-soft text-warning border-warning/30",
  worst: "bg-danger-soft text-danger border-danger/30",
};

export function gradePm25(v: number): GradeKey {
  if (v <= 15) return "good";
  if (v <= 35) return "normal";
  if (v <= 75) return "bad";
  return "worst";
}

export function gradePm10(v: number): GradeKey {
  if (v <= 30) return "good";
  if (v <= 80) return "normal";
  if (v <= 150) return "bad";
  return "worst";
}

// ── 결측 구간 ────────────────────────────────────────────────

export type Gap = {
  id: string;
  deviceId: string;
  startMin: number; // 자정 기준 분
  endMin: number; // 자정 기준 분 (ongoing이면 현재 분)
  ongoing: boolean;
  autoResent: boolean;
};

export function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function dayGaps(deviceId: string, nowMs: number): Gap[] {
  const day0 = startOfDay(nowMs);
  const dayKey = new Date(day0).toISOString().slice(0, 10);
  const nowMin = Math.floor((nowMs - day0) / 60000);

  const n = 3 + (hash(`${deviceId}|${dayKey}|n`) % 4);
  const raw: { s: number; d: number; i: number }[] = [];
  for (let i = 0; i < n; i++) {
    const s = Math.floor(rand01(`${deviceId}|${dayKey}|s${i}`) * 1400);
    const d = 3 + Math.floor(rand01(`${deviceId}|${dayKey}|d${i}`) * 22);
    raw.push({ s, d, i });
  }
  raw.sort((a, b) => a.s - b.s);

  const out: Gap[] = [];
  for (let k = 0; k < raw.length; k++) {
    const cur = raw[k];
    const nextStart = k + 1 < raw.length ? raw[k + 1].s : 1440;
    const dur = Math.min(cur.d, nextStart - cur.s - 15);
    if (dur < 2) continue;
    if (cur.s >= nowMin) continue;
    const end = Math.min(cur.s + dur, nowMin);
    if (end - cur.s < 1) continue;
    out.push({
      id: `${deviceId}|${dayKey}|${cur.i}`,
      deviceId,
      startMin: cur.s,
      endMin: end,
      ongoing: false,
      autoResent: rand01(`${deviceId}|${dayKey}|r${cur.i}`) < 0.5,
    });
  }

  const dev = deviceById(deviceId);
  if (statusOf(dev) !== "online") {
    const outMin = Math.floor(dev.lastSeenSec / 60);
    const s = Math.max(0, nowMin - outMin);
    const filtered = out.filter((g) => g.endMin < s - 5);
    filtered.push({
      id: `${deviceId}|${dayKey}|live`,
      deviceId,
      startMin: s,
      endMin: nowMin,
      ongoing: true,
      autoResent: false,
    });
    return filtered;
  }
  return out;
}

export function gapRecords(g: Gap, periodSec: number): number {
  return Math.max(1, Math.round(((g.endMin - g.startMin) * 60) / periodSec));
}

// ── 포맷터 ───────────────────────────────────────────────────

const p2 = (n: number) => String(n).padStart(2, "0");

export function fmtClock(ts: number): string {
  const d = new Date(ts);
  return `${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
}

export function fmtDateTime(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(
    d.getHours()
  )}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
}

export function fmtMinOfDay(day0: number, min: number): string {
  return fmtClock(day0 + min * 60000).slice(0, 5);
}

export function fmtNum(n: number): string {
  return n.toLocaleString("ko-KR");
}

export function fmtElapsed(sec: number): string {
  if (sec < 60) return `${sec}초 전`;
  if (sec < 3600) return `${Math.floor(sec / 60)}분 ${sec % 60}초 전`;
  const h = Math.floor(sec / 3600);
  return `${h}시간 ${Math.floor((sec % 3600) / 60)}분 전`;
}

export function fmtDuration(min: number): string {
  if (min < 60) return `${min}분`;
  return `${Math.floor(min / 60)}시간 ${min % 60}분`;
}

export function toDateInput(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
}

export function fromDateInput(v: string): number {
  const [y, m, d] = v.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1, 0, 0, 0, 0).getTime();
}

// ── 측정 주기 ────────────────────────────────────────────────

export const PERIODS = [
  { sec: 10, label: "10초" },
  { sec: 30, label: "30초" },
  { sec: 60, label: "1분" },
  { sec: 600, label: "10분" },
  { sec: 3600, label: "1시간" },
] as const;

export const BYTES_PER_ROW = 120;

export function capacityOf(periodSec: number) {
  const perDay = Math.floor(86400 / periodSec);
  const perYear = perDay * 365;
  const bytes = perYear * BYTES_PER_ROW;
  return { perDay, perYear, bytes };
}

export function fmtBytes(b: number): string {
  if (b >= 1e9) return `${(b / 1e9).toFixed(2)} GB`;
  if (b >= 1e6) return `${Math.round(b / 1e6)} MB`;
  if (b >= 1e3) return `${Math.round(b / 1e3)} KB`;
  return `${b} B`;
}

// ── 집계 ─────────────────────────────────────────────────────

export type MetricKey = "pm1" | "pm25" | "pm10" | "temp" | "hum";

export const METRICS: { key: MetricKey; label: string; unit: string }[] = [
  { key: "pm1", label: "PM1.0", unit: "㎍/m³" },
  { key: "pm25", label: "PM2.5", unit: "㎍/m³" },
  { key: "pm10", label: "PM10", unit: "㎍/m³" },
  { key: "temp", label: "온도", unit: "℃" },
  { key: "hum", label: "습도", unit: "%" },
];

export function buildRows(
  deviceId: string,
  fromMs: number,
  toMs: number,
  periodSec: number,
  bucketSec: number
): Sample[] {
  const step = periodSec * 1000;
  const bucket = Math.max(bucketSec, periodSec) * 1000;
  const out: Sample[] = [];
  const maxRows = 200000;

  for (let b = fromMs; b < toMs && out.length < maxRows; b += bucket) {
    let n = 0;
    let s1 = 0,
      s25 = 0,
      s10 = 0,
      st = 0,
      sh = 0;
    for (let t = b; t < Math.min(b + bucket, toMs); t += step) {
      const s = sampleAt(deviceId, t);
      s1 += s.pm1;
      s25 += s.pm25;
      s10 += s.pm10;
      st += s.temp;
      sh += s.hum;
      n++;
    }
    if (!n) continue;
    out.push({
      ts: b,
      pm1: r2(s1 / n),
      pm25: r2(s25 / n),
      pm10: r2(s10 / n),
      temp: r2(st / n),
      hum: r2(sh / n),
    });
  }
  return out;
}
